{
const SINGLE = {
  you: [["name","Name",""],["handle","Handle / username",""],["role","Headline",""],["school","Current school",""],["location","Location",""],["bio","Bio","","area"],["resumeHeadline","Résumé headline: shown under your name on the résumé only (empty = use Headline)",""],["resumeBio","Résumé profile: formal 2–3 line summary, used only on the résumé (empty = use Bio)","","area"],["now","Currently working on (one per line, optional: Title — short note). Shown as a desktop widget.","","area"],["photo","Profile photo","","img"]],
  contact: [["email","Email",""],["github","GitHub URL",""],["linkedin","LinkedIn URL",""],["instagram","Instagram URL",""],["tally","Contact form (Tally link, e.g. https://tally.so/r/…)",""],["resume","Résumé (upload a PDF or paste a link)","","pdf"]],
  hub: [["hubReadme","README","","area"]]
};
const LISTS = {
  links: {name:"Link", fields:[["label","Label"],["url","URL"]]},
  education: {name:"School", fields:[["school","School"],["course","Course / programme"],["years","Years (e.g. 2025–2028)"],["cvCourse","Full course name for the résumé (empty = use Course)"]]},
  skills: {name:"Skill group", fields:[["group","Group name"],["items","Items, comma-separated"]]},
  projects: {name:"Project", show:true, pin:true, cv:true, fields:[["title","Title"],["context","Context (e.g. Hackathon, CCA, school)"],["year","Year"],["tags","Tags, comma-separated"],["status","Status (e.g. In progress)"],["summary","One-line summary"],["detail","README: what you did, how it works (same formatting as the Hub README)","area"],["role","Your role"],["stack","Tech / tools, comma-separated"],["link","Link"],["image","Screenshot","img"],["cvText","Résumé wording: one point per line, used only on the résumé (empty = use the summary)","area"]]},
  achievements: {name:"Achievement", cv:true, fields:[["date","Date"],["title","Title"],["note","Result / note"]]},
  experience: {name:"Activity", fields:[["title","Role (e.g. Workshop lead)"],["org","Organisation / event"],["date","Date (e.g. Jun 2026)"],["text","What you did: one point per line","area"]]},
  notes: {name:"Reflection", draft:true, fields:[["title","Title"],["event","Event label (same name as the photo album)"],["date","Date (YYYY-MM-DD)"],["body","Text","area"]]},
  wallpapers: {name:"Wallpaper", fields:[["image","Image (landscape, at least 1600px wide looks best)","img"],["name","Name shown in Settings"]]},
  photos: {name:"Photo", fields:[["image","Photo","img"],["event","Event / album"],["caption","Caption"],["date","Date"]]}
};
const SEED = {"name": "Emmanuel Yee", "handle": "Liquefy7822", "role": "Accelerating Change", "school": "Singapore Polytechnic", "location": "Singapore", "bio": "A student interested in electronics and digital citizenship. This is where I keep my work in electronics, coding and leadership: project overviews, case studies and notes on how things got made.", "email": "emmanuelyeesp@gmail.com", "github": "https://github.com/Liquefy7822", "linkedin": "https://www.linkedin.com/in/emmanuelyee", "instagram": "https://www.instagram.com/emmanuelyeet", "tally": "https://tally.so/r/8Nd2zx", "resume": "", "links": [], "education": [{"school": "Singapore Polytechnic", "course": "DEEE", "years": "2026-2029"}, {"school": "School of Science and Technology, Singapore", "course": "", "years": "2021-2025"}], "skills": [], "projects": [{"show": true, "pin": false, "title": "NUT-EEE", "context": "NTU Innovation Challenge 2026", "year": "2026", "tags": "Design", "status": "", "summary": "A satirical sales website for a fictional robot that pushes barrels of fuel across Saturn's moon Titan, designed in Figma.", "detail": "The joke: Earth's oil won't last forever, so NUT-EEE goes to Titan, where lakes of hydrocarbons sit on the surface (as NASA's Cassini mission found), and pushes barrels of it to a \"space gas station\" depot. Pushing beats lifting in low gravity, so the robot has one job: pushing.\n\n## Pages\n- **Home:** hero, vision and mission, the bot, why invest\n- **Product:** specs and three models: NUT-EEE LITE, NUT-EEE 1, NUT-EEE MAX\n- **Vision:** timeline and how it works\n- **Sponsors:** parody founding backers and galactic partners\n- **Contact** and **Buy:** form, model picker, checkout and confirmation screens\n\n## Design\n- Space Black `#0A0B0F` with Depot Orange `#FF6A2B` as the accent\n- Barlow Condensed for headings, Inter for body text\n- 1440px desktop frames with shared Nav, Footer and Button components, linked as a clickable prototype\n\nClaude helped draft some of the copy and set up parts of the layout; design choices and final edits are my own.\n\n*This is a parody: the company, products and backers are fictional.*\n\n[Source on GitHub](https://github.com/Liquefy7822/ntu-innovation-challenge-2026)", "role": "Designer", "stack": "Figma", "link": "https://www.figma.com/proto/I8KZ3Z3i14JFxoPjNn95MQ/IONIX-2?node-id=0-1", "image": "https://raw.githubusercontent.com/Liquefy7822/ntu-innovation-challenge-2026/main/screenshots/all-pages.png"}, {"show": true, "title": "Mobile Legends drafting helper", "context": "Side project", "year": "", "tags": "Software", "status": "", "summary": "A tool that helps players draft their team in Mobile Legends.", "detail": "", "role": "", "stack": "", "link": "https://mobile-legends-drafting.percyjackson.workers.dev/"}, {"show": true, "title": "Motivational-OS", "context": "Side project", "year": "", "tags": "Software", "status": "", "summary": "Counts the days left to the O-level exams and helps you stay motivated.", "detail": "", "role": "", "stack": "", "link": "https://motivational-olvl.percyjackson.workers.dev/"}, {"show": true, "title": "Data viewer", "context": "Side project", "year": "", "tags": "Software", "status": "", "summary": "A viewer for readings from a temperature and light sensor.", "detail": "", "role": "", "stack": "", "link": "https://sit-sst-st.netlify.app/"}, {"show": true, "title": "Microclimate of a school", "context": "Research, team of three", "year": "", "tags": "Research", "status": "", "summary": "An investigation of the microclimate at different locations within a school, using microcontrollers.", "detail": "", "role": "", "stack": "Microcontrollers", "link": "https://docs.google.com/document/d/e/2PACX-1vRRfZl9K7pVCKTUbmwZoKOzb8mTXKUChUCIboiVIZFSu8LLETlcKyvgoTEP4Elq-0yO8AmSwy3tq5fq/pub"}], "achievements": [{"date": "2023-11-15", "title": "Singapore Youth Science Fair 2023", "note": "Distinction Award"}, {"date": "2023-11-15", "title": "Youth Cyber Exploration Programme 2023", "note": "Ethical hacking and cybersecurity"}, {"date": "2023-10-20", "title": "OpportunityX Program 2023", "note": "Participant"}, {"date": "2023-08-20", "title": "Singapore Science and Engineering Fair 2023", "note": "Participant"}], "accent": "#E8690C"};
const ACCENTS = [["Amber","#E8690C"],["Blue","#007AFF"],["Green","#28A745"],["Pink","#E0245E"],["Graphite","#6E6E73"]];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const $ = s => document.querySelector(s);
let uid = 0, accent = "#E8690C";

const https = u => /^https:\/\//.test(u || "");
const field = (id, label, val, kind) => `<div class="f"><label for="${id}">${esc(label)}</label>${
  kind === "area" ? `<textarea id="${id}">${esc(val)}</textarea>`
  : kind === "img" || kind === "pdf" ? `<div class="upl">${kind === "img" ? `<img class="pv" alt="" ${https(val) ? `src="${esc(val)}"` : "hidden"}>` : ""}<input type="text" id="${id}" value="${esc(val)}" placeholder="https://… or upload"><label class="btn sm" style="display:inline-flex;align-items:center">Upload<input type="file" accept="${kind === "img" ? "image/png,image/jpeg,image/webp,image/gif" : "application/pdf"}" hidden></label></div>`
  : `<input type="text" id="${id}" value="${esc(val)}"${/-event$/.test(id) ? ' list="events" placeholder="e.g. NTU Innovation Challenge 2026"' : ""}>`}</div>`;

function fillSingles(d = {}) {
  for (const [g, fs] of Object.entries(SINGLE))
    $("#g-" + g).innerHTML = fs.map(([k, l, def, a]) => field("f-" + k, l, d[k] ?? SEED[k] ?? def, a)).join("");
}
function item(list, v = {}) {
  const L = LISTS[list], n = ++uid;
  const el = document.createElement("div");
  el.className = "item" + ((L.show && v.show === false) || (L.draft && v.draft) ? " off" : "");
  el.dataset.list = list;
  el.innerHTML = `<div class="ihead"><span><span class="grip" draggable="true" title="Drag to reorder" aria-hidden="true">⠿</span><b>${L.name}</b></span><span class="ctl">${L.show ? `<label class="chk"><input type="checkbox" data-k="show" ${v.show === false ? "" : "checked"}> Show</label>` : ""}${L.pin ? `<label class="chk"><input type="checkbox" data-k="pin" ${v.pin ? "checked" : ""}> Pin</label>` : ""}${L.cv ? `<label class="chk"><input type="checkbox" data-k="cv" ${v.cv ? "checked" : ""}> On résumé</label>` : ""}${L.draft ? `<label class="chk"><input type="checkbox" data-k="draft" ${v.draft ? "checked" : ""}> Draft</label>` : ""}<button class="btn sm" type="button" data-up>Move up</button><button class="btn sm" type="button" data-del>Remove</button></span></div>` +
    L.fields.map(([k, l, a]) => field(`i${n}-${k}`, l, v[k], a)).join("");
  el.querySelectorAll("input[type=text],textarea").forEach((x, i) => x.dataset.k = L.fields[i][0]);
  $("#l-" + list).append(el);
}
function fillLists(d) {
  for (const list in LISTS) { $("#l-" + list).innerHTML = ""; (d[list] ?? SEED[list] ?? []).forEach(v => item(list, v)); }
}
function swatches() {
  $("#sw").innerHTML = ACCENTS.map(([n, c]) => `<button type="button" style="background:${c}" data-c="${c}" aria-label="${n}" title="${n}" aria-pressed="${accent.toUpperCase() === c}"></button>`).join("") +
    `<input type="text" id="accent" value="${esc(accent)}" aria-label="Custom hex colour" maxlength="7">`;
  document.documentElement.style.setProperty("--accent", /^#[0-9a-f]{6}$/i.test(accent) ? accent : "#E8690C");
}
function collect() {
  const d = {};
  for (const fs of Object.values(SINGLE)) for (const [k] of fs) d[k] = $("#f-" + k).value.trim();
  for (const list in LISTS) d[list] = [...document.querySelectorAll(`.item[data-list=${list}]`)].map(el => {
    const o = {}; el.querySelectorAll("[data-k]").forEach(x => o[x.dataset.k] = x.type === "checkbox" ? x.checked : x.value.trim()); return o;
  }).filter(o => Object.values(o).some(v => typeof v === "string" && v));
  d.accent = accent;
  return d;
}

/* ---- loading & saving ---- */
let dirty = false, busy = false;
const status = (t, ok) => { $("#status").innerHTML = ok ? `<b>●</b> ${esc(t)}` : esc(t); };
function fill(d) { fillSingles(d); fillLists(d); renderQR(); accent = d.accent || accent; swatches(); refreshTodo(); }

/* ---- uploads (images are shrunk in the browser first) ---- */
async function shrink(file, max = 1600) {
  const img = await createImageBitmap(file), k = Math.min(1, max / Math.max(img.width, img.height));
  const c = document.createElement("canvas"); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
  c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
  return new Promise(res => c.toBlob(b => res(b || file), "image/jpeg", 0.86));
}
async function upload(file, max) {
  const blob = /^image\/(png|jpeg|webp)$/.test(file.type) ? await shrink(file, max) : file;
  const r = await fetch("/admin/upload", {method: "POST", headers: {"content-type": blob.type}, body: blob});
  const res = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(res.error || "Upload failed (" + r.status + ").");
  return res.url;
}

/* ---- to-do list: computed from what's still empty; disappears when everything is filled or skipped ---- */
const $$ = s => [...document.querySelectorAll(s)];
let skipped;
try { skipped = new Set(JSON.parse(localStorage.getItem("todo-skipped") || "[]")); } catch (e) { skipped = new Set(); }
function todos() {
  const t = [], val = (root, k) => (root.querySelector(`[data-k=${k}]`)?.value || "").trim(), one = id => ($("#" + id)?.value || "").trim();
  if (!one("f-hubReadme")) t.push(["hub-readme", "Write your My Hub README", "#f-hubReadme"]);
  if (!one("f-photo")) t.push(["photo", "Add a profile photo", "#f-photo"]);
  if (!one("f-resume")) t.push(["resume", "Add your résumé (upload a PDF or paste a link)", "#f-resume"]);
  if (!$$(".item[data-list=skills]").some(el => val(el, "items"))) t.push(["skills", "Add your skills", "[data-add=skills]"]);
  const projects = $$(".item[data-list=projects]").filter(el => el.querySelector("[data-k=show]").checked);
  if (projects.length && !projects.some(el => el.querySelector("[data-k=pin]").checked)) t.push(["pin", "Pin your best projects (tick Pin)", "#s-proj"]);
  for (const el of projects) {
    const title = val(el, "title") || "untitled project";
    for (const [k, what] of [["detail", "Write a README for"], ["year", "Add the year for"], ["image", "Add a screenshot for"]])
      if (!val(el, k)) t.push([k + ":" + title, `${what} “${title}”`, el.querySelector(`[data-k=${k}]`)]);
  }
  if (!$$(".item[data-list=notes]").length) t.push(["notes", "Write your first reflection", "[data-add=notes]"]);
  if (!$$(".item[data-list=photos]").length) t.push(["photos", "Add some photos", "[data-add=photos]"]);
  return t.filter(([id]) => !skipped.has(id));
}
let todoT;
function refreshTodo() {
  // event names typed so far become suggestions, so reflections and albums use matching labels
  $("#events").replaceChildren(...[...new Set($$("[data-k=event]").map(x => x.value.trim()).filter(Boolean))].map(v => Object.assign(document.createElement("option"), {value: v})));
  const t = todos(), box = $("#todo");
  box.hidden = !t.length;
  $("#todoN").textContent = t.length;
  $("#todoList").replaceChildren(...t.map(([id, text, target]) => {
    const li = document.createElement("li"), go = document.createElement("button"), x = document.createElement("button");
    go.type = x.type = "button"; go.className = "go"; go.textContent = text;
    go.onclick = () => { const el = typeof target === "string" ? $(target) : target; el?.scrollIntoView({block: "center"}); el?.focus?.({preventScroll: true}); };
    x.className = "x"; x.textContent = "×"; x.setAttribute("aria-label", "Skip: " + text);
    x.onclick = () => { skipped.add(id); try { localStorage.setItem("todo-skipped", JSON.stringify([...skipped])); } catch (e) {} refreshTodo(); };
    li.append(go, x); return li;
  }));
}
const todoSoon = () => { clearTimeout(todoT); todoT = setTimeout(refreshTodo, 250); };

const form = $("#form");
form.addEventListener("input", e => {
  if (e.target.id === "accent") { accent = e.target.value.trim(); if (/^#[0-9a-f]{6}$/i.test(accent)) document.documentElement.style.setProperty("--accent", accent); }
  if (e.target.dataset.k === "show") e.target.closest(".item").classList.toggle("off", !e.target.checked);
  if (e.target.dataset.k === "draft") e.target.closest(".item").classList.toggle("off", e.target.checked);
  if (e.target.closest(".upl") && e.target.type === "text") { const pv = e.target.closest(".upl").querySelector(".pv"); if (pv) { pv.hidden = !https(e.target.value); if (https(e.target.value)) pv.src = e.target.value; } }
  dirty = true; status("Unsaved changes"); todoSoon();
});
form.addEventListener("change", async e => {
  if (e.target.type === "checkbox") todoSoon();
  if (e.target.id === "bulkFiles") return bulkUpload(e.target);
  if (e.target.type !== "file" || !e.target.files[0]) return;
  const box = e.target.closest(".upl"), txt = box.querySelector("input[type=text]"), pv = box.querySelector(".pv");
  status("Uploading…");
  try {
    txt.value = await upload(e.target.files[0], box.closest("[data-list=wallpapers]") ? 2560 : 1600); // wallpapers fill big screens
    if (pv) { pv.src = txt.value; pv.hidden = false; }
    dirty = true; status("Uploaded. Press Save & publish to put it live."); refreshTodo();
  } catch (err) { status(err.message); }
  e.target.value = "";
});
form.addEventListener("submit", e => e.preventDefault());
form.addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  if (b.dataset.add) { item(b.dataset.add); $("#l-" + b.dataset.add).lastElementChild.querySelector("input[type=text]").focus(); }
  else if (b.hasAttribute("data-del")) b.closest(".item").remove();
  else if (b.hasAttribute("data-up")) { const it = b.closest(".item"); if (it.previousElementSibling) it.parentNode.insertBefore(it, it.previousElementSibling); }
  else if (b.dataset.c) { accent = b.dataset.c; swatches(); }
  else return;
  dirty = true; status("Unsaved changes"); todoSoon();
});

/* ---- drag items by ⠿ to reorder; drop image files on a field or the Photos list to upload ---- */
let dragged = null;
const dropTarget = t => t.closest?.(".upl") || t.closest?.("#l-photos");
form.addEventListener("dragstart", e => {
  if (!e.target.classList?.contains("grip")) return;
  dragged = e.target.closest(".item"); dragged.classList.add("dragging");
  e.dataTransfer.effectAllowed = "move"; e.dataTransfer.setData("text/plain", ""); e.dataTransfer.setDragImage(dragged, 20, 20);
});
form.addEventListener("dragend", () => {
  if (!dragged) return;
  dragged.classList.remove("dragging"); dragged = null;
  dirty = true; status("Unsaved changes"); todoSoon();
});
form.addEventListener("dragover", e => {
  if (dragged) {
    const over = e.target.closest(".item");
    e.preventDefault();
    if (!over || over === dragged || over.dataset.list !== dragged.dataset.list) return;
    const below = dragged.compareDocumentPosition(over) & Node.DOCUMENT_POSITION_FOLLOWING; // swap as soon as you enter a neighbour
    over.parentNode.insertBefore(dragged, below ? over.nextSibling : over);
  } else if ([...e.dataTransfer.types].includes("Files")) {
    const t = dropTarget(e.target); $$(".over").forEach(x => x !== t && x.classList.remove("over"));
    if (t) { e.preventDefault(); t.classList.add("over"); }
  }
});
form.addEventListener("dragleave", e => { if (!e.relatedTarget || !form.contains(e.relatedTarget)) $$(".over").forEach(x => x.classList.remove("over")); });
form.addEventListener("drop", e => {
  if (dragged) { e.preventDefault(); return; }
  const t = dropTarget(e.target); $$(".over").forEach(x => x.classList.remove("over"));
  if (!t || !e.dataTransfer.files.length) return;
  e.preventDefault();
  const input = t.matches(".upl") ? t.querySelector("input[type=file]") : $("#bulkFiles");
  input.files = e.dataTransfer.files; input.dispatchEvent(new Event("change", {bubbles: true}));
});

/* ---- several photos at once, all filed under one event ---- */
async function bulkUpload(input) {
  const files = [...input.files], event = $("#bulkEvent").value.trim();
  for (const [i, f] of files.entries()) {
    status(`Uploading ${i + 1} of ${files.length}…`);
    try { item("photos", {image: await upload(f), event}); dirty = true; }
    catch (err) { status(err.message + ` (${i} of ${files.length} uploaded)`); input.value = ""; refreshTodo(); return; }
  }
  input.value = ""; refreshTodo();
  status(`Added ${files.length} photo${files.length === 1 ? "" : "s"}${event ? " to " + event : ""}. Press Save & publish to put them live.`);
}

/* ---- Visitors: Vercel Web Analytics numbers via /admin/stats ---- */
async function loadStats() {
  const box = $("#stats"), fmt = n => Number(n).toLocaleString();
  box.innerHTML = `<div class="f"><span class="hint">Loading…</span></div>`;
  try {
    const r = await fetch("/admin/stats", {cache: "no-store"}), s = await r.json();
    if (s.error === "setup") throw new Error("Not set up yet: in Vercel, turn on Web Analytics for this project, create an access token (Account Settings → Tokens) and add it as an environment variable named VERCEL_TOKEN, then redeploy.");
    if (!r.ok) throw new Error(s.error || "Couldn't load stats (" + r.status + ").");
    const max = Math.max(1, ...s.days.map(d => d.pageviews)), list = rows => rows.length ? rows.map(x => `<p><span>${esc(x.name)}</span><b>${fmt(x.pageviews)}</b></p>`).join("") : `<p><span class="hint">None yet</span></p>`;
    box.innerHTML = `<div class="nums"><div><b>${fmt(s.d7.visitors)}</b><span>visitors, 7 days</span></div><div><b>${fmt(s.d7.pageviews)}</b><span>page views, 7 days</span></div><div><b>${fmt(s.d30.visitors)}</b><span>visitors, 30 days</span></div><div><b>${fmt(s.d30.pageviews)}</b><span>page views, 30 days</span></div></div>
      <div class="bars" aria-label="Page views per day, last 30 days">${s.days.map(d => `<i style="height:${Math.max(2, d.pageviews / max * 100)}%" title="${esc(d.date)}: ${fmt(d.pageviews)} views"></i>`).join("")}</div>
      <div class="tops"><div><h3>Top referrers</h3>${list(s.referrers)}</div><div><h3>Top countries</h3>${list(s.countries)}</div></div>
      <div class="f"><button class="btn sm" type="button" id="loadStats2">Refresh</button></div>`;
    $("#loadStats2").onclick = loadStats;
  } catch (e) { box.innerHTML = `<div class="f"><span class="hint">${esc(e.message)}</span></div><div class="f"><button class="btn sm" type="button" id="loadStats2">Try again</button></div>`; $("#loadStats2").onclick = loadStats; }
}
$("#loadStats").onclick = loadStats;

/* ---- Share: a QR code for the site, drawn locally by admin/qrcode.js (no outside service) ---- */
const SITE = location.protocol === "https:" ? location.origin : "https://emmanuel-yee.vercel.app";
function qrSvg(text) {
  const q = qrcode(0, "M"); q.addData(text); q.make();
  const n = q.getModuleCount(), m = 4, s = n + 2 * m; let d = "";
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (q.isDark(r, c)) d += `M${c + m} ${r + m}h1v1h-1z`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${s} ${s}" shape-rendering="crispEdges"><rect width="${s}" height="${s}" fill="#fff"/><path d="${d}" fill="#000"/></svg>`;
}
const saveAs = (blob, name) => { const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); };
function renderQR() {
  $("#qr").innerHTML = qrSvg(SITE);
  $("#qrUrl").textContent = SITE.replace(/^https:\/\//, "");
  $("#qrName").textContent = ($("#f-name")?.value || "").trim();
}
$("#qrSvg").onclick = () => saveAs(new Blob([qrSvg(SITE)], {type: "image/svg+xml"}), "emmanuel-yee-qr.svg");
$("#qrPng").onclick = () => {
  const img = new Image();
  img.onload = () => {
    const c = document.createElement("canvas"); c.width = c.height = 1024;
    const x = c.getContext("2d"); x.imageSmoothingEnabled = false; x.drawImage(img, 0, 0, 1024, 1024);
    c.toBlob(b => saveAs(b, "emmanuel-yee-qr.png"), "image/png");
  };
  img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(qrSvg(SITE));
};
$("#qrPrint").onclick = () => print();
form.addEventListener("input", e => { if (e.target.id === "f-name") renderQR(); });

/* ---- version history ---- */
$("#loadHist").onclick = async () => {
  const box = $("#hist");
  try {
    const r = await fetch("/admin/history", {cache: "no-store"}), list = await r.json();
    if (!r.ok) throw new Error(list.error || "Couldn't load history.");
    box.innerHTML = list.length ? "" : `<div class="f"><span class="hint">No earlier versions yet. They appear after your next save.</span></div>`;
    for (const v of list) {
      const row = document.createElement("div"), when = document.createElement("span"), b = document.createElement("button");
      row.className = "hrow"; when.textContent = new Date(v.at).toLocaleString(); b.className = "btn sm"; b.type = "button"; b.textContent = "Restore";
      b.onclick = async () => {
        if (dirty && !confirm("Replace your unsaved changes with this version?")) return;
        const rr = await fetch("/admin/history?id=" + encodeURIComponent(v.id), {cache: "no-store"});
        if (!rr.ok) return status("Couldn't load that version.");
        fill(await rr.json()); dirty = true; status("Restored the version from " + when.textContent + ". Press Save & publish to make it live."); scrollTo({top: 0});
      };
      row.append(when, b); box.append(row);
    }
  } catch (e) { status(e.message); }
};
addEventListener("beforeunload", e => { if (dirty) e.preventDefault(); });

// Preview: hand the unsaved content to the site through this browser's storage; an open preview tab reloads itself.
$("#preview").onclick = () => {
  try { localStorage.setItem("portfolio-preview", JSON.stringify(collect())); } catch (e) { return status("Couldn't start the preview: too much content for this browser's storage."); }
  open("/?preview=1", "portfolio-preview");
};
$("#save").onclick = async () => {
  if (busy) return;
  const d = collect();
  if (!d.name) { status("Name can't be empty."); $("#f-name").focus(); return; }
  busy = true; status("Saving…");
  try {
    const r = await fetch("/admin/save", {method: "POST", headers: {"content-type": "application/json"}, body: JSON.stringify(d)});
    const res = await r.json().catch(() => ({}));
    if (r.ok) {
      dirty = false;
      status("Published " + new Date().toLocaleTimeString([], {hour: "2-digit", minute: "2-digit"}) + ". Refresh the live site to see it.", true);
    } else status((res.error || "Save failed (" + r.status + ")") + (r.status === 401 ? " Your sign-in has ended: copy anything you need, then reload the page to sign in again." : " Your edits are still here."));
  } catch (e) { status("Network error, nothing saved. Your edits are still here."); }
  busy = false;
};

/* ---- start ---- */
if (new URLSearchParams(location.search).get("spotify") === "connected") $("#spStatus").textContent = "Connected. The Music app appears on the site within a minute.";
fill(SEED);
(async () => {
  try {
    const r = await fetch("/api/data", {cache: "no-store"});
    if (r.ok) { const d = await r.json(); if (d && typeof d.name === "string") { fill(d); status("Loaded the live content.", true); return; } }
    status(r.status === 404 ? "Nothing published yet. These are your starting answers." : "Couldn't load the live content (" + r.status + "). Showing your starting answers.");
  } catch (e) { status("Couldn't reach the site. Showing your starting answers."); }
})();
}
