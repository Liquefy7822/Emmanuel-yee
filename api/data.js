import { copy, del, get, list, put } from "@vercel/blob";
import { failed, lockedOut, passwordOk } from "../lib/auth.js";

const PATH = "portfolio/data.json";
const NO_STORE = { "cache-control": "no-store" };
const json = (body, status = 200) => Response.json(body, { status, headers: NO_STORE });

// Public: the portfolio and the editor both read the saved content from here.
export async function GET() {
  try {
    const r = await get(PATH, { access: "public", useCache: false });
    if (!r || r.statusCode !== 200) return json(null, 404);
    return new Response(r.stream, { headers: { ...NO_STORE, "content-type": "application/json" } });
  } catch (e) {
    return json({ error: "Could not read saved content" }, 500);
  }
}

// Private: saving needs the ADMIN_PASSWORD (also reachable as /admin/save, behind the login prompt).
export async function POST(request) {
  if (!process.env.ADMIN_PASSWORD) return json({ error: "ADMIN_PASSWORD is not set on the Vercel project yet." }, 500);
  if (lockedOut(request)) return json({ error: "Too many wrong passwords. Try again in 15 minutes." }, 429);
  if (!passwordOk(request)) { await failed(request); return json({ error: "Wrong password." }, 401); }
  const text = await request.text();
  if (text.length > 200_000) return json({ error: "Too much content (200 KB max)." }, 413);
  let data;
  try { data = JSON.parse(text); } catch { return json({ error: "Not valid JSON." }, 400); }
  if (!data || typeof data !== "object" || Array.isArray(data) || typeof data.name !== "string") return json({ error: "Unexpected content shape." }, 400);
  await keepHistory();
  await put(PATH, JSON.stringify(data), { access: "public", contentType: "application/json", addRandomSuffix: false, allowOverwrite: true, cacheControlMaxAge: 60 });
  return json({ ok: true, savedAt: new Date().toISOString() });
}

// Before each save, copy the current version to history and keep only the newest 15.
async function keepHistory() {
  try { await copy(PATH, `portfolio/history/${new Date().toISOString().replace(/[:.]/g, "-")}.json`, { access: "public", contentType: "application/json", addRandomSuffix: false }); }
  catch { return; } // nothing saved yet
  try {
    const { blobs } = await list({ prefix: "portfolio/history/", limit: 100 });
    const old = blobs.sort((a, b) => b.pathname.localeCompare(a.pathname)).slice(15).map(b => b.url);
    if (old.length) await del(old);
  } catch {}
}
