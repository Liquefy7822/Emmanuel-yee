import { createHash, createHmac, timingSafeEqual } from "node:crypto";

const digest = s => createHash("sha256").update(String(s)).digest();

// Password from HTTP Basic auth (browser login prompt) or an x-admin-password header.
export function givenPassword(request) {
  const h = request.headers.get("authorization") || "";
  if (h.startsWith("Basic ")) {
    const s = Buffer.from(h.slice(6), "base64").toString("utf8");
    return s.slice(s.indexOf(":") + 1);
  }
  return request.headers.get("x-admin-password") || "";
}

export function passwordOk(request, expected = process.env.ADMIN_PASSWORD) {
  const given = givenPassword(request);
  if (!expected) return false;
  // A valid session wins over a stale cached Basic header; cookie-authenticated writes must come from this site itself (CSRF).
  if (sessionOk(request, expected) && (["GET", "HEAD"].includes(request.method) || sameOrigin(request))) return true;
  return Boolean(given) && timingSafeEqual(digest(given), digest(expected));
}

// True when the browser says the request came from a page on this same origin.
export function sameOrigin(request) {
  const site = request.headers.get("sec-fetch-site"), origin = request.headers.get("origin");
  if (site) return site === "same-origin";
  try { return new URL(origin).host === new URL(request.url).host; } catch { return false; }
}

// Login page sessions: a cookie holding an expiry time signed with the password, so changing ADMIN_PASSWORD signs everyone out.
export const COOKIE = "admin_session";
const WEEK = 7 * 24 * 3600;
const sign = (exp, key) => createHmac("sha256", "session:" + key).update(String(exp)).digest("base64url");
export function sessionCookie(expected = process.env.ADMIN_PASSWORD) {
  const exp = Math.floor(Date.now() / 1000) + WEEK;
  return `${COOKIE}=${exp}.${sign(exp, expected)}; Path=/; Max-Age=${WEEK}; HttpOnly; Secure; SameSite=Lax`;
}
export const clearCookie = `${COOKIE}=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax`;
export function sessionOk(request, expected = process.env.ADMIN_PASSWORD) {
  const m = (request.headers.get("cookie") || "").match(new RegExp(`(?:^|;\\s*)${COOKIE}=(\\d+)\\.([\\w-]+)`));
  if (!expected || !m || +m[1] < Date.now() / 1000) return false;
  return timingSafeEqual(digest(m[2]), digest(sign(m[1], expected)));
}

// Slows password guessing: every wrong attempt waits 1.5 s, and an IP with 20 wrong attempts in 15 minutes is locked out.
// shortcut: counts live in this server instance's memory (Vercel reuses instances, but not always); a firewall rate-limit rule is the stronger fix.
const FAILS = new Map();
const ip = request => (request.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "unknown";
export function lockedOut(request) {
  const f = FAILS.get(ip(request));
  return Boolean(f && f.n >= 20 && Date.now() - f.t < 15 * 60_000);
}
export async function failed(request) {
  const k = ip(request), now = Date.now(), f = FAILS.get(k);
  FAILS.set(k, f && now - f.t < 15 * 60_000 ? {n: f.n + 1, t: f.t} : {n: 1, t: now});
  if (FAILS.size > 5000) FAILS.clear();
  await new Promise(r => setTimeout(r, 1500));
}
