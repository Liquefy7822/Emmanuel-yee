import { next } from "@vercel/functions";
import { clearCookie, failed, lockedOut, passwordOk, sameOrigin, sessionCookie } from "./lib/auth.js";
import { loginPage } from "./lib/login.js";

export const config = { matcher: ["/admin", "/admin/:path*"], runtime: "nodejs" };

const html = (body, status = 200) => new Response(body, { status, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" } });
const go = (to, cookie) => new Response(null, { status: 303, headers: { location: to, "cache-control": "no-store", ...(cookie ? { "set-cookie": cookie } : {}) } });

// Nothing under /admin is served until you sign in on /admin/login with the ADMIN_PASSWORD.
export default async function middleware(request) {
  const path = new URL(request.url).pathname.replace(/\/$/, "");
  if (path === "/admin/logout") return request.method === "POST" && sameOrigin(request) ? go("/admin/login", clearCookie) : go("/admin/");
  if (path === "/admin/login") {
    if (request.method !== "POST") return passwordOk(request) ? go("/admin/") : html(loginPage());
    if (lockedOut(request)) return html(loginPage("Too many wrong passwords. Try again in 15 minutes."), 429);
    if (!process.env.ADMIN_PASSWORD) return html(loginPage("ADMIN_PASSWORD isn't set on the Vercel project yet."), 500);
    const password = String((await request.formData().catch(() => null))?.get("password") || "");
    if (passwordOk(new Request(request.url, { headers: { "x-admin-password": password } }))) return go("/admin/", sessionCookie());
    await failed(request);
    return html(loginPage("Wrong password. Try again."), 401);
  }
  if (lockedOut(request)) return html(loginPage("Too many wrong passwords. Try again in 15 minutes."), 429);
  if (passwordOk(request)) return next();
  if (request.headers.get("authorization") || request.headers.get("x-admin-password")) await failed(request);
  // Pages go to the login screen; the editor's own data requests get a plain 401.
  return request.method === "GET" && (request.headers.get("accept") || "").includes("text/html") ? go("/admin/login") : new Response("Sign in at /admin/login.", { status: 401, headers: { "cache-control": "no-store" } });
}
