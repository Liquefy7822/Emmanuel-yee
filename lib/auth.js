import { createHash, timingSafeEqual } from "node:crypto";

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
  return Boolean(expected && given) && timingSafeEqual(digest(given), digest(expected));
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
