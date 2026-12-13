import { put } from "@vercel/blob";
import { failed, lockedOut, passwordOk } from "../lib/auth.js";

const TYPES = { "image/png": "png", "image/jpeg": "jpg", "image/webp": "webp", "image/gif": "gif", "application/pdf": "pdf" };
const json = (body, status = 200) => Response.json(body, { status, headers: { "cache-control": "no-store" } });

// Private (reached as /admin/upload behind the login prompt): stores one image or PDF and returns its public URL.
export async function POST(request) {
  if (lockedOut(request)) return json({ error: "Too many wrong passwords. Try again in 15 minutes." }, 429);
  if (!passwordOk(request)) { await failed(request); return json({ error: "Wrong password." }, 401); }
  const type = (request.headers.get("content-type") || "").split(";")[0].trim();
  const ext = TYPES[type];
  if (!ext) return json({ error: "Only PNG, JPEG, WebP or GIF images, or PDF files." }, 415);
  const body = await request.arrayBuffer();
  if (!body.byteLength) return json({ error: "The file is empty." }, 400);
  if (body.byteLength > 4_000_000) return json({ error: "File too large (4 MB max)." }, 413);
  const blob = await put(`media/${crypto.randomUUID()}.${ext}`, body, { access: "public", contentType: type, addRandomSuffix: false });
  return json({ url: blob.url });
}
