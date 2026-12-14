<div align="center">

# 🖥️ Emmanuel Yee — Portfolio OS

### A portfolio that opens like a desktop: draggable windows, a dock, and an app for every part of my work.

Built with **HTML** · **CSS** · **vanilla JavaScript** · **Vercel Functions** · **Vercel Blob** · **Spotify Web API**

[![Live site](https://img.shields.io/badge/🌐_Live_site-emmanuel--yee.vercel.app-7ED957?style=for-the-badge)](https://emmanuel-yee.vercel.app)
[![Deployed on Vercel](https://img.shields.io/badge/Deployed_on-Vercel-black?style=for-the-badge&logo=vercel)](https://vercel.com)
[![No framework](https://img.shields.io/badge/Framework-none-3E8ED0?style=for-the-badge)](#-tech-stack)
[![GitHub](https://img.shields.io/badge/GitHub-Liquefy7822-181717?style=for-the-badge&logo=github)](https://github.com/Liquefy7822)

<br />

<img src="docs/desktop-dark.jpg" alt="The portfolio in dark mode: About Me and My Hub windows snapped side by side" width="100%" />

<br /><br />

> *"Instead of scrolling past my work, you open it."*

</div>

---

## 🌟 Overview

This is my personal portfolio, built to feel like a small operating system rather than a landing page. A menu bar, a dock and desktop icons open each part of the site as its own window. Windows can be dragged, resized, snapped side by side and minimised, and the site remembers where you left them.

Everything you see is edited from a private, password-protected editor at `/admin`. Pressing **Save & publish** puts changes live instantly, with no code changes or redeploys.

⭐ **No framework** | ⭐ **Live editing** | ⭐ **Light & dark mode** | ⭐ **Works on mobile** | ⭐ **SEO & AI-ready**

---

## 👤 About Me

- **Name:** Emmanuel Yee ([@Liquefy7822](https://github.com/Liquefy7822))
- **Studying:** Diploma in Electrical & Electronic Engineering, Singapore Polytechnic
- **Interests:** electronics, coding, digital citizenship and leadership
- **Portfolio:** [emmanuel-yee.vercel.app](https://emmanuel-yee.vercel.app)
- **LinkedIn:** [in/emmanuelyee](https://www.linkedin.com/in/emmanuelyee)
- **Instagram:** [@emmanuelyeet](https://www.instagram.com/emmanuelyeet)

---

## 🧩 Apps

| App | What's inside |
| :--- | :--- |
| 👤 **About Me** | Bio, featured projects and latest recognition |
| 🗂️ **My Hub** | Projects laid out like a GitHub profile: README, pinned projects, search, tag filters, project pages with screenshots, plus my public GitHub repos pulled in live |
| 🏅 **Achievements** | Competitions, fairs and programmes, grouped by year |
| 🎓 **Skills & Education** | Skill groups and schools |
| 🕒 **Timeline** | Everything in date order: events (reflection + photos together), projects and achievements, grouped by year |
| 📓 **Notebook** | Reflections on events, each with an event label. Photos from that event show underneath |
| 🖼️ **Photos** | One album per event, with a full-size viewer you can flick through with the arrow keys |
| 🎵 **Music** | My top artists, songs and albums on Spotify, refreshed hourly |
| 📄 **Résumé** | My résumé, embedded |
| 🌐 **Contact** | A browser window with each contact link as a bookmark, plus a **Write to me** page with a contact form (Tally) that emails me |
| ⌨️ **Terminal** | Try `help`, `projects`, `awards`, `contact` or `open hub` |
| ⚙️ **System Settings** | Theme, colour scheme, accent and wallpaper |

Apps with no content yet stay hidden until something is added. On the desktop there's also a **Currently working on** widget showing what I'm building right now.

---

## ✨ Features

*   **🪟 Real window manager:** drag, resize, minimise, maximise, and snap to either half. Several windows can be open at once, and positions are remembered per visitor.
*   **🍎 Feels like macOS:** File / View / Window / Help menus in the menu bar, right-click menus, desktop icons you can drag and select, a dock that magnifies and bounces, windows that fly out of the dock, drag-to-edge snapping, and a Control Centre for theme, colours and wallpaper.
*   **🔔 Notifications:** visitors get a small popup for the newest thing on the site, once each.
*   **🔎 Spotlight search:** <kbd>Ctrl</kbd>/<kbd>⌘</kbd> + <kbd>K</kbd> finds any app, project, note or link.
*   **🐞 Noir & Blanc theme:** black and lime green in dark mode, white and ice blue in light mode, inspired by *Miraculous*. There's also a Classic scheme with five accent colours, and wallpapers including a Paris skyline (night or morning to match the theme), Aurora, and my own uploads.
*   **✏️ Private editor (`/admin`):** preview unsaved changes on the real site, keep drafts hidden, drag to reorder and drop photos in, see visitor stats, and download a QR code for the site. Also: edit every field, upload images and PDFs, batch-upload event photos, follow a to-do list of what's missing, and restore any of the last 15 published versions.
*   **🔐 Locked-down admin:** HTTP Basic Auth with constant-time password checks, a slow-down after wrong guesses, and a lockout after 20 failures.
*   **🎵 Spotify integration:** the refresh token is stored AES-GCM encrypted. The client secret only lives in Vercel's encrypted environment variables.
*   **📱 Mobile mode:** under 768px the desktop becomes a home screen, and apps open full screen.
*   **♿ Accessible:** works with the keyboard, has visible focus rings, and respects *reduced motion*. No transition runs longer than 160ms.

<div align="center">
<img src="docs/desktop-light.jpg" alt="The portfolio in light mode" width="68%" />
&nbsp;
<img src="docs/mobile.jpg" alt="The portfolio on a phone" width="22%" />
</div>

---

## ⚡ Tech Stack

| Area | Used |
| :--- | :--- |
| **Front end** | Hand-written HTML, CSS (container queries, `color-mix`) and vanilla JavaScript modules. No framework, no build step |
| **Back end** | Vercel Functions (Node.js) and Vercel Routing Middleware |
| **Storage** | Vercel Blob for content, uploads and version history |
| **Integrations** | GitHub REST API (public repos), Spotify Web API (top artists and tracks) |
| **Hosting** | Vercel, auto-deployed from `main` |
| **Fonts** | Inter, JetBrains Mono |

---

## 🗂️ Project Structure

```
index.html          desktop shell and SEO metadata
style.css           all styles, including the Noir & Blanc theme
app.js              window manager, apps, menus, Spotlight and terminal
admin/              private editor (index.html + admin.js, qrcode.js for the QR card)
wallpapers/         built-in Paris wallpapers (SVG)
api/data.js         GET public content · POST save (password)
api/upload.js       image / PDF uploads (password)
api/history.js      earlier published versions (password)
api/spotify.js      top artists, songs and albums · one-time Spotify login
api/llms.js         /llms.txt profile for AI assistants
api/stats.js        visitor stats from Vercel Web Analytics (password)
lib/auth.js         password check, slow-down and lockout
middleware.js       puts everything under /admin behind the password
vercel.json         routes for /admin/*, /llms.txt
robots.txt          crawler rules
sitemap.xml         pages for search engines
```

---

## 🤖 SEO & AI Discoverability

The site is set up to be found and read correctly by search engines, social apps and AI assistants:

*   **`robots.txt`:** lets every crawler in (search engines and AI crawlers such as GPTBot, ClaudeBot and PerplexityBot), keeps `/admin` out, and points to the sitemap.
*   **`sitemap.xml`:** lists the pages search engines should index.
*   **`/llms.txt`:** a plain-text profile for AI assistants, following the [llmstxt.org](https://llmstxt.org) format. It's generated from the live content, so it always matches what's on the site.
*   **JSON-LD:** a `Person` schema with my school and social profiles.
*   **Open Graph & Twitter cards:** a 1200×630 preview image, title and description for link previews.
*   **Canonical URL and `noindex` on the editor:** only the real site gets indexed.

---

## ✏️ Editing Content

1. Go to **`/admin`** and sign in.
2. Edit anything, upload photos, or work through the **To do** list at the top. Drag ⠿ to reorder, and tick **Draft** to keep something hidden until it's ready.
3. Press **Preview** to see your changes on the real site (only you can see it).
4. Press **Save & publish**. The site updates straight away, and the last 15 versions are kept in case you want to undo.

Content is stored in Vercel Blob, separate from the code, so code updates never overwrite it.

---

## 🚀 Running Your Own Copy

1. Fork this repo and import it into Vercel.
2. Create a **Blob store** and connect it to the project. This sets `BLOB_READ_WRITE_TOKEN`.
3. Add environment variables:

| Variable | Needed for |
| :--- | :--- |
| `ADMIN_PASSWORD` | Signing in to `/admin`. Use a long password |
| `SPOTIFY_CLIENT_ID` | Music app (optional) |
| `SPOTIFY_CLIENT_SECRET` | Music app (optional) |
| `VERCEL_TOKEN` | Visitor stats in `/admin` (optional; also turn on Web Analytics in the project) |

4. For the Music app, add `https://<your-domain>/admin/spotify/callback` as a Redirect URI in your Spotify developer app, then click **Connect Spotify** in `/admin`.
5. Open `/admin`, fill in your details and press **Save & publish**.

---

## 🗺️ Roadmap

- [x] Desktop shell with multi-window manager and snapping
- [x] Password-protected live editor with version history
- [x] My Hub (GitHub-style projects) and live GitHub repos
- [x] Notebook with event labels and per-event photo albums
- [x] Spotify Music app
- [x] SEO: sitemap, robots, `llms.txt`, Open Graph
- [x] Contact form (Tally, emails new messages)
- [x] Timeline app, "Currently working on" widget, notifications
- [x] Preview, drafts, drag & drop, visitor stats and QR code in the editor
- [x] macOS-style menus, right-click, draggable icons, dock magnification, Control Centre
- [ ] Custom domain

---

## 💬 FAQ

<details>
<summary><b>Why no framework?</b></summary>
<br />
The site is small enough that plain HTML, CSS and JavaScript keep it fast and simple. There is no build step, so every file you see is what the browser runs.
</details>

<details>
<summary><b>Does editing in /admin change this repo?</b></summary>
<br />
No. Content lives in Vercel Blob and goes live instantly. This repo holds the code: how the site looks and works.
</details>

<details>
<summary><b>Is my Spotify data or admin password in the code?</b></summary>
<br />
No. Secrets live only in Vercel's environment variables, and the Spotify login is stored encrypted.
</details>

---

<div align="center">

**Designed and built by [Emmanuel Yee (@Liquefy7822)](https://github.com/Liquefy7822)** · Singapore Polytechnic

🌐 **[Live site](https://emmanuel-yee.vercel.app)** · 💼 **[LinkedIn](https://www.linkedin.com/in/emmanuelyee)** · 📸 **[Instagram](https://www.instagram.com/emmanuelyeet)**

</div>
