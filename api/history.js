import { get, list } from "@vercel/blob";
import { failed, lockedOut, passwordOk } from "../lib/auth.js";

const PREFIX = "portfolio/history/";
const json = (body, status = 200) => Response.json(body, { status, headers: { "cache-control": "no-store" } });

// Private (reached as /admin/history): lists earlier published versions, or returns one with ?id=<pathname>.
export async function GET(request) {
  if (lockedOut(request)) return json({ error: "Too many wrong passwords. Try again in 15 minutes." }, 429);
  if (!passwordOk(request)) { await failed(request); return json({ error: "Wrong password." }, 401); }
  const id = new URL(request.url).searchParams.get("id");
  if (id) {
    if (!id.startsWith(PREFIX) || id.includes("..")) return json({ error: "Unknown version." }, 400);
    const r = await get(id, { access: "public", useCache: false });
    if (!r || r.statusCode !== 200) return json({ error: "Version not found." }, 404);
    return new Response(r.stream, { headers: { "content-type": "application/json", "cache-control": "no-store" } });
  }
  const { blobs } = await list({ prefix: PREFIX, limit: 100 });
  return json(blobs.map(b => ({ id: b.pathname, at: b.uploadedAt })).sort((a, b) => String(b.at).localeCompare(String(a.at))));
}
