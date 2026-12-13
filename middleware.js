import { next } from "@vercel/functions";
import { failed, lockedOut, passwordOk } from "./lib/auth.js";

export const config = { matcher: ["/admin", "/admin/:path*"], runtime: "nodejs" };

const deny = (status, text) => new Response(text, {
  status,
  headers: { "WWW-Authenticate": 'Basic realm="Portfolio editor", charset="UTF-8"', "cache-control": "no-store" }
});

// Nothing under /admin is served until the browser sends the ADMIN_PASSWORD.
export default async function middleware(request) {
  if (lockedOut(request)) return deny(429, "Too many wrong passwords. Try again in 15 minutes.");
  if (passwordOk(request)) return next();
  if (request.headers.get("authorization")) await failed(request); // a real wrong guess, not the first visit
  return deny(401, "Password required.");
}
