import { createCipheriv, createDecipheriv, createHash, randomBytes } from "node:crypto";
import { get, put } from "@vercel/blob";
import { failed, lockedOut, passwordOk } from "../lib/auth.js";

// Music app: GET /api/spotify returns top artists, songs and albums (public, cached for an hour).
// /admin/spotify links the Spotify account once; the refresh token is kept encrypted in Blob.
const TOKEN_PATH = "secret/spotify.json";
const json = (body, status = 200, cache = "no-store") => Response.json(body, { status, headers: { "cache-control": cache } });
const env = () => ({ id: process.env.SPOTIFY_CLIENT_ID, secret: process.env.SPOTIFY_CLIENT_SECRET, pw: process.env.ADMIN_PASSWORD });

// The Blob store is public, so the token is stored AES-GCM encrypted with a key only the server knows.
const key = () => createHash("sha256").update(`${env().secret}|${env().pw}`).digest();
export function seal(text) {
  const iv = randomBytes(12), c = createCipheriv("aes-256-gcm", key(), iv);
  const data = Buffer.concat([c.update(text, "utf8"), c.final()]);
  return [iv, c.getAuthTag(), data].map(b => b.toString("base64")).join(".");
}
export function open(box) {
  const [iv, tag, data] = box.split(".").map(s => Buffer.from(s, "base64"));
  const d = createDecipheriv("aes-256-gcm", key(), iv); d.setAuthTag(tag);
  return Buffer.concat([d.update(data), d.final()]).toString("utf8");
}

const origin = request => `https://${request.headers.get("x-forwarded-host") || request.headers.get("host")}`;
const redirectUri = request => `${origin(request)}/admin/spotify/callback`;
async function token(params) {
  const { id, secret } = env();
  const r = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: { authorization: "Basic " + Buffer.from(`${id}:${secret}`).toString("base64"), "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams(params)
  });
  if (!r.ok) throw new Error(`Spotify token request failed (${r.status})`);
  return r.json();
}

// Top albums aren't a Spotify endpoint: count which albums appear most among the top songs.
export function topAlbums(tracks) {
  const m = new Map();
  tracks.forEach((t, i) => {
    const a = m.get(t.album.url) || { ...t.album, artist: t.artist, n: 0, best: i };
    a.n++; m.set(t.album.url, a);
  });
  return [...m.values()].sort((a, b) => b.n - a.n || a.best - b.best).slice(0, 8).map(({ n, best, ...a }) => a);
}
const img = images => (images || []).find(i => i.width && i.width <= 320)?.url || images?.[0]?.url || "";

export async function GET(request) {
  const url = new URL(request.url), action = url.searchParams.get("action");
  if (!env().id || !env().secret) return json({ error: "Spotify keys are not set." }, 500);

  if (action === "login" || action === "callback") {
    if (lockedOut(request)) return json({ error: "Too many wrong passwords. Try again in 15 minutes." }, 429);
    if (!passwordOk(request)) { await failed(request); return json({ error: "Wrong password." }, 401); }
    if (action === "login") {
      const state = randomBytes(16).toString("hex");
      const to = new URL("https://accounts.spotify.com/authorize");
      to.search = new URLSearchParams({ response_type: "code", client_id: env().id, scope: "user-top-read", redirect_uri: redirectUri(request), state });
      return new Response(null, { status: 302, headers: { location: to.href, "set-cookie": `sp_state=${state}; Path=/admin; HttpOnly; Secure; SameSite=Lax; Max-Age=600` } });
    }
    const state = (request.headers.get("cookie") || "").match(/(?:^|;\s*)sp_state=([a-f0-9]+)/)?.[1];
    if (!state || state !== url.searchParams.get("state")) return json({ error: "Login expired or didn't match. Open /admin/spotify again." }, 400);
    if (url.searchParams.get("error")) return json({ error: "Spotify login was cancelled." }, 400);
    const t = await token({ grant_type: "authorization_code", code: url.searchParams.get("code") || "", redirect_uri: redirectUri(request) });
    await put(TOKEN_PATH, seal(t.refresh_token), { access: "public", addRandomSuffix: false, allowOverwrite: true, contentType: "text/plain" });
    return new Response(null, { status: 302, headers: { location: "/admin/?spotify=connected#s-music", "set-cookie": "sp_state=; Path=/admin; Max-Age=0" } });
  }

  // Public: top artists, songs and albums over about the last 6 months.
  try {
    const stored = await get(TOKEN_PATH, { access: "public", useCache: false });
    if (!stored || stored.statusCode !== 200) return json(null, 404, "public, s-maxage=300");
    const refresh = open(await new Response(stored.stream).text());
    const t = await token({ grant_type: "refresh_token", refresh_token: refresh });
    if (t.refresh_token && t.refresh_token !== refresh) await put(TOKEN_PATH, seal(t.refresh_token), { access: "public", addRandomSuffix: false, allowOverwrite: true, contentType: "text/plain" });
    const top = async kind => {
      const r = await fetch(`https://api.spotify.com/v1/me/top/${kind}?time_range=medium_term&limit=20`, { headers: { authorization: `Bearer ${t.access_token}` } });
      if (!r.ok) throw new Error(`Spotify ${kind} request failed (${r.status})`);
      return (await r.json()).items || [];
    };
    const [artists, tracks] = await Promise.all([top("artists"), top("tracks")]);
    const songs = tracks.map(s => ({ name: s.name, url: s.external_urls?.spotify || "", artist: (s.artists || []).map(a => a.name).join(", "),
      album: { name: s.album?.name || "", url: s.album?.external_urls?.spotify || "", image: img(s.album?.images) } }));
    return json({
      artists: artists.slice(0, 10).map(a => ({ name: a.name, url: a.external_urls?.spotify || "", image: img(a.images) })),
      tracks: songs.slice(0, 10),
      albums: topAlbums(songs),
      updated: new Date().toISOString()
    }, 200, "public, s-maxage=3600, stale-while-revalidate=86400");
  } catch (e) {
    return json({ error: "Couldn't load Spotify right now." }, 502, "public, s-maxage=60");
  }
}
