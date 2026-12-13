import { get } from "@vercel/blob";

// /llms.txt: a plain-text profile for AI assistants (llmstxt.org), built from the content saved in /admin.
const SITE = "https://emmanuel-yee.vercel.app";
const line = s => String(s ?? "").replace(/\s+/g, " ").trim();
const https = u => /^https:\/\//.test(u || "") ? u : "";

export function render(d) {
  const out = [`# ${line(d.name)}`, "", `> ${line([d.role, d.school, d.location].filter(Boolean).join(" · "))}`, ""];
  if (d.bio) out.push(line(d.bio), "");
  out.push(`Portfolio: ${SITE}`, "");
  const links = [["GitHub", d.github], ["LinkedIn", d.linkedin], ["Instagram", d.instagram], ["Résumé", d.resume], ...(d.links || []).map(l => [l.label, l.url])]
    .filter(([, u]) => https(u));
  if (d.email || links.length) out.push("## Contact", ...(d.email ? [`- Email: ${line(d.email)}`] : []), ...links.map(([l, u]) => `- [${line(l)}](${u})`), "");
  const projects = (d.projects || []).filter(p => p.show !== false && p.title);
  if (projects.length) out.push("## Projects", ...projects.map(p => `- ${https(p.link) ? `[${line(p.title)}](${p.link})` : line(p.title)}${p.summary ? `: ${line(p.summary)}` : ""}${p.year ? ` (${line(p.year)})` : ""}`), "");
  const ach = (d.achievements || []).filter(a => a.title);
  if (ach.length) out.push("## Achievements", ...ach.map(a => `- ${line(a.title)}${a.note ? `: ${line(a.note)}` : ""}${a.date ? ` (${line(a.date).slice(0, 4)})` : ""}`), "");
  const edu = (d.education || []).filter(e => e.school);
  if (edu.length) out.push("## Education", ...edu.map(e => `- ${line(e.school)}${e.course ? `, ${line(e.course)}` : ""}${e.years ? ` (${line(e.years)})` : ""}`), "");
  const skills = (d.skills || []).filter(s => s.items);
  if (skills.length) out.push("## Skills", ...skills.map(s => `- ${line(s.group)}: ${line(s.items)}`), "");
  return out.join("\n");
}

export async function GET() {
  let d = null;
  try { const r = await get("portfolio/data.json", { access: "public", useCache: false }); if (r?.statusCode === 200) d = await new Response(r.stream).json(); } catch {}
  // Before the first save from /admin, fall back to the basics.
  d ||= { name: "Emmanuel Yee", role: "Student", school: "Singapore Polytechnic", location: "Singapore", github: "https://github.com/Liquefy7822" };
  return new Response(render(d), { headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, s-maxage=3600, stale-while-revalidate=86400" } });
}
