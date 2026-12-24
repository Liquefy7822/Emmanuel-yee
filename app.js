{
/* ===== Content: saved from /admin, falls back to SEED ===== */
const SEED = {"name": "Emmanuel Yee", "handle": "Liquefy7822", "role": "Accelerating Change", "school": "Singapore Polytechnic", "location": "Singapore", "bio": "A student interested in electronics and digital citizenship. This is where I keep my work in electronics, coding and leadership: project overviews, case studies and notes on how things got made.", "email": "emmanuelyeesp@gmail.com", "github": "https://github.com/Liquefy7822", "linkedin": "https://www.linkedin.com/in/emmanuelyee", "instagram": "https://www.instagram.com/emmanuelyeet", "tally": "https://tally.so/r/8Nd2zx", "resume": "", "links": [], "education": [{"school": "Singapore Polytechnic", "course": "DEEE", "years": "2026-2029"}, {"school": "School of Science and Technology, Singapore", "course": "", "years": "2021-2025"}], "skills": [], "projects": [{"show": true, "pin": false, "title": "NUT-EEE", "context": "NTU Innovation Challenge 2026", "year": "2026", "tags": "Design", "status": "", "summary": "A satirical sales website for a fictional robot that pushes barrels of fuel across Saturn's moon Titan, designed in Figma.", "detail": "The joke: Earth's oil won't last forever, so NUT-EEE goes to Titan, where lakes of hydrocarbons sit on the surface (as NASA's Cassini mission found), and pushes barrels of it to a \"space gas station\" depot. Pushing beats lifting in low gravity, so the robot has one job: pushing.\n\n## Pages\n- **Home:** hero, vision and mission, the bot, why invest\n- **Product:** specs and three models: NUT-EEE LITE, NUT-EEE 1, NUT-EEE MAX\n- **Vision:** timeline and how it works\n- **Sponsors:** parody founding backers and galactic partners\n- **Contact** and **Buy:** form, model picker, checkout and confirmation screens\n\n## Design\n- Space Black `#0A0B0F` with Depot Orange `#FF6A2B` as the accent\n- Barlow Condensed for headings, Inter for body text\n- 1440px desktop frames with shared Nav, Footer and Button components, linked as a clickable prototype\n\nClaude helped draft some of the copy and set up parts of the layout; design choices and final edits are my own.\n\n*This is a parody: the company, products and backers are fictional.*\n\n[Source on GitHub](https://github.com/Liquefy7822/ntu-innovation-challenge-2026)", "role": "Designer", "stack": "Figma", "link": "https://www.figma.com/proto/I8KZ3Z3i14JFxoPjNn95MQ/IONIX-2?node-id=0-1", "image": "https://raw.githubusercontent.com/Liquefy7822/ntu-innovation-challenge-2026/main/screenshots/all-pages.png"}, {"show": true, "title": "Mobile Legends drafting helper", "context": "Side project", "year": "", "tags": "Software", "status": "", "summary": "A tool that helps players draft their team in Mobile Legends.", "detail": "", "role": "", "stack": "", "link": "https://mobile-legends-drafting.percyjackson.workers.dev/"}, {"show": true, "title": "Motivational-OS", "context": "Side project", "year": "", "tags": "Software", "status": "", "summary": "Counts the days left to the O-level exams and helps you stay motivated.", "detail": "", "role": "", "stack": "", "link": "https://motivational-olvl.percyjackson.workers.dev/"}, {"show": true, "title": "Data viewer", "context": "Side project", "year": "", "tags": "Software", "status": "", "summary": "A viewer for readings from a temperature and light sensor.", "detail": "", "role": "", "stack": "", "link": "https://sit-sst-st.netlify.app/"}, {"show": true, "title": "Microclimate of a school", "context": "Research, team of three", "year": "", "tags": "Research", "status": "", "summary": "An investigation of the microclimate at different locations within a school, using microcontrollers.", "detail": "", "role": "", "stack": "Microcontrollers", "link": "https://docs.google.com/document/d/e/2PACX-1vRRfZl9K7pVCKTUbmwZoKOzb8mTXKUChUCIboiVIZFSu8LLETlcKyvgoTEP4Elq-0yO8AmSwy3tq5fq/pub"}], "achievements": [{"date": "2023-11-15", "title": "Singapore Youth Science Fair 2023", "note": "Distinction Award"}, {"date": "2023-11-15", "title": "Youth Cyber Exploration Programme 2023", "note": "Ethical hacking and cybersecurity"}, {"date": "2023-10-20", "title": "OpportunityX Program 2023", "note": "Participant"}, {"date": "2023-08-20", "title": "Singapore Science and Engineering Fair 2023", "note": "Participant"}], "accent": "#E8690C"};
const split = s => String(s || "").split(",").map(x => x.trim()).filter(Boolean);
// ?preview=1 shows the unsaved content from /admin (kept in this browser), drafts included.
const PREVIEW = new URLSearchParams(location.search).has("preview");
async function load() {
  if (PREVIEW) { try { const d = JSON.parse(localStorage.getItem("portfolio-preview")); if (d && typeof d.name === "string") return d; } catch (e) {} }
  try {
    const ac = new AbortController(), t = setTimeout(() => ac.abort(), 4000);
    const r = await fetch("/api/data", {cache: "no-store", signal: ac.signal});
    clearTimeout(t);
    if (r.ok) { const d = await r.json(); if (d && typeof d.name === "string") return d; }
  } catch (e) {}
  return SEED;
}
const MUSIC_P = fetch("/api/spotify").then(r => r.ok ? r.json() : null).catch(() => null);
const F = await load();
const MUSIC = await Promise.race([MUSIC_P, new Promise(r => setTimeout(() => r(null), 3000))]);
const DATA = {
  ...F,
  tally: F.tally ?? SEED.tally, // content saved before this field existed has none
  links: [["GitHub", F.github], ["LinkedIn", F.linkedin], ["Instagram", F.instagram]].map(([label, url]) => ({label, url})).concat(F.links || []).filter(l => l.url),
  education: (F.education || []).filter(e => e.school),
  skills: (F.skills || []).map(g => ({group: g.group || "", items: split(g.items)})).filter(g => g.items.length),
  projects: (F.projects || []).filter(p => (p.show !== false || PREVIEW) && p.title).map((p, i) => ({...p, id: "p" + i, draft: p.show === false, tags: split(p.tags), stack: split(p.stack)})),
  achievements: (F.achievements || []).filter(a => a.title).map(a => ({...a, date: String(a.date || "")})),
  notes: (F.notes || []).filter(n => (n.title || n.body) && (!n.draft || PREVIEW)).map((n, i) => ({...n, id: "n" + i, date: String(n.date || ""), event: String(n.event || "").trim()})).sort((a, b) => b.date.localeCompare(a.date)),
  photos: (F.photos || []).filter(p => /^https:\/\//.test(p.image || ""))
};
const VERSION = "4.0";

/* ===== helpers ===== */
const $ = s => document.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const url = u => /^https:\/\//.test(u || "") ? esc(u) : "";
const mail = e => /^[^\s@<>"']+@[^\s@<>"']+$/.test(e || "") ? esc(e) : "";
const store = {get(k){try{return localStorage.getItem(k)}catch(e){return null}}, set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const root = document.documentElement;
if (/^#[0-9a-f]{6}$/i.test(F.accent || "") && !store.get("os-accent")) root.style.setProperty("--accent", F.accent);
const initials = DATA.name.split(/\s+/).map(w => w[0]).join("").slice(0,2).toUpperCase();
const avatar = () => url(DATA.photo) ? `<img class="av" src="${url(DATA.photo)}" alt="${esc(DATA.name)}">` : `<div class="av">${esc(initials)}</div>`;
const clamp = (v, lo, hi) => Math.min(Math.max(v, lo), hi);
const P = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const I = {
  user: P('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'),
  folder: P('<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>'),
  awards: P('<circle cx="12" cy="9" r="6"/><path d="m8.5 14-1.5 8 5-3 5 3-1.5-8"/>'),
  cap: P('<path d="m2 9 10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5M22 9v6"/>'),
  contact: P('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>'),
  terminal: P('<rect x="2.5" y="4" width="19" height="16" rx="2.5"/><path d="m7 10 3 2.5L7 15M12.5 15H17"/>'),
  prefs: P('<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9 7 7M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"/>'),
  hub: P('<circle cx="12" cy="12" r="3"/><circle cx="12" cy="4" r="1.6"/><circle cx="19" cy="16" r="1.6"/><circle cx="5" cy="16" r="1.6"/><path d="M12 7v2M14.6 13.5l3 1.7M9.4 13.5l-3 1.7"/>'),
  globe: P('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/>'),
  repo: P('<path d="M5 4.5A1.5 1.5 0 0 1 6.5 3H19v15H6.5A1.5 1.5 0 0 0 5 19.5z"/><path d="M5 19.5A1.5 1.5 0 0 0 6.5 21H19v-3M9 7h6"/>'),
  pin: P('<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>'),
  link: P('<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>'),
  cal: P('<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>'),
  dot: P('<circle cx="12" cy="12" r="4"/>'),
  back: P('<path d="M15 5l-7 7 7 7"/>'),
  fwd: P('<path d="M9 5l7 7-7 7"/>'),
  reload: P('<path d="M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7"/>'),
  lock: P('<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'),
  note: P('<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 12h7M9 16h5"/>'),
  photo: P('<rect x="3" y="4" width="18" height="16" rx="2.5"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/>'),
  file: P('<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>'),
  search: P('<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>'),
  look: P('<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 0 0 18z" fill="currentColor"/>'),
  about: P('<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>'),
  sun: P('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'),
  moon: P('<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>'),
  ext: P('<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>'),
  time: P('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
  music: P('<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>'),
  snapL: P('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7a2 2 0 0 1 2-2h7v14H5a2 2 0 0 1-2-2z" fill="currentColor"/>'),
  snapR: P('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M12 5h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-7z" fill="currentColor"/>')
};
/* ===== Timeline: events, projects and achievements in date order ===== */
const MON = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
// Dates are typed freely in /admin: accepts YYYY, YYYY-MM, YYYY-MM-DD, DD/MM/YY and DD/MM/YYYY.
function when(s) {
  s = String(s || "").trim();
  let m = s.match(/^(\d{4})(?:-(\d{1,2})(?:-(\d{1,2}))?)?$/), y, mo, d;
  if (m) [y, mo, d] = [+m[1], +m[2] || 0, +m[3] || 0];
  else if ((m = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{2}|\d{4})$/))) [y, mo, d] = [m[3].length === 2 ? 2000 + +m[3] : +m[3], +m[2], +m[1]];
  else return null;
  if (mo > 12 || d > 31) return null;
  return {key: y * 10000 + mo * 100 + d, year: y, label: d && mo ? `${d} ${MON[mo - 1]} ${y}` : mo ? `${MON[mo - 1]} ${y}` : `${y}`};
}
function timeline() {
  const events = new Map(), out = [], ev = k => events.get(k) || events.set(k, {kind: "Event", title: k, photos: []}).get(k);
  for (const n of DATA.notes) {
    const k = String(n.event || "").trim();
    if (k) { const e = ev(k); e.note ||= n; e.when ||= when(n.date); }
    else out.push({kind: "Reflection", title: n.title || "Untitled", note: n, when: when(n.date)});
  }
  for (const p of DATA.photos) {
    const k = String(p.event || "").trim(), w = when(p.date); if (!k) continue;
    const e = ev(k); e.photos.push(p); if (w && (!e.shot || w.key > e.shot.key)) e.shot = w;
  }
  events.forEach(e => out.push({...e, when: e.shot || e.when})); // an album's latest photo date wins, else its reflection's
  for (const p of DATA.projects) { const w = when(p.year); if (w) out.push({kind: "Project", title: p.title, sub: p.summary, proj: p, when: w}); }
  for (const a of DATA.achievements) out.push({kind: "Achievement", title: a.title, sub: a.note, when: when(a.date)});
  return out.sort((a, b) => (b.when?.key ?? -1) - (a.when?.key ?? -1));
}

const APPS = [
  {id:"about", title:"About Me", icon:"user", c:"var(--accent)", size:[860,600]},
  {id:"hub", title:"My Hub", icon:"hub", c:"#2D333B", size:[1000,660]},
  {id:"awards", title:"Achievements", icon:"awards", c:"#D99A00", size:[620,540], has:DATA.achievements.length},
  {id:"skills", title:"Skills & Education", icon:"cap", c:"#2E9E68", size:[700,540], has:DATA.skills.length + DATA.education.length},
  {id:"notes", title:"Notebook", icon:"note", c:"#D9A400", size:[800,540], has:DATA.notes.length},
  {id:"timeline", title:"Timeline", icon:"time", c:"#5E5CE6", size:[760,620], has:timeline().length},
  {id:"photos", title:"Photos", icon:"photo", c:"#D9487F", size:[820,580], has:DATA.photos.length},
  {id:"resume", title:"Résumé", icon:"file", c:"#E5533D", size:[760,660], has:/^https:\/\//.test(DATA.resume || "") ? 1 : 0},
  {id:"music", title:"Music", icon:"music", c:"#1DB954", size:[880,620], has:MUSIC?.tracks?.length ? 1 : 0},
  {id:"contact", title:"Contact", icon:"globe", c:"#1F9BD1", size:[780,540]},
  {id:"terminal", title:"Terminal", icon:"terminal", c:"#3A3A40", size:[660,420]},
  {id:"prefs", title:"System Settings", icon:"prefs", c:"#8E8E93", size:[780,540]}
].filter(a => a.has !== 0);
const A = Object.fromEntries(APPS.map(a => [a.id, a]));
const ACCENTS = [["Amber","#E8690C"],["Blue","#007AFF"],["Green","#28A745"],["Pink","#E0245E"],["Graphite","#6E6E73"]];
const WALLS = [["glow","Glow"],["paris","Paris"],["aurora","Aurora"],["grid","Grid"],["plain","Plain"],
  ...(F.wallpapers || []).filter(w => /^https:\/\//.test(w.image || "")).map((w, i) => ["u" + i, w.name || `Wallpaper ${i + 1}`, w.image])];
const S = {front:null, filter:"All", q:"", repo:null, pane:"look", note:null, photo:-1, album:null, page:"home"};
const W = {};   // open windows: id -> {x, y, w, h, max, min}
let POS = {};   // remembered window rectangles per visitor
try { POS = JSON.parse(store.get("os-wins") || "{}") || {}; } catch (e) {}
const remember = id => { const {x, y, w, h} = W[id]; POS[id] = {x, y, w, h}; store.set("os-wins", JSON.stringify(POS)); };
const DOCK = 84; // space the dock takes at the bottom of the desk
const PROMPT = `${(DATA.handle || "guest").toLowerCase()}@portfolio ~ %`;
const T = {lines: [{t:`Last login: ${new Date().toDateString()} on ttys000`}, {t:"Type 'help' to see what this terminal can do."}], hist: [], hi: 0};
const tile = a => `<span class="g ico"><img src="/icons/${a.id}.svg" alt="" draggable="false"></span>`;

/* ===== app views ===== */
const chips = a => a.length ? `<div class="chips">${a.map(x => `<span class="chip mono">${esc(x)}</span>`).join("")}</div>` : "";
const linkBtn = (u, t, pri) => url(u) ? `<a class="btn${pri ? " pri" : ""}" href="${url(u)}" target="_blank" rel="noopener">${esc(t)} ${I.ext}</a>` : "";

const art = () => `<svg viewBox="0 0 400 320" role="img" aria-label="Illustration of a circuit board with a chip marked ${esc(initials)}">
  <defs><pattern id="g" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="10" cy="10" r="1" fill="currentColor" opacity=".18"/></pattern></defs>
  <rect width="400" height="320" fill="url(#g)" style="color:var(--ink)"/>
  <g fill="none" stroke="var(--accent)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
    <path d="M150 130H90l-20-20H20M150 160H40M150 190H100l-20 20H20M250 130h50l20-20h60M250 160h130M250 190h40l30 30h60M180 110V60l-20-20V0M200 110V20M220 110V70l30-30h40M180 210v40l-30 30v40M220 210v60h60l20 20"/>
  </g>
  <g fill="var(--win)" stroke="var(--accent)" stroke-width="3">
    <circle cx="20" cy="110" r="7"/><circle cx="40" cy="160" r="7"/><circle cx="20" cy="210" r="7"/><circle cx="380" cy="110" r="7"/><circle cx="380" cy="160" r="7"/><circle cx="380" cy="220" r="7"/><circle cx="290" cy="40" r="7"/><circle cx="200" cy="20" r="7"/><circle cx="300" cy="290" r="7"/>
  </g>
  <g stroke="var(--ink2)" stroke-width="3" stroke-linecap="round">${[125,145,165,185,205].map(x => `<path d="M${x+5} 104v-10M${x+5} 216v10"/>`).join("")}${[124,144,164,184].map(y => `<path d="M144 ${y+6}h-10M256 ${y+6}h10"/>`).join("")}</g>
  <rect x="144" y="104" width="112" height="112" rx="10" fill="var(--ink)"/>
  <circle cx="160" cy="120" r="4" fill="var(--ink2)"/>
  <text x="200" y="172" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="30" font-weight="500" fill="var(--accent)">${esc(initials)}</text>
  <text x="200" y="196" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" fill="var(--ink2)">v${VERSION}</text>
  <rect x="300" y="248" width="56" height="22" rx="3" fill="none" stroke="var(--ink2)" stroke-width="2"/><path d="M300 259h-20M356 259h20" stroke="var(--ink2)" stroke-width="2"/>
</svg>`;

// About Me is the first thing visitors see, so it reads as one scrolling homepage that links out to every app.
const vAbout = () => {
  const sh = (title, go, label = "See all") => `<div class="sh"><h2>${title}</h2>${go && A[go] ? `<button class="more" data-go="${go}">${label} <span class="ar" aria-hidden="true">→</span></button>` : ""}</div>`;
  const pts = t => { const l = String(t || "").split(/\r?\n/).map(x => x.replace(/^[-•]\s*/, "").trim()).filter(Boolean); return l.length > 1 ? `<ul class="pts">${l.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : l.length ? `<p>${esc(l[0])}</p>` : ""; };
  const now = nowItems(), building = now.length ? [] : DATA.projects.filter(p => p.status);
  const pinned = DATA.projects.filter(p => p.pin), featured = (pinned.length ? pinned : DATA.projects).slice(0, 4);
  const acts = (DATA.experience || []).filter(x => x.title);
  const awards = [...DATA.achievements].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 4);
  return `<div class="home">
  <section class="hero">
    ${url(DATA.photo) ? `<div class="heroph"><img class="heroimg" src="${url(DATA.photo)}" alt="${esc(DATA.name)}"></div>` : `<div class="art">${art()}</div>`}
    <div>
      <p class="kick">${esc([DATA.role, DATA.school].filter(Boolean).join(" · "))}</p>
      <h1>${esc(DATA.name)}</h1>
      <p class="lede">${esc(DATA.bio)}</p>
      <div class="btns">
        <button class="btn pri" data-go="hub">Open My Hub</button>
        <button class="btn" data-go="contact">Get in touch</button>
        ${A.resume ? `<button class="btn" data-go="resume">Résumé</button>` : ""}
      </div>
    </div>
  </section>
  <div class="facts mono"><span><b>${DATA.projects.length}</b> projects</span><span><b>${DATA.achievements.length}</b> achievements</span>${DATA.location ? `<span>${esc(DATA.location)}</span>` : ""}${DATA.handle ? `<span>@${esc(DATA.handle)}</span>` : ""}</div>
  ${now.length || building.length ? sh("Building now") + `<div class="grid">${now.length
    ? now.map(n => `<${n.p ? `button data-proj="${esc(n.p.id)}"` : "div"} class="card"><span><span class="pill">Now</span></span><h3>${esc(n.t)}</h3>${n.note ? `<p>${esc(n.note)}</p>` : ""}</${n.p ? "button" : "div"}>`).join("")
    : building.map(p => `<button class="card" data-proj="${esc(p.id)}"><span><span class="pill">${esc(p.status)}</span></span><h3>${esc(p.title)}</h3><p>${esc(p.summary)}</p></button>`).join("")}</div>` : ""}
  ${featured.length ? sh("Featured projects", "hub", "All projects") + `<div class="grid feat">${featured.map(p => `<button class="card" data-proj="${esc(p.id)}">
    ${url(p.image) ? `<span class="thumb"><img src="${url(p.image)}" alt="" loading="lazy"></span>` : ""}
    <h3>${esc(p.title)}</h3><p>${esc(p.summary)}</p><span class="mono ctx">${esc([p.context, String(p.context).includes(p.year) ? "" : p.year].filter(Boolean).join(" · "))}</span></button>`).join("")}</div>` : ""}
  ${acts.length ? sh("Leadership &amp; activities", "timeline", "Timeline") + `<div class="group">${acts.map(x => `<div class="act"><div class="row"><span class="k">${esc(x.title)}${x.org ? ` · ${esc(x.org)}` : ""}</span><span class="v">${esc(x.date)}</span></div>${pts(x.text)}</div>`).join("")}</div>` : ""}
  ${awards.length ? sh("Achievements", "awards") + `<div class="group">${awards.map(a => `<div class="row"><span class="k">${esc(a.title)}</span><span class="v">${esc(a.note)}</span></div>`).join("")}</div>` : ""}
  ${DATA.skills.length ? sh("Skills", "skills", "Skills &amp; education") + `<div class="skl">${DATA.skills.map(g => `<div><h3>${esc(g.group)}</h3>${chips(g.items)}</div>`).join("")}</div>` : ""}
  ${sh("Get in touch")}<div class="btns"><button class="btn pri" data-go="contact">Contact me</button>${A.resume ? `<button class="btn" data-go="resume">Résumé</button>` : ""}${DATA.links.slice(0, 3).map(l => `<a class="btn" href="${url(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join("")}</div>
  </div>`;
};

/* ===== My Hub ===== */
const slug = s => String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "project";
const LANG = ["#3178C6","#E3B341","#E34C26","#00ADD8","#B07219","#8E5BD9","#3FB950","#DA5B0B"];
const hue = s => LANG[[...String(s)].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7) % LANG.length];
const owner = () => esc(DATA.handle || slug(DATA.name));
// Tiny Markdown for READMEs: # headings, - lists, **bold**, *italic*, `code`, [text](https://...). Escapes first, so typed HTML stays text.
function md(src) {
  const inline = t => esc(t)
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>")
    .replace(/(^|[^*])\*([^*\s][^*]*)\*/g, "$1<i>$2</i>")
    .replace(/\[([^\]]+)\]\((https:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
  const out = []; let kind = null, buf = [];
  const flush = () => {
    if (kind === "p") out.push(`<p>${buf.map(inline).join("<br>")}</p>`);
    if (kind === "ul") out.push(`<ul>${buf.map(x => `<li>${inline(x)}</li>`).join("")}</ul>`);
    kind = null; buf = [];
  };
  const add = (k, t) => { if (kind !== k) flush(); kind = k; buf.push(t); };
  for (const line of String(src || "").split(/\r?\n/)) {
    const h = line.match(/^(#{1,3})\s+(.*)/), li = line.match(/^\s*[-*]\s+(.*)/);
    if (h) { flush(); out.push(`<h${h[1].length + 2}>${inline(h[2])}</h${h[1].length + 2}>`); }
    else if (li) add("ul", li[1]);
    else if (!line.trim()) flush();
    else add("p", line);
  }
  flush();
  return out.join("");
}
const lang = p => { const l = p.stack[0] || p.tags[0]; return l ? `<span><i class="ldot" style="background:${hue(l)}"></i>${esc(l)}</span>` : ""; };
const repoMatches = p => (S.filter === "All" || p.tags.includes(S.filter)) && (!S.q || [p.title, p.summary, ...p.tags, ...p.stack].join(" ").toLowerCase().includes(S.q.toLowerCase()));
const repoList = () => DATA.projects.filter(repoMatches).map(p => `<div class="ritem">
    <div><span><button class="rname" data-repo="${esc(p.id)}">${esc(p.title)}</button> <span class="pub">${p.draft ? "Draft" : "Public"}</span>${p.status ? ` <span class="pill">${esc(p.status)}</span>` : ""}</span>
    <p class="rsum">${esc(p.summary)}</p>
    ${p.tags.length ? `<div class="topics">${p.tags.map(t => `<span class="pill">${esc(t)}</span>`).join("")}</div>` : ""}
    <div class="rmeta">${lang(p)}${p.context ? `<span>${esc(p.context)}</span>` : ""}${p.year ? `<span>${esc(p.year)}</span>` : ""}</div></div>
    ${url(p.link) ? `<a class="btn small" href="${url(p.link)}" target="_blank" rel="noopener">Open ${I.ext}</a>` : "<span></span>"}
  </div>`).join("") || `<p class="empty">No projects match.</p>`;
const hubBar = crumb => `<div class="hubbar"><span class="hubmark">${I.hub}</span><b>My Hub</b><span class="crumb">/ ${crumb}</span></div>`;
const vProfile = () => `<aside class="prof">
    ${avatar()}
    <h1>${esc(DATA.name)}</h1>${DATA.handle ? `<p class="h">${esc(DATA.handle)}</p>` : ""}
    ${DATA.role ? `<p class="role">${esc(DATA.role)}</p>` : ""}
    ${DATA.bio ? `<p class="bio">${esc(DATA.bio)}</p>` : ""}
    <ul>
      ${DATA.education[0] ? `<li>${I.cap}<span>${esc(DATA.education[0].school)}</span></li>` : ""}
      ${DATA.location ? `<li>${I.pin}<span>${esc(DATA.location)}</span></li>` : ""}
      ${mail(DATA.email) ? `<li>${I.contact}<a href="mailto:${mail(DATA.email)}">${mail(DATA.email)}</a></li>` : ""}
      ${DATA.links.filter(l => url(l.url)).map(l => `<li>${I.link}<a href="${url(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a></li>`).join("")}
    </ul>
    ${DATA.achievements.length ? `<h3>Achievements</h3><ul class="ach">${DATA.achievements.map(a => `<li>${I.awards}<span><b>${esc(a.title)}</b>${a.note ? `<small>${esc(a.note)}</small>` : ""}</span></li>`).join("")}</ul>` : ""}
  </aside>`;
const vHubHome = () => {
  const pinned = DATA.projects.filter(p => p.pin), pins = (pinned.length ? pinned : DATA.projects).slice(0, 6);
  const tg = ["All", ...new Set(DATA.projects.flatMap(p => p.tags))];
  return hubBar(`<b>${owner()}</b>`) + `<div class="hubwrap"><div class="hubgrid">
    ${vProfile()}
    <section>
      ${DATA.hubReadme ? `<div class="readme"><header class="mono">${owner()} / README.md</header><div class="md">${md(DATA.hubReadme)}</div></div>` : ""}
      ${pins.length ? `<h2>${pinned.length ? "Pinned" : "Featured"}</h2><div class="pins">${pins.map(p => `<div class="pin">${url(p.image) ? `<button class="shot" data-repo="${esc(p.id)}" aria-label="Open ${esc(p.title)}"><img src="${url(p.image)}" alt="" loading="lazy"></button>` : ""}
        <span><button class="rname" data-repo="${esc(p.id)}">${esc(p.title)}</button> <span class="pub">Public</span></span>
        <p class="rsum">${esc(p.summary)}</p><div class="rmeta">${lang(p)}${p.year ? `<span>${esc(p.year)}</span>` : ""}</div></div>`).join("")}</div>` : ""}
      <h2>Repositories<span class="count" id="rcount">${DATA.projects.filter(repoMatches).length}</span></h2>
      <div class="rtools"><input id="repoQ" type="search" placeholder="Find a repository…" aria-label="Find a repository" value="${esc(S.q)}" autocomplete="off">
        ${tg.length > 2 ? `<div class="seg" role="group" aria-label="Filter by tag">${tg.map(t => `<button data-filter="${esc(t)}" aria-pressed="${S.filter === t}">${esc(t)}</button>`).join("")}</div>` : ""}</div>
      <div class="rlist">${repoList()}</div>
      ${ghUser() ? `<h2>On GitHub <a class="count" href="https://github.com/${esc(ghUser())}" target="_blank" rel="noopener">@${esc(ghUser())}</a></h2><div class="rlist" id="ghList">${ghList()}</div>` : ""}
    </section></div></div>`;
};
const vRepo = p => hubBar(`${owner()} / <b>${esc(slug(p.title))}</b>`) + `<div class="hubwrap">
    <button class="back" data-back>${I.back}All repositories</button>
    <div class="rtitle">${I.repo}<h1>${owner()} / <b>${esc(slug(p.title))}</b></h1><span class="pub">${p.draft ? "Draft" : "Public"}</span><span class="sp"></span>${url(p.link) ? `<a class="btn pri" href="${url(p.link)}" target="_blank" rel="noopener">Open project ${I.ext}</a>` : ""}</div>
    ${url(p.image) ? `<img class="shot-lg" src="${url(p.image)}" alt="Screenshot of ${esc(p.title)}">` : ""}
    <div class="rgrid">
      <div class="readme"><header class="mono">README.md</header><div class="md"><h3>${esc(p.title)}</h3>${p.detail ? md(p.detail) : `<p>${esc(p.summary)}</p>`}${p.role ? `<p><b>My role:</b> ${esc(p.role)}</p>` : ""}</div></div>
      <aside class="about2"><h3>About</h3><p>${esc(p.summary)}</p>
        ${url(p.link) ? `<p class="lnk">${I.link}<a href="${url(p.link)}" target="_blank" rel="noopener">${esc(p.link.replace(/^https:\/\/(www\.)?/, ""))}</a></p>` : ""}
        ${p.tags.length + p.stack.length ? `<div class="topics">${[...p.tags, ...p.stack].map(t => `<span class="pill">${esc(t)}</span>`).join("")}</div>` : ""}
        <ul>${p.context ? `<li>${I.folder}${esc(p.context)}</li>` : ""}${p.year ? `<li>${I.cal}${esc(p.year)}</li>` : ""}${p.status ? `<li>${I.dot}${esc(p.status)}</li>` : ""}</ul>
      </aside>
    </div></div>`;
// Public repos pulled live from GitHub (unauthenticated API: 60 requests/hour per visitor, plenty here).
const ghUser = () => (String(DATA.github || "").match(/github\.com\/([A-Za-z0-9-]+)/) || [])[1];
let GH = null; // null | "loading" | "error" | repo[]
async function loadGH() {
  if (!ghUser() || GH) return;
  GH = "loading"; paintGH();
  try {
    const r = await fetch(`https://api.github.com/users/${ghUser()}/repos?sort=pushed&per_page=100`);
    if (!r.ok) throw new Error(r.status);
    GH = (await r.json()).filter(x => !x.fork && !x.archived).slice(0, 30);
  } catch (e) { GH = "error"; }
  paintGH();
}
const ghList = () => GH === "loading" || GH === null ? `<p class="empty">Loading from GitHub…</p>` : GH === "error" ? `<p class="empty">Couldn't reach GitHub right now.</p>` : !GH.length ? `<p class="empty">No public repositories yet.</p>`
  : GH.map(r => `<div class="ritem"><div><span><a class="rname" href="${url(r.html_url)}" target="_blank" rel="noopener">${esc(r.name)}</a> <span class="pub">Public</span></span>
    ${r.description ? `<p class="rsum">${esc(r.description)}</p>` : ""}
    ${(r.topics || []).length ? `<div class="topics">${r.topics.slice(0, 6).map(t => `<span class="pill">${esc(t)}</span>`).join("")}</div>` : ""}
    <div class="rmeta">${r.language ? `<span><i class="ldot" style="background:${hue(r.language)}"></i>${esc(r.language)}</span>` : ""}${r.stargazers_count ? `<span>★ ${+r.stargazers_count}</span>` : ""}<span>Updated ${esc(new Date(r.pushed_at).toLocaleDateString(undefined, {day:"numeric", month:"short", year:"numeric"}))}</span></div></div>
    ${url(r.homepage) ? `<a class="btn small" href="${url(r.homepage)}" target="_blank" rel="noopener">Site ${I.ext}</a>` : "<span></span>"}</div>`).join("");
function paintGH() { const el = win("hub")?.querySelector("#ghList"); if (el) el.innerHTML = ghList(); }

/* ===== Notes, Photos, Résumé ===== */
const noteSide = () => { const cur = (DATA.notes.find(n => n.id === S.note) || DATA.notes[0])?.id;
  return `<div class="lbl">Notebook</div>` + DATA.notes.map(n => `<button data-note="${n.id}" aria-current="${cur === n.id}"><span class="nt"><b>${esc(n.title || "Untitled")}</b><small>${esc([n.event, n.date].filter(Boolean).join(" · "))}</small></span></button>`).join(""); };
const vNote = () => { const n = DATA.notes.find(x => x.id === S.note) || DATA.notes[0]; if (!n) return "";
  const pics = n.event ? DATA.photos.filter(p => albumOf(p) === n.event) : [];
  return `<article class="note"><p class="v mono">${n.draft ? `<span class="pill">Draft</span> ` : ""}${n.event ? `<span class="pill">${esc(n.event)}</span> ` : ""}${esc(n.date)}</p><h1>${esc(n.title || "Untitled")}</h1><div class="md flushmd">${md(n.body)}</div>
    ${pics.length ? `<h2>Photos from ${esc(n.event)}</h2><div class="pgrid">${pics.map((p, i) => `<button data-album-open="${esc(n.event)}" data-idx="${i}" aria-label="${esc(p.caption || "Photo " + (i + 1))}"><img src="${url(p.image)}" alt="" loading="lazy"></button>`).join("")}</div>` : ""}</article>`; };
// Photos are grouped into an album per event; with no events at all, it's one flat gallery.
const albumOf = p => String(p.event || "").trim();
const hasAlbums = () => DATA.photos.some(albumOf);
const albumList = () => S.album === null ? DATA.photos : DATA.photos.filter(p => albumOf(p) === S.album);
const vPhotos = () => {
  if (S.album === null && hasAlbums()) {
    const names = [...new Set(DATA.photos.map(albumOf))];
    return `<div class="vhead"><h1>Photos</h1><p>${names.length} album${names.length === 1 ? "" : "s"} · ${DATA.photos.length} photos</p></div>
    <div class="pgrid albums">${names.map(a => { const ps = DATA.photos.filter(p => albumOf(p) === a);
      return `<button data-album="${esc(a)}"><img src="${url(ps[0].image)}" alt="" loading="lazy"><span><b>${esc(a || "Other")}</b><small>${ps.length} photo${ps.length === 1 ? "" : "s"}</small></span></button>`; }).join("")}</div>`;
  }
  const list = albumList(), n = list.length, i = S.photo, p = list[i], name = S.album === null ? "Photos" : S.album || "Other";
  const up = S.album === null ? "" : `<button class="back" data-album-back>${I.back}All albums</button>`;
  if (p) return `<div class="ptool"><button class="back" data-photo="-1">${I.back}${esc(name)}</button><span class="v">${i + 1} of ${n}</span><span class="sp"></span>
    <button class="nav" data-photo="${(i - 1 + n) % n}" data-dir="-1" aria-label="Previous photo">${I.back}</button><button class="nav" data-photo="${(i + 1) % n}" data-dir="1" aria-label="Next photo">${I.fwd}</button></div>
    <figure class="pview"><img src="${url(p.image)}" alt="${esc(p.caption || "Photo " + (i + 1))}">${p.caption || p.date ? `<figcaption>${esc(p.caption)}${p.caption && p.date ? " · " : ""}${esc(p.date)}</figcaption>` : ""}</figure>`;
  return `${up}<div class="vhead"><h1>${esc(name)}</h1><p>${n} photo${n === 1 ? "" : "s"}</p></div>
    <div class="pgrid">${list.map((p, i) => `<button data-photo="${i}" aria-label="${esc(p.caption || "Photo " + (i + 1))}"><img src="${url(p.image)}" alt="" loading="lazy"></button>`).join("")}</div>`;
};
const embed = u => { const m = String(u).match(/drive\.google\.com\/file\/d\/([\w-]+)/); return m ? `https://drive.google.com/file/d/${m[1]}/preview` : /\.pdf($|[?#])/i.test(u) || /^https:\/\/[^/]+\/resume($|[?#])/.test(u) ? u : ""; };
const vResume = () => { const e = embed(DATA.resume);
  return `<div class="browser"><div class="btool"><div class="addr">${I.file}<span><b>${esc(DATA.name)}</b> — Résumé</span></div><a class="btn small" href="${url(DATA.resume)}" target="_blank" rel="noopener">Open ${I.ext}</a></div>
  ${e ? `<iframe class="pdf" src="${url(e)}" title="Résumé of ${esc(DATA.name)}"></iframe>` : `<div class="bpage"><h1>Résumé</h1><p class="lede">My résumé is hosted elsewhere.</p>${linkBtn(DATA.resume, "Open résumé", true)}</div>`}</div>`; };

const cover = u => url(u) ? `<img src="${url(u)}" alt="" loading="lazy">` : `<span class="noart">${I.music}</span>`;
const ext = u => url(u) ? `href="${url(u)}" target="_blank" rel="noopener"` : "";
const vMusic = () => `<div class="vhead"><h1>Music</h1><p>What I've played most on Spotify over the last 6 months.</p></div>
  ${MUSIC.artists.length ? `<h2>Top artists</h2><div class="mgrid">${MUSIC.artists.map(a => `<a class="mcard round" ${ext(a.url)}>${cover(a.image)}<b>${esc(a.name)}</b></a>`).join("")}</div>` : ""}
  <h2>Top songs</h2><ol class="tracks">${MUSIC.tracks.map((t, i) => `<li><a ${ext(t.url)}><span class="n mono">${i + 1}</span>${cover(t.album.image)}<span class="tt"><b>${esc(t.name)}</b><small>${esc([t.artist, t.album.name].filter(Boolean).join(" · "))}</small></span></a></li>`).join("")}</ol>
  ${MUSIC.albums.length ? `<h2>Top albums</h2><div class="mgrid">${MUSIC.albums.map(a => `<a class="mcard" ${ext(a.url)}>${cover(a.image)}<b>${esc(a.name)}</b><small>${esc(a.artist)}</small></a>`).join("")}</div>` : ""}
  <p class="v" style="margin-top:20px;font-size:12px">Data from Spotify.</p>`;

const vTimeline = () => { let year;
  return `<div class="vhead"><h1>Timeline</h1><p>Events, projects and achievements, newest first.</p></div><div class="tl">` + timeline().map(e => {
    const y = e.when ? e.when.year : "Undated", head = y !== year ? `<h2 class="tly">${y}</h2>` : ""; year = y;
    const n = e.photos?.length, sub = e.kind === "Event" && e.note && e.note.title !== e.title ? e.note.title : e.sub;
    const acts = [e.note && `<button class="btn small" data-note="${e.note.id}">Read reflection</button>`,
      n && `<button class="btn small" data-album-open="${esc(e.title)}" data-idx="-1">See ${n} photo${n === 1 ? "" : "s"}</button>`,
      e.proj && `<button class="btn small" data-repo="${esc(e.proj.id)}">Open project</button>`].filter(Boolean).join("");
    return head + `<div class="tli"><span class="dot"></span><div class="tlb">${n ? `<img class="tlimg" src="${url(e.photos[0].image)}" alt="" loading="lazy">` : ""}<div>
      <p class="v mono">${esc(e.when?.label || "")} <span class="pill">${e.kind}</span></p><b>${esc(e.title)}</b>${sub ? `<small>${esc(sub)}</small>` : ""}${acts ? `<div class="btns">${acts}</div>` : ""}</div></div></div>`;
  }).join("") + `</div>`; };

// "Currently working on": one line each in /admin, "Title — note"; a title matching a project opens it.
const nowItems = () => String(DATA.now || "").split(/\r?\n/).map(l => l.trim()).filter(Boolean).slice(0, 5).map(l => {
  const [t, ...rest] = l.split(/\s+[—–-]\s+/);
  return {t, note: rest.join(" — "), p: DATA.projects.find(p => p.title.toLowerCase() === t.toLowerCase())};
});

const vHub = () => { const p = S.repo && DATA.projects.find(x => x.id === S.repo); return p ? vRepo(p) : vHubHome(); };

const vAwards = () => {
  const years = [...new Set(DATA.achievements.map(a => a.date.slice(0,4)))].sort().reverse();
  return `<div class="vhead"><h1>Achievements</h1><p>Competitions, fairs and programmes.</p></div>
  <div class="group" style="padding:0 14px">${years.map(y => `<div class="yr"><span class="mono">${esc(y) || "Other"}</span><div class="aw">${DATA.achievements.filter(a => a.date.startsWith(y)).map(a => `<div><b>${esc(a.title)}</b>${a.note ? `<small>${esc(a.note)}</small>` : ""}${a.date.length > 4 ? `<span class="mono">${esc(a.date)}</span>` : ""}</div>`).join("")}</div></div>`).join("")}</div>`;
};

const vSkills = () => `<div class="vhead"><h1>Skills & Education</h1><p>${DATA.skills.length ? "Tools I use and where I study." : "Where I study."}</p></div>
  ${DATA.skills.length ? `<div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(240px,1fr))">${DATA.skills.map(g => `<div class="card"><h3>${esc(g.group)}</h3>${chips(g.items)}</div>`).join("")}</div>` : ""}
  ${DATA.education.length ? `<h2>Education</h2>
  <div class="group">${DATA.education.map(e => `<div class="row"><span><span class="k">${esc(e.school)}</span>${e.course ? `<br><span class="v">${esc(e.course)}</span>` : ""}</span>${e.years ? `<span class="v mono">${esc(e.years)}</span>` : ""}</div>`).join("")}</div>` : ""}`;

const contactRows = () => [
  ...(mail(DATA.email) ? [{k:"Email", v:DATA.email, href:"mailto:" + DATA.email, copy:DATA.email}] : []),
  ...DATA.links.filter(l => url(l.url)).map(l => ({k:l.label, v:l.url.replace(/^https:\/\/(www\.)?/, ""), href:l.url, copy:l.url})),
  ...(url(DATA.resume) ? [{k:"Résumé", v:"Open document", href:DATA.resume, copy:DATA.resume}] : [])
];
const fav = r => `<span class="fav" style="--c:${r.k === "Email" ? "#1F9BD1" : hue(r.k)}">${r.k === "Email" ? I.contact : esc(r.k[0].toUpperCase())}</span>`;
// Tally form id from a tally.so/r/ID or /embed/ID link set in /admin
const tallyId = () => (String(DATA.tally || "").match(/^https:\/\/tally\.so\/(?:r|embed)\/([A-Za-z0-9]+)/) || [])[1];
// The form is dark (Noir), so it only blends in with a transparent background in dark mode.
const vWrite = () => `<div class="bpage write"><h1>Write to me</h1><p class="v" style="margin:-10px 0 14px">I'll reply to the email you give.</p>
  <iframe class="tally" src="https://tally.so/embed/${tallyId()}?hideTitle=1&alignLeft=1${root.dataset.os === "dark" ? "&transparentBackground=1" : ""}" title="Contact form" loading="lazy"></iframe></div>`;
const vBrowser = () => {
  const rows = contactRows(), link = r => `href="${esc(r.href)}" target="_blank" rel="noopener"`, write = tallyId() && S.page === "write";
  return `<div class="browser">
  <div class="btool">
    <button class="nav" ${write ? `data-page="home"` : "disabled"} aria-label="Back">${I.back}</button><button class="nav" ${tallyId() && !write ? `data-page="write"` : "disabled"} aria-label="Forward">${I.fwd}</button>
    <div class="addr">${I.lock}<span><b>${esc(location.host || "portfolio")}</b>/contact${write ? "/write" : ""}</span></div>
    <button class="nav" data-act="reload" aria-label="Reload page">${I.reload}</button>
  </div>
  <nav class="bmarks" aria-label="Bookmarks">${tallyId() ? `<button class="bm" data-page="write">${fav({k: "Email"})}Write to me</button>` : ""}${rows.map(r => `<a class="bm" ${link(r)}>${fav(r)}${esc(r.k)}</a>`).join("") || `<span class="v">No bookmarks yet</span>`}</nav>
  ${write ? vWrite() : `<div class="bpage">
    <h1>Favourites</h1>
    ${tallyId() ? `<button class="btn pri" data-page="write" style="margin:-4px 0 22px">${I.contact} Write to me</button>` : ""}
    <div class="tiles">${rows.map(r => `<a class="tile" ${link(r)}>${fav(r)}<span>${esc(r.k)}</span><small>${esc(r.v)}</small></a>`).join("") || `<p class="empty">No contact details yet.</p>`}</div>
    <h2>Contact card</h2>
    <div class="group">
      <div class="row"><span><span class="k">${esc(DATA.name)}</span>${DATA.location ? `<br><span class="v">${esc(DATA.location)}</span>` : ""}</span></div>
      ${rows.map(r => `<div class="row"><span><span class="k">${esc(r.k)}</span><br><span class="v mono">${esc(r.v)}</span></span><span class="end"><button class="btn small" data-copy="${esc(r.copy)}">Copy</button></span></div>`).join("")}
    </div>
  </div>`}
  <div class="bstatus" aria-hidden="true"></div>
</div>`;
};

const prefSide = () => `<div class="lbl">System Settings</div>` +
  [["look","Appearance"],["about","About this site"]].map(([id, l]) => `<button data-pane="${id}" aria-current="${S.pane === id}">${I[id]}${l}</button>`).join("");
const vLook = () => {
  const m = store.get("os-theme") || "system", a = getComputedStyle(root).getPropertyValue("--accent").trim().toUpperCase();
  return `<div class="vhead"><h1>Appearance</h1><p>Saved in this browser only.</p></div>
  <div class="group">
    <div class="row"><span class="k">Theme</span><div class="seg" role="group" aria-label="Theme">${["light","dark","system"].map(t => `<button data-theme-set="${t}" aria-pressed="${m === t}">${t[0].toUpperCase() + t.slice(1)}</button>`).join("")}</div></div>
    <div class="row"><span><span class="k">Colour scheme</span><br><span class="v">Noir &amp; Blanc: black and lime green in dark mode, white and ice blue in light mode.</span></span><div class="seg" role="group" aria-label="Colour scheme">${[["nb","Noir & Blanc"],["classic","Classic"]].map(([id, l]) => `<button data-scheme="${id}" aria-pressed="${root.dataset.scheme === id}">${esc(l)}</button>`).join("")}</div></div>
    <div class="row"><span class="k">Accent colour</span>${root.dataset.scheme === "nb" ? `<span class="v">Set by Noir &amp; Blanc</span>` : `<div class="swatches" role="group" aria-label="Accent colour">${ACCENTS.map(([n,c]) => `<button style="background:${c}" data-accent="${c}" aria-label="${n}" title="${n}" aria-pressed="${a === c}"></button>`).join("")}</div>`}</div>
    <div class="row"><span class="k">Wallpaper</span><div class="seg" role="group" aria-label="Wallpaper">${WALLS.map(([id, l]) => `<button data-wall="${id}" aria-pressed="${root.dataset.wall === id}">${l}</button>`).join("")}</div></div>
    <div class="row"><span><span class="k">Layout mode</span><br><span class="v">Multi-window workspace: drag title bars, resize from the bottom-right corner, and use the half-window buttons to snap two windows side by side.</span></span></div>
  </div>`;
};
const vInfo = () => `<div class="group about">
    ${avatar()}
    <h1>${esc(DATA.name)}</h1>
    <p class="v">${esc([DATA.role, DATA.school].filter(Boolean).join(" · "))}</p>
    <div class="spec mono"><span>Version</span><span>Portfolio OS ${VERSION}</span><span>Build</span><span>HTML · CSS · vanilla JS on Vercel</span><span>Layout</span><span>Multi-window workspace</span><span>Made by</span><span>${esc(DATA.name)}${DATA.handle ? " (@" + esc(DATA.handle) + ")" : ""}</span></div>
    <div class="btns" style="justify-content:center;margin-top:14px">${DATA.links.map(l => linkBtn(l.url, l.label)).join("")}</div>
    <p class="v" style="margin-top:10px">© ${new Date().getFullYear()} ${esc(DATA.name)}</p>
  </div>`;

const vTerm = () => `<div class="term">${T.lines.map(l => `<div>${l.p ? `<span class="ps">${esc(PROMPT)}</span> ` : ""}${esc(l.t)}</div>`).join("")}<label class="in"><span class="ps">${esc(PROMPT)}</span><input aria-label="Terminal command" autocomplete="off" autocapitalize="off" spellcheck="false"></label></div>`;

const splitView = (side, main) => `<div class="split"><nav class="side" aria-label="Sidebar">${side}</nav><div class="main">${main}</div></div>`;
const body = id => id === "hub" ? `<div class="main flush">${vHub()}</div>`
  : id === "contact" ? vBrowser()
  : id === "notes" ? splitView(noteSide(), vNote())
  : id === "resume" ? vResume()
  : id === "prefs" ? splitView(prefSide(), S.pane === "about" ? vInfo() : vLook())
  : id === "terminal" ? vTerm()
  : `<div class="main">${({about:vAbout, awards:vAwards, skills:vSkills, photos:vPhotos, music:vMusic, timeline:vTimeline})[id]()}</div>`;

/* ===== terminal ===== */
function exec(cmd) {
  const [c = "", ...args] = cmd.trim().split(/\s+/), a = args.join(" ");
  switch (c.toLowerCase()) {
    case "": return [];
    case "help": return ["whoami        who I am", "about         short bio", "projects, ls  list projects", "awards        achievements", "education     where I study", "skills        what I use", "contact       how to reach me", `open <app>    open a window (${APPS.map(x => x.id).join(", ")})`, "theme <light|dark>", "date, echo, clear", "Tip: press Ctrl/⌘ + K to search everything"];
    case "whoami": return [DATA.name + (DATA.role ? " — " + DATA.role : "")];
    case "about": return [DATA.bio || "No bio yet."];
    case "ls": case "projects": return DATA.projects.length ? DATA.projects.map(p => `${p.title}${url(p.link) ? "  →  " + p.link : ""}`) : ["No projects yet."];
    case "awards": return DATA.achievements.length ? DATA.achievements.map(x => `${(x.date || "----").padEnd(10)}  ${x.title}${x.note ? " · " + x.note : ""}`) : ["No achievements yet."];
    case "education": return DATA.education.length ? DATA.education.map(e => `${e.school}${e.course ? " · " + e.course : ""}${e.years ? "  (" + e.years + ")" : ""}`) : ["Nothing listed yet."];
    case "skills": return DATA.skills.length ? DATA.skills.map(g => `${g.group}: ${g.items.join(", ")}`) : ["No skills listed yet."];
    case "contact": return contactRows().length ? contactRows().map(r => `${r.k.padEnd(10)}  ${r.copy}`) : ["No contact details yet."];
    case "open": if (A[a]) { setTimeout(() => openApp(a)); return [`Opening ${A[a].title}…`]; } return [`open: no app called '${a}'. Try: ${APPS.map(x => x.id).join(", ")}`];
    case "theme": if (a === "light" || a === "dark") { setTimeout(() => setTheme(a)); return [`Theme set to ${a}.`]; } return ["usage: theme light|dark"];
    case "date": return [new Date().toString()];
    case "echo": return [a];
    case "clear": T.lines = []; return [];
    case "sudo": return ["Nice try."];
    default: return [`zsh: command not found: ${c}`];
  }
}
function runTerm(input) {
  const cmd = input.value;
  if (cmd.trim()) { T.hist.push(cmd); T.hi = T.hist.length; }
  const out = exec(cmd);
  if (cmd.trim().toLowerCase() !== "clear") T.lines.push({p:true, t:cmd}, ...out.map(t => ({t})));
  T.lines = T.lines.slice(-300);
  paint("terminal");
  focusTerm();
}
function focusTerm() {
  const el = win("terminal"); if (!el) return;
  const t = el.querySelector(".term"); t.scrollTop = t.scrollHeight;
  el.querySelector(".term input").focus({preventScroll:true});
}

/* ===== window manager ===== */
const desk = $("#desk");
const win = id => document.getElementById("w-" + id);
const visible = () => Object.keys(W).filter(id => !W[id].min).sort((a, b) => (+win(b).style.zIndex) - (+win(a).style.zIndex));
let z = 100;
const frame = id => `<section class="win" id="w-${id}" data-w="${id}" aria-label="${esc(A[id].title)} window">
  <div class="tbar">
    <div class="lights"><button class="l-c" data-act="close" aria-label="Close ${esc(A[id].title)}"><span>×</span></button><button class="l-m" data-act="min" aria-label="Minimise ${esc(A[id].title)}"><span>–</span></button><button class="l-x" data-act="max" aria-label="Expand ${esc(A[id].title)}"><span>+</span></button></div>
    <div class="ttl">${esc(A[id].title)}</div>
    <div class="tr"><button class="snap" data-act="snapL" aria-label="Snap ${esc(A[id].title)} to the left half" title="Snap left">${I.snapL}</button><button class="snap" data-act="snapR" aria-label="Snap ${esc(A[id].title)} to the right half" title="Snap right">${I.snapR}</button></div>
  </div>
  <div class="wb"></div>
  <div class="grip" aria-hidden="true"></div>
</section>`;

function geo(id) {
  const el = win(id), st = W[id];
  el.classList.toggle("max", !!st.max);
  el.classList.toggle("min", !!st.min);
  Object.assign(el.style, {left: st.x + "px", top: st.y + "px", width: st.w + "px", height: st.h + "px"});
}
function paint(id) {
  const el = win(id); if (!el) return;
  if (id === "about") stopReveal(); // its elements are about to be replaced
  const m = el.querySelector(".main"), top = m ? m.scrollTop : 0;
  el.querySelector(".wb").innerHTML = body(id);
  const m2 = el.querySelector(".main"); if (m2) m2.scrollTop = top;
  if (id === "terminal") { const t = el.querySelector(".term"); t.scrollTop = t.scrollHeight; }
}
function chrome() {
  $("#dock").innerHTML = APPS.map((a, i) => (a.id === "terminal" ? '<span class="sep"></span>' : "") +
    `<button data-launch="${a.id}" class="${W[a.id] ? "run" : ""}" aria-label="${esc(a.title)}${W[a.id] ? " (open)" : ""}">${tile(a)}<span class="tip">${esc(a.title)}</span></button>`).join("");
  const f = S.front && W[S.front] && !W[S.front].min ? S.front : null;
  document.querySelectorAll(".win").forEach(w => w.classList.toggle("front", w.dataset.w === f));
  $("#appName").textContent = f ? A[f].title : "Desktop";
  if (f) { if (location.hash.slice(1) !== f) history.replaceState(null, "", "#" + f); }
  else if (location.hash) history.replaceState(null, "", location.pathname);
}
function focus(id) {
  S.front = id;
  win(id).style.zIndex = ++z;
  chrome();
  if (id === "terminal") focusTerm();
}
// macOS-style: windows fly out of their dock icon and back into it (skipped with reduced motion).
const calm = matchMedia("(prefers-reduced-motion: reduce)");
function fly(el, id, out) {
  const icon = document.querySelector(`#dock [data-launch="${id}"]`);
  if (calm.matches || !icon || !el.animate) return null;
  el.getAnimations().forEach(a => a.cancel());
  const w = el.getBoundingClientRect(), i = icon.getBoundingClientRect();
  const dock = `translate(${i.x + i.width / 2 - (w.x + w.width / 2)}px, ${i.y + i.height / 2 - (w.y + w.height / 2)}px) scale(${Math.max(i.width / w.width, .04)})`;
  const k = [{transform: dock, opacity: .2}, {transform: "none", opacity: 1}];
  return el.animate(out ? k.reverse() : k, {duration: out ? 220 : 260, easing: out ? "cubic-bezier(.35,0,.65,1)" : "cubic-bezier(.15,.85,.25,1)", fill: out ? "forwards" : "none"});
}
const EASE = "cubic-bezier(.2,.8,.2,1)";
// About Me's first open: blocks rise in as they scroll into view, staggered per batch. Paused animations hold them
// hidden, so nothing is left on the elements and a repaint (theme switch) simply shows them.
let revealed = false, stopReveal = () => {};
calm.addEventListener("change", () => stopReveal()); // reduced motion switched on mid-visit: show everything now
function reveal(el) {
  if (revealed || calm.matches || !el.animate) return;
  revealed = true;
  const anims = new Map();
  const io = new IntersectionObserver(es => es.filter(e => e.isIntersecting).forEach((e, i) => {
    const a = anims.get(e.target); io.unobserve(e.target);
    a.effect.updateTiming({delay: Math.min(i, 8) * 55}); a.play();
  }), {root: el.querySelector(".main")});
  el.querySelectorAll(".heroph,.hero .art,.kick,.home h1,.lede,.home .btns,.facts,.sh,.home .card,.home .group,.skl>div").forEach(t => {
    const a = t.animate([{opacity: 0, transform: "translateY(14px)"}, {opacity: 1, transform: "none"}], {duration: 480, easing: EASE, fill: "backwards"});
    a.pause(); anims.set(t, a); io.observe(t);
  });
  stopReveal = () => { io.disconnect(); anims.forEach(a => a.cancel()); anims.clear(); stopReveal = () => {}; };
}
// Going deeper slides in from the right (1), going back from the left (-1).
function slide(id, dir) {
  const m = win(id)?.querySelector(".main");
  if (m && !calm.matches && m.animate) m.animate([{opacity: 0, transform: `translateX(${dir * 18}px)`}, {opacity: 1, transform: "none"}], {duration: 240, easing: EASE});
}
const shown = id => W[id] && !W[id].min; // a window that is just opening already flies in, so it doesn't also slide
function openApp(id) {
  if (!A[id]) return;
  menu(false);
  const hidden = !W[id] || W[id].min, fresh = !W[id];
  if (!W[id]) {
    const r = desk.getBoundingClientRect(), H = r.height - DOCK, [w0, h0] = A[id].size;
    const w = Math.min(w0, r.width - 32), h = Math.min(h0, H - 24), n = Object.keys(W).length % 6;
    W[id] = {w, h, x: Math.max(8, clamp(Math.round((r.width - w) / 2 - 70 + n * 30), 8, r.width - w - 8)), y: Math.max(8, clamp(Math.round((H - h) / 2 - 40 + n * 30), 8, H - h))};
    const p = POS[id];
    if (p && p.w >= 300 && p.h >= 200) Object.assign(W[id], {w: Math.min(p.w, r.width), h: Math.min(p.h, r.height), x: clamp(p.x, 120 - p.w, r.width - 120), y: clamp(p.y, 0, r.height - 44)});
    desk.insertAdjacentHTML("beforeend", frame(id));
    paint(id);
    if (id === "hub") loadGH();
  }
  W[id].min = false;
  geo(id); focus(id);
  if (hidden) fly(win(id), id);
  if (fresh) bounce(id);
  if (fresh && id === "about") reveal(win(id));
}
function closeApp(id) {
  if (id === "about") stopReveal();
  const el = win(id);
  if (el) { // id freed now so the app can reopen mid-animation
    const a = fly(el, id, true); el.id = ""; el.classList.add("closing");
    a ? a.finished.then(() => el.remove(), () => el.remove()) : el.remove();
  }
  delete W[id];
  if (S.front === id) S.front = visible()[0] || null;
  chrome();
}
function minApp(id) {
  W[id].min = true;
  const el = win(id), a = fly(el, id, true);
  // hide once it has reached the dock; skip if the window was restored meanwhile
  a ? a.finished.then(() => { if (W[id]?.min) { geo(id); a.cancel(); } }, () => {}) : geo(id);
  if (S.front === id) S.front = visible()[0] || null;
  chrome();
}
function snap(id, right) {
  const r = desk.getBoundingClientRect(), half = Math.round(r.width / 2);
  Object.assign(W[id], {x: right ? half : 0, y: 0, w: right ? r.width - half : half, h: r.height - DOCK, max: false});
  geo(id); focus(id); remember(id);
}
function all() { Object.keys(W).forEach(paint); widgets(); chrome(); $("#themeQuick").innerHTML = root.dataset.os === "dark" ? I.sun : I.moon; }

/* ===== desktop ===== */
function widgets() {
  $("#widgets").innerHTML = `<div class="wdg me">
      ${avatar()}<b>${esc(DATA.name)}</b>
      <small>${esc([DATA.role, DATA.location].filter(Boolean).join(" · "))}</small>
      <div class="btns"><button class="btn small pri" data-launch="about">About me</button><button class="btn small" data-launch="contact">Contact</button></div>
    </div>
    <div class="wdg clockw"><div class="t" id="wTime"></div><div class="d" id="wDate"></div></div>
    ${nowItems().length ? `<div class="wdg noww"><span class="wt">Currently working on</span>${nowItems().map(n => {
      const inner = `<b>${esc(n.t)}</b>${n.note ? `<small>${esc(n.note)}</small>` : ""}`;
      return n.p ? `<button class="nw" data-repo="${esc(n.p.id)}">${inner}</button>` : `<div class="nw">${inner}</div>`; }).join("")}</div>` : ""}`;
  tick();
}
$("#icons").innerHTML = APPS.map(a => `<button class="ic" data-launch="${a.id}">${tile(a)}<span class="lb">${esc(a.title)}</span></button>`).join("");
function tick() {
  const d = new Date();
  $("#clock").textContent = d.toLocaleString(undefined, {weekday:"short", day:"numeric", month:"short", hour:"2-digit", minute:"2-digit"});
  const t = $("#wTime"); if (t) { t.textContent = d.toLocaleTimeString(undefined, {hour:"2-digit", minute:"2-digit"}); $("#wDate").textContent = d.toLocaleDateString(undefined, {weekday:"long", day:"numeric", month:"long"}) + (DATA.location ? " · " + DATA.location : ""); }
}

/* ===== theme, menu, toast ===== */
const mq = matchMedia("(prefers-color-scheme: dark)");
function setTheme(m) {
  store.set("os-theme", m);
  root.dataset.os = (m === "dark" || (m === "system" && mq.matches)) ? "dark" : "light";
  all();
}
mq.addEventListener("change", () => { if ((store.get("os-theme") || "system") === "system") setTheme("system"); });
function menu(open) { $("#menu").hidden = !open; $("#logo").setAttribute("aria-expanded", open); if (open) $("#menu button").focus(); }
let tt;
function toast(msg, ms = 1400) { const t = $("#toast"); t.textContent = msg; t.classList.add("on"); clearTimeout(tt); tt = setTimeout(() => t.classList.remove("on"), ms); }

/* ===== events ===== */
document.addEventListener("click", async e => {
  const b = e.target.closest("button"), d = b ? {...b.dataset} : {}, id = b?.closest(".win")?.dataset.w;
  if (!e.target.closest("#menu,#logo")) menu(false);
  if (!e.target.closest("#spot,#spotBtn")) spot(false);
  if (!e.target.closest("#pop,.mb")) closePop();
  if (!e.target.closest("#cc,#ccBtn")) cc(false);
  if (e.target.closest(".term") && !String(getSelection())) focusTerm();
  if (!b) return;
  if (d.pop) { const it = POP[+d.pop]; closePop(); it?.run(); }
  else if (d.mb) { const was = b.getAttribute("aria-expanded") === "true"; closePop(); if (!was) openMenu(b); }
  else if (b.id === "ccBtn") cc($("#cc").hidden);
  else if (b.id === "logo") menu($("#menu").hidden);
  else if (b.id === "themeQuick") setTheme(root.dataset.os === "dark" ? "light" : "dark");
  else if (d.launch || d.go) openApp(d.launch || d.go);
  else if (d.act === "close") closeApp(id);
  else if (d.act === "min") minApp(id);
  else if (d.act === "max") { W[id].max = !W[id].max; geo(id); }
  else if (d.act === "snapL" || d.act === "snapR") snap(id, d.act === "snapR");
  else if (d.proj || d.repo || "back" in d) { const live = shown("hub"); S.repo = d.proj || d.repo || null; openApp("hub"); paint("hub"); win("hub").querySelector(".main").scrollTop = 0; if (live) slide("hub", S.repo ? 1 : -1); }
  else if (d.filter) { S.filter = d.filter; paint("hub"); }
  else if (d.act === "reload") paint("contact");
  else if (d.page) { S.page = d.page; paint("contact"); }
  else if (d.note) { const live = shown("notes"), at = n => DATA.notes.findIndex(x => x.id === n), dir = at(d.note) < at(S.note) ? -1 : 1; S.note = d.note; openApp("notes"); paint("notes"); if (live) slide("notes", dir); }
  else if ("albumOpen" in d) { S.album = d.albumOpen; S.photo = +d.idx; openApp("photos"); paint("photos"); }
  else if ("albumBack" in d || "album" in d) { S.album = "albumBack" in d ? null : d.album; S.photo = -1; paint("photos"); win("photos").querySelector(".main").scrollTop = 0; slide("photos", S.album === null ? -1 : 1); }
  else if ("photo" in d) { S.photo = +d.photo; paint("photos"); win("photos").querySelector(".main").scrollTop = 0; slide("photos", +d.dir || (S.photo < 0 ? -1 : 1)); }
  else if (b.id === "spotBtn") spot($("#spot").hidden);
  else if (d.spot) runSpot(+d.spot);
  else if (d.pane) { S.pane = d.pane; paint("prefs"); }
  else if (d.themeSet) setTheme(d.themeSet);
  else if (d.accent) { root.style.setProperty("--accent", d.accent); store.set("os-accent", d.accent); all(); }
  else if (d.scheme) { root.dataset.scheme = d.scheme; store.set("os-scheme", d.scheme); all(); }
  else if (d.wall) { setWall(d.wall); paint("prefs"); }
  else if (d.copy) { try { await navigator.clipboard.writeText(d.copy); toast("Copied"); } catch (err) { toast("Copy not allowed here"); } }
  else if (d.menu === "about" || d.menu === "prefs") { S.pane = d.menu === "about" ? "about" : "look"; menu(false); openApp("prefs"); paint("prefs"); }
  else if (d.menu === "desktop") { menu(false); Object.keys(W).forEach(minApp); }
  else if (d.menu === "closeall") { menu(false); Object.keys(W).forEach(closeApp); }
  if (b.closest("#cc")) d.launch ? cc(false) : drawCC(); // keep the Control Centre's pressed states current
});

desk.addEventListener("pointerdown", e => {
  const el = e.target.closest(".win"); if (!el) return;
  const id = el.dataset.w, st = W[id];
  if (S.front !== id) focus(id);
  const grip = e.target.closest(".grip"), bar = e.target.closest(".tbar");
  if (innerWidth < 768 || e.button !== 0 || st.max || !(grip || (bar && !e.target.closest("button")))) return;
  const r = desk.getBoundingClientRect(), sx = e.clientX, sy = e.clientY, o = {...st}, h = grip || bar;
  h.setPointerCapture(e.pointerId); el.classList.add("drag");
  const mv = ev => {
    const dx = ev.clientX - sx, dy = ev.clientY - sy;
    if (grip) { st.w = clamp(o.w + dx, 300, r.width - o.x); st.h = clamp(o.h + dy, 200, r.height - o.y); }
    else { st.x = clamp(o.x + dx, 120 - o.w, r.width - 120); st.y = clamp(o.y + dy, 0, r.height - 44); zone = edge(ev); showZone(zone); } // keep a grabbable strip on screen
    geo(id);
  };
  let zone = "";
  const up = () => {
    showZone("");
    if (zone === "T") { st.max = true; geo(id); } else if (zone) snap(id, zone === "R");
    remember(id); el.classList.remove("drag"); h.removeEventListener("pointermove", mv); h.removeEventListener("pointerup", up); h.removeEventListener("pointercancel", up); };
  h.addEventListener("pointermove", mv); h.addEventListener("pointerup", up); h.addEventListener("pointercancel", up);
});
desk.addEventListener("dblclick", e => {
  const bar = e.target.closest(".tbar"); if (!bar || e.target.closest("button") || innerWidth < 768) return;
  const id = bar.closest(".win").dataset.w; W[id].max = !W[id].max; geo(id);
});
desk.addEventListener("keydown", e => {
  if (!e.target.matches(".term input")) return;
  if (e.key === "Enter") runTerm(e.target);
  else if (e.key === "ArrowUp" || e.key === "ArrowDown") {
    e.preventDefault();
    T.hi = clamp(T.hi + (e.key === "ArrowUp" ? -1 : 1), 0, T.hist.length);
    e.target.value = T.hist[T.hi] || "";
  }
});
document.addEventListener("keydown", e => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); spot($("#spot").hidden); return; }
  if (e.key === "Escape") { menu(false); spot(false); closePop(); cc(false); }
  if (!$("#pop").hidden && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
    e.preventDefault(); const bs = [...$("#pop").querySelectorAll("button:not(:disabled)")], i = bs.indexOf(document.activeElement);
    bs[(i + (e.key === "ArrowDown" ? 1 : bs.length - 1)) % bs.length]?.focus(); return;
  }
  // Ctrl/Cmd+W belongs to the browser (closes the tab), so window shortcuts use Alt/Option
  if (e.altKey && !e.ctrlKey && !e.metaKey && (e.code === "KeyW" || e.code === "KeyM") && front() && !e.target.matches("input,textarea")) {
    e.preventDefault(); e.code === "KeyW" ? closeApp(front()) : minApp(front()); return;
  }
  if (S.front === "photos" && S.photo >= 0 && (e.key === "ArrowLeft" || e.key === "ArrowRight") && !e.target.matches("input,textarea")) {
    const n = albumList().length; S.photo = (S.photo + (e.key === "ArrowRight" ? 1 : n - 1)) % n; paint("photos"); slide("photos", e.key === "ArrowRight" ? 1 : -1);
  }
});

/* ===== Spotlight (Ctrl/Cmd + K) ===== */
const SP = {i: 0, items: []};
function spotItems(q) {
  q = q.trim().toLowerCase();
  const all = [
    ...APPS.map(a => ({k: "App", t: a.title, icon: a.icon, run: () => openApp(a.id)})),
    ...DATA.projects.map(p => ({k: "Project", t: p.title, s: p.summary, icon: "repo", run: () => { S.repo = p.id; openApp("hub"); paint("hub"); }})),
    ...(A.notes ? DATA.notes.map(n => ({k: "Note", t: n.title || "Untitled", s: [n.event, n.date].filter(Boolean).join(" · "), icon: "note", run: () => { S.note = n.id; openApp("notes"); paint("notes"); }})) : []),
    ...contactRows().map(r => ({k: "Link", t: r.k, s: r.v, icon: "link", run: () => window.open(r.href, "_blank", "noopener")}))
  ];
  return (q ? all.filter(x => (x.t + " " + (x.s || "")).toLowerCase().includes(q)) : all.filter(x => x.k === "App")).slice(0, 8);
}
function spot(open) {
  const el = $("#spot"); if (el.hidden === !open) return;
  el.hidden = !open; $("#spotBtn").setAttribute("aria-expanded", open);
  if (open) { $("#spotQ").value = ""; spotRender(); $("#spotQ").focus(); }
}
function spotRender() { SP.items = spotItems($("#spotQ").value); SP.i = 0; drawSpot(); }
function drawSpot() {
  $("#spotList").innerHTML = SP.items.map((x, i) => `<li><button data-spot="${i}" aria-selected="${i === SP.i}">${I[x.icon]}<span><b>${esc(x.t)}</b>${x.s ? `<small>${esc(x.s)}</small>` : ""}</span><em>${x.k}</em></button></li>`).join("") || `<li class="none">No results</li>`;
}
function runSpot(i) { const x = SP.items[i]; spot(false); x?.run(); }
$("#spotQ").addEventListener("input", spotRender);
$("#spotQ").addEventListener("keydown", e => {
  if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); SP.i = (SP.i + (e.key === "ArrowDown" ? 1 : SP.items.length - 1)) % Math.max(1, SP.items.length); drawSpot(); }
  else if (e.key === "Enter") { e.preventDefault(); runSpot(SP.i); }
});
desk.addEventListener("input", e => {
  if (e.target.id !== "repoQ") return;
  S.q = e.target.value;
  const el = win("hub"); el.querySelector(".rlist").innerHTML = repoList(); el.querySelector("#rcount").textContent = DATA.projects.filter(repoMatches).length;
});
desk.addEventListener("mouseover", e => {   // browser-style status bar showing the hovered link
  const s = $("#w-contact .bstatus"); if (!s) return;
  const a = e.target.closest(".browser a");
  s.textContent = a ? a.getAttribute("href").replace(/^mailto:/, "") : ""; s.classList.toggle("on", !!a);
});
addEventListener("resize", () => {
  layoutIcons();
  const r = desk.getBoundingClientRect();
  for (const id in W) { const st = W[id]; st.x = clamp(st.x, 120 - st.w, Math.max(0, r.width - 120)); st.y = clamp(st.y, 0, Math.max(0, r.height - 44)); geo(id); }
});
addEventListener("hashchange", () => { const h = location.hash.slice(1); if (A[h]) openApp(h); });

/* ===== preview mode ===== */
if (PREVIEW) {
  $(".menubar .sp").insertAdjacentHTML("beforebegin", `<span class="pvw">Preview · not published</span>`);
  addEventListener("storage", e => { if (e.key === "portfolio-preview") location.reload(); }); // live: pressing Preview again refreshes this tab
}

/* ===== desktop extras: menus, icons, dock, Control Centre, notifications, wallpapers ===== */
const $$ = s => [...document.querySelectorAll(s)];
const SRC = "https://github.com/Liquefy7822/Emmanuel-yee";
const front = () => S.front && W[S.front] && !W[S.front].min ? S.front : null;
const cap = s => s[0].toUpperCase() + s.slice(1);

// One popup serves the right-click menus and the menu bar's File / View / Window / Help.
let POP = [];
function popMenu(items, x, y) {
  POP = items.filter(Boolean);
  const pop = $("#pop");
  pop.innerHTML = POP.map((it, i) => it === "-" ? "<hr>" : `<button role="menuitem" data-pop="${i}"${it.off ? " disabled" : ""}><span>${esc(it.t)}</span>${it.k ? `<kbd>${esc(it.k)}</kbd>` : ""}</button>`).join("");
  pop.hidden = false;
  const r = pop.getBoundingClientRect();
  Object.assign(pop.style, {left: Math.max(4, Math.min(x, innerWidth - r.width - 6)) + "px", top: Math.max(30, Math.min(y, innerHeight - r.height - 6)) + "px"});
  pop.querySelector("button:not(:disabled)")?.focus({preventScroll: true});
}
function closePop() { $("#pop").hidden = true; $$(".mb[aria-expanded=true]").forEach(b => b.setAttribute("aria-expanded", "false")); }
const zoomItem = id => ({t: W[id].max ? "Restore size" : "Zoom", run: () => { W[id].max = !W[id].max; geo(id); }});
const winItems = id => [{t: "Minimise", k: "⌥M", run: () => minApp(id)}, zoomItem(id), {t: "Snap left", run: () => snap(id)}, {t: "Snap right", run: () => snap(id, true)}, "-", {t: "Close", k: "⌥W", run: () => closeApp(id)}];
const openSettings = () => { S.pane = "look"; openApp("prefs"); paint("prefs"); };
const MENUS = {
  File: () => [{t: "Open…", k: "⌘K", run: () => spot(true)}, {t: "Close window", k: "⌥W", off: !front(), run: () => closeApp(front())}],
  View: () => [{t: root.dataset.os === "dark" ? "Light mode" : "Dark mode", run: () => setTheme(root.dataset.os === "dark" ? "light" : "dark")}, {t: "Next wallpaper", run: nextWall},
    ...(front() ? ["-", zoomItem(front()), {t: "Snap left", run: () => snap(front())}, {t: "Snap right", run: () => snap(front(), true)}] : [])],
  Window: () => [...(front() ? [{t: "Minimise", k: "⌥M", run: () => minApp(front())}, zoomItem(front()), "-"] : []),
    ...Object.keys(W).map(id => ({t: (id === front() ? "✓ " : "") + A[id].title, run: () => openApp(id)})),
    ...(Object.keys(W).length ? ["-"] : []), {t: "Show desktop", run: () => Object.keys(W).forEach(minApp)}, {t: "Close all windows", off: !Object.keys(W).length, run: () => Object.keys(W).forEach(closeApp)}],
  Help: () => [{t: "Search", k: "⌘K", run: () => spot(true)},
    {t: "Keyboard shortcuts", run: () => toast("⌘/Ctrl K search · ⌥W close · ⌥M minimise · drag a window to a screen edge to snap it", 4500)},
    "-", {t: "View source on GitHub", run: () => open(SRC, "_blank", "noopener")}, {t: "Contact " + DATA.name.split(" ")[0], run: () => openApp("contact")}]
};
function openMenu(b) { const r = b.getBoundingClientRect(); popMenu(MENUS[b.dataset.mb](), r.left, r.bottom + 4); b.setAttribute("aria-expanded", "true"); }
// once a menu is open, hovering another menu title switches to it, like macOS
$(".appmenus").addEventListener("mouseover", e => { const b = e.target.closest(".mb"); if (b && !$("#pop").hidden && $$(".mb[aria-expanded=true]").length && b.getAttribute("aria-expanded") !== "true") { closePop(); openMenu(b); } });
document.addEventListener("contextmenu", e => {
  if (innerWidth < 768) return;
  const ic = e.target.closest(".ic, #dock [data-launch]"), bar = e.target.closest(".tbar");
  let items;
  if (ic) { const id = ic.dataset.launch; items = [{t: W[id] && !W[id].min ? "Show" : "Open", run: () => openApp(id)}, ...(W[id] ? ["-", {t: "Minimise", off: W[id].min, run: () => minApp(id)}, {t: "Close", run: () => closeApp(id)}] : [])]; }
  else if (bar) items = winItems(bar.closest(".win").dataset.w);
  else if (e.target === desk) items = [{t: "Open About Me", run: () => openApp("about")}, {t: "Next wallpaper", run: nextWall}, {t: "Clean up icons", run: () => { IPOS = {}; store.set("os-icons", "{}"); layoutIcons(); }},
    {t: "System Settings…", run: openSettings}, "-", {t: "View source on GitHub", run: () => open(SRC, "_blank", "noopener")}];
  else return; // inside windows keep the browser's own menu (copy, open link…)
  e.preventDefault(); closePop(); popMenu(items, e.clientX, e.clientY);
});

// Desktop icons sit at free positions: drag to move (remembered per visitor), drag on empty desktop to select.
let IPOS = {};
try { IPOS = JSON.parse(store.get("os-icons") || "{}") || {}; } catch (e) {}
function layoutIcons() {
  const all = [...$("#icons").children];
  if (innerWidth < 768) { all.forEach(ic => ic.style.left = ic.style.top = ""); return; }
  const r = desk.getBoundingClientRect(), rows = Math.max(1, Math.floor((r.height - DOCK - 18) / 104));
  all.forEach((ic, i) => {
    const p = IPOS[ic.dataset.launch];
    ic.style.left = clamp(p ? p.x : r.width - 108 - Math.floor(i / rows) * 96, 0, r.width - 90) + "px";
    ic.style.top = clamp(p ? p.y : 18 + (i % rows) * 104, 0, r.height - 100) + "px";
  });
}
let iconDragged = false;
desk.addEventListener("pointerdown", e => {
  if (e.button !== 0 || innerWidth < 768 || e.target.closest(".win,.wdg")) return;
  const ic = e.target.closest(".ic"), r = desk.getBoundingClientRect(), sx = e.clientX, sy = e.clientY;
  iconDragged = false;
  let mv, up;
  if (ic) {
    if (!ic.classList.contains("sel")) { $$(".ic.sel").forEach(x => x.classList.remove("sel")); ic.classList.add("sel"); }
    const group = $$(".ic.sel").map(x => ({x, l: x.offsetLeft, t: x.offsetTop}));
    mv = ev => {
      const dx = ev.clientX - sx, dy = ev.clientY - sy;
      if (!iconDragged && Math.hypot(dx, dy) < 5) return; // a small wobble is still a click
      iconDragged = true;
      group.forEach(g => { g.x.style.left = clamp(g.l + dx, 0, r.width - 90) + "px"; g.x.style.top = clamp(g.t + dy, 0, r.height - 100) + "px"; });
    };
    up = () => { if (iconDragged) { group.forEach(g => IPOS[g.x.dataset.launch] = {x: g.x.offsetLeft, y: g.x.offsetTop}); store.set("os-icons", JSON.stringify(IPOS)); } };
  } else if (e.target === desk) {
    e.preventDefault(); // no text selection while drawing the box
    $$(".ic.sel").forEach(x => x.classList.remove("sel"));
    const box = desk.appendChild(Object.assign(document.createElement("div"), {className: "lasso"}));
    mv = ev => {
      const L = Math.min(sx, ev.clientX), T = Math.min(sy, ev.clientY), Wd = Math.abs(ev.clientX - sx), Ht = Math.abs(ev.clientY - sy);
      Object.assign(box.style, {left: L - r.left + "px", top: T - r.top + "px", width: Wd + "px", height: Ht + "px"});
      $$(".ic").forEach(x => { const b = x.getBoundingClientRect(); x.classList.toggle("sel", b.left < L + Wd && b.right > L && b.top < T + Ht && b.bottom > T); });
    };
    up = () => box.remove();
  } else return;
  const end = () => { up(); removeEventListener("pointermove", mv); removeEventListener("pointerup", end); removeEventListener("pointercancel", end); };
  addEventListener("pointermove", mv); addEventListener("pointerup", end); addEventListener("pointercancel", end);
});
$("#icons").addEventListener("click", e => { if (iconDragged) { e.stopPropagation(); iconDragged = false; } }, true); // a drag isn't a click

// Dock: icons grow near the pointer, and bounce when an app launches.
$("#dock").addEventListener("pointermove", e => {
  if (e.pointerType !== "mouse" || calm.matches || innerWidth < 768) return;
  $$("#dock button").forEach(b => { const r = b.getBoundingClientRect(), d = Math.abs(e.clientX - (r.left + r.width / 2)); b.style.setProperty("--m", (1 + .45 * Math.max(0, 1 - d / 150)).toFixed(3)); });
});
$("#dock").addEventListener("pointerleave", () => $$("#dock button").forEach(b => b.style.removeProperty("--m")));
function bounce(id) {
  const g = $(`#dock [data-launch="${id}"] .g`);
  if (!g || calm.matches || !g.animate) return;
  g.animate([{transform: "none"}, {transform: "translateY(-18px)", easing: "ease-in"}, {transform: "none", easing: "ease-out"}, {transform: "translateY(-7px)", easing: "ease-in"}, {transform: "none"}], {duration: 560, easing: "ease-out"});
}

// Window snapping by dragging to a screen edge (top edge = fill the screen).
let zoneEl = null;
const edge = ev => innerWidth < 768 ? "" : ev.clientX <= 6 ? "L" : ev.clientX >= innerWidth - 7 ? "R" : ev.clientY <= 34 ? "T" : "";
function showZone(z) {
  if (!z) { zoneEl?.remove(); zoneEl = null; return; }
  zoneEl ||= desk.appendChild(Object.assign(document.createElement("div"), {className: "snapzone"}));
  const r = desk.getBoundingClientRect(), half = r.width / 2;
  Object.assign(zoneEl.style, {left: (z === "R" ? half : 0) + 8 + "px", top: "8px", width: (z === "T" ? r.width : half) - 16 + "px", height: r.height - DOCK - 16 + "px"});
}

// Wallpapers
function setWall(id) {
  const w = WALLS.find(x => x[0] === id) || WALLS[0];
  root.dataset.wall = w[0]; store.set("os-wall", w[0]);
  desk.style.backgroundImage = w[2] ? `url("${w[2].replace(/["\\\s]/g, "")}")` : ""; // uploaded wallpapers come from /admin
}
function nextWall() { const i = WALLS.findIndex(w => w[0] === root.dataset.wall); setWall(WALLS[(i + 1) % WALLS.length][0]); paint("prefs"); if (!$("#cc").hidden) drawCC(); }

// Control Centre (menu bar): theme, colours, wallpaper and what's on repeat.
function cc(open) { const el = $("#cc"); if (el.hidden === !open) return; if (open) drawCC(); el.hidden = !open; $("#ccBtn").setAttribute("aria-expanded", open); }
function drawCC() {
  const m = store.get("os-theme") || "system", a = getComputedStyle(root).getPropertyValue("--accent").trim().toUpperCase(), top = MUSIC?.tracks?.[0];
  $("#cc").innerHTML = `<div class="ccb"><span class="cct">Appearance</span><div class="seg">${["light", "dark", "system"].map(t => `<button data-theme-set="${t}" aria-pressed="${m === t}">${cap(t)}</button>`).join("")}</div></div>
    <div class="ccb"><span class="cct">Colours</span><div class="seg">${[["nb", "Noir & Blanc"], ["classic", "Classic"]].map(([id, l]) => `<button data-scheme="${id}" aria-pressed="${root.dataset.scheme === id}">${esc(l)}</button>`).join("")}</div>
      ${root.dataset.scheme === "nb" ? "" : `<div class="swatches">${ACCENTS.map(([n, c]) => `<button style="background:${c}" data-accent="${c}" aria-label="${n}" aria-pressed="${a === c}"></button>`).join("")}</div>`}</div>
    <div class="ccb"><span class="cct">Wallpaper</span><div class="seg">${WALLS.map(([id, l]) => `<button data-wall="${esc(id)}" aria-pressed="${root.dataset.wall === id}">${esc(l)}</button>`).join("")}</div></div>
    ${top ? `<button class="ccb ccm" data-launch="music">${cover(top.album.image)}<span><span class="cct">On repeat</span><b>${esc(top.name)}</b><small>${esc(top.artist)}</small></span></button>` : ""}`;
}

// Notification: the newest thing on the site, once per visitor until something newer appears.
function notify() {
  const e = timeline()[0]; if (!e) return;
  const key = e.kind + ":" + e.title; if (store.get("os-seen") === key) return;
  store.set("os-seen", key);
  const go = e.note ? `data-note="${e.note.id}"` : e.photos?.length ? `data-album-open="${esc(e.title)}" data-idx="-1"` : e.proj ? `data-repo="${esc(e.proj.id)}"` : `data-launch="awards"`;
  const app = A[e.note ? "notes" : e.photos?.length ? "photos" : e.proj ? "hub" : "awards"] || A.timeline;
  const n = document.body.appendChild(Object.assign(document.createElement("div"), {className: "notif"}));
  n.setAttribute("role", "status");
  n.innerHTML = `<button class="nbody" ${go}>${tile(app)}<span><b>New ${e.kind === "Event" ? "event" : e.kind.toLowerCase()}</b><span>${esc(e.title)}</span>${e.when ? `<small>${esc(e.when.label)}</small>` : ""}</span></button><button class="nx" aria-label="Dismiss">×</button>`;
  const hide = () => { n.classList.add("out"); setTimeout(() => n.remove(), 200); };
  n.addEventListener("click", hide); setTimeout(hide, 8000);
}

/* ===== start ===== */
$("#themeQuick").innerHTML = root.dataset.os === "dark" ? I.sun : I.moon;
document.title = DATA.name + " — Portfolio";
widgets(); setInterval(tick, 15000);
setWall(root.dataset.wall); layoutIcons(); setTimeout(notify, 1200);
const start = location.hash.slice(1);
if (A[start]) openApp(start);
else if (innerWidth >= 768) openApp("about");
else chrome();
}
