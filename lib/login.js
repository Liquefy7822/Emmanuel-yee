// Full-screen sign-in page for /admin/login, styled like a desktop login screen.
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
export const loginPage = (error = "") => `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Sign in · Portfolio editor</title>
<style>
*{box-sizing:border-box;margin:0}
html,body{height:100%}
body{display:grid;place-items:center;font:15px/1.4 -apple-system,BlinkMacSystemFont,"Inter","Segoe UI",sans-serif;color:#EEF5EA;background:radial-gradient(1200px 700px at 20% 110%,rgba(126,217,87,.28),transparent 60%),radial-gradient(900px 600px at 95% -10%,rgba(79,195,247,.16),transparent 60%),#0A0C0A;overflow:hidden}
main{display:flex;flex-direction:column;align-items:center;gap:14px;width:min(320px,88vw);text-align:center}
.av{width:96px;height:96px;border-radius:50%;display:grid;place-items:center;font-size:34px;font-weight:700;color:#0A0C0A;background:linear-gradient(160deg,#A8EE88,#4FAE3C);box-shadow:0 12px 32px rgba(0,0,0,.45)}
h1{font-size:22px;font-weight:600;margin-top:4px}
p{color:#A9B5A4;font-size:13px}
form{display:flex;width:100%;margin-top:10px;border-radius:999px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.18);backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px)}
form:focus-within{border-color:#7ED957;box-shadow:0 0 0 3px rgba(126,217,87,.25)}
input{flex:1;min-width:0;padding:11px 16px;border:0;background:none;color:inherit;font:inherit;outline:none}
input::placeholder{color:#8C9888}
button{width:34px;height:34px;margin:3px;border:0;border-radius:50%;background:#7ED957;color:#0A0C0A;cursor:pointer;display:grid;place-items:center}
button:hover{filter:brightness(1.08)}
.err{color:#FF8A80;min-height:18px}
a{color:#A9B5A4;font-size:13px;margin-top:18px;text-decoration:none}a:hover{color:#EEF5EA}
.clock{position:fixed;top:calc(9vh + 26px);line-height:1;left:0;right:0;text-align:center;font-weight:600;font-size:clamp(56px,9vw,96px);letter-spacing:-.02em;color:rgba(238,245,234,.92)}
.date{position:fixed;top:9vh;left:0;right:0;text-align:center;font-size:17px;color:#C9D4C4}
${error ? "form{animation:shake .35s}@keyframes shake{25%{transform:translateX(-8px)}50%{transform:translateX(8px)}75%{transform:translateX(-4px)}}" : ""}
@media (max-height:560px){.clock,.date{display:none}}
</style></head><body>
<div class="date" id="d"></div><div class="clock" id="c"></div>
<main>
<div class="av" aria-hidden="true">EY</div>
<h1>Portfolio editor</h1>
<p>Enter your password to edit the site.</p>
<form method="post" action="/admin/login">
<input type="password" name="password" placeholder="Password" aria-label="Password" autocomplete="current-password" required autofocus>
<button type="submit" aria-label="Sign in"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button>
</form>
<div class="err" role="alert">${esc(error)}</div>
<a href="/">← Back to the site</a>
</main>
<script>const t=()=>{const n=new Date();c.textContent=n.toLocaleTimeString([], {hour:"2-digit",minute:"2-digit"});d.textContent=n.toLocaleDateString([], {weekday:"long",day:"numeric",month:"long"})};t();setInterval(t,1e4)</script>
</body></html>`;
