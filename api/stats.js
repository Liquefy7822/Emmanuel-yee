import { failed, lockedOut, passwordOk } from "../lib/auth.js";

// Private (reached as /admin/stats): visitor numbers from Vercel Web Analytics, read with the owner's VERCEL_TOKEN.
const PROJECT = process.env.VERCEL_PROJECT_ID || "prj_3BAyyi7FkW1XQoAZf4YGGl9GtYTM";
const TEAM = "team_HSYos5z3qBXgvIOV6b3Gcrls";
const DAY = 864e5;
const json = (body, status = 200) => Response.json(body, { status, headers: { "cache-control": "no-store" } });

async function query(kind, params) {
  const q = new URLSearchParams({ projectId: PROJECT, teamId: TEAM });
  for (const [k, v] of Object.entries(params)) [].concat(v).forEach(x => q.append(k, x));
  const r = await fetch(`https://api.vercel.com/v1/query/web-analytics/visits/${kind}?${q}`, { headers: { authorization: `Bearer ${process.env.VERCEL_TOKEN}` } });
  if (!r.ok) throw Object.assign(new Error(`Vercel answered ${r.status}`), { status: r.status });
  return (await r.json()).data;
}
const num = x => Number(x) || 0;
const counts = d => ({ visitors: num(d?.visitors), pageviews: num(d?.pageviews ?? d?.count) });

export async function GET(request) {
  if (lockedOut(request)) return json({ error: "Too many wrong passwords. Try again in 15 minutes." }, 429);
  if (!passwordOk(request)) { await failed(request); return json({ error: "Wrong password." }, 401); }
  if (!process.env.VERCEL_TOKEN) return json({ error: "setup", message: "Add a VERCEL_TOKEN environment variable to show visitor stats." }, 501);

  const now = Date.now(), iso = t => new Date(t).toISOString(), last30 = { since: iso(now - 30 * DAY), until: iso(now) };
  try {
    const [d7, d30, days, refs, countries] = await Promise.all([
      query("count", { since: iso(now - 7 * DAY), until: iso(now) }),
      query("count", last30),
      query("aggregate", { ...last30, by: "day", limit: 31 }),
      query("aggregate", { ...last30, by: "referrerHostname", limit: 6 }),
      query("aggregate", { ...last30, by: "country", limit: 6 })
    ]);
    const top = (rows, key, blank) => (rows || []).map(r => ({ name: r[key] || blank, ...counts(r) })).sort((a, b) => b.pageviews - a.pageviews);
    return json({
      d7: counts(d7), d30: counts(d30),
      days: (days || []).map(r => ({ date: String(r.timestamp || "").slice(0, 10), ...counts(r) })).sort((a, b) => a.date.localeCompare(b.date)),
      referrers: top(refs, "referrerHostname", "Direct / none"),
      countries: top(countries, "country", "Unknown")
    });
  } catch (e) {
    const hint = e.status === 401 || e.status === 403 ? " Check that VERCEL_TOKEN is valid and can access this project." : "";
    return json({ error: `Couldn't load stats (${e.message}).${hint}` }, 502);
  }
}
