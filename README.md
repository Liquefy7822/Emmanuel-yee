# Emmanuel Yee — Portfolio OS

My portfolio, built as a small desktop operating system in the browser.

**Live:** [emmanuel-yee.vercel.app](https://emmanuel-yee.vercel.app)

Instead of a scrolling landing page, the site opens as a desktop with a menu bar, a dock and draggable windows. Each part of the portfolio is an app.

## Apps

| App | What it shows |
| --- | --- |
| **About Me** | Bio, featured projects and latest recognition |
| **My Hub** | Projects laid out like a GitHub profile: README, pinned projects, search, tag filters, and my public GitHub repos pulled in live |
| **Achievements** | Competitions, fairs and programmes, grouped by year |
| **Skills & Education** | Skill groups and schools |
| **Notes** | Short write-ups, newest first |
| **Photos** | A gallery with a full-size viewer |
| **Résumé** | My résumé, embedded |
| **Contact** | A browser window, with each contact link as a bookmark |
| **Terminal** | Try `help`, `projects`, `contact` or `open hub` |
| **System Settings** | Theme, colour scheme, accent and wallpaper |

Apps without any content yet stay hidden until something is added.

## Features

- **Windows:** drag, resize, minimise, maximise, and snap to either half of the screen. Several can be open at once, and the site remembers where you left each one.
- **Search:** press <kbd>Ctrl</kbd>/<kbd>⌘</kbd> + <kbd>K</kbd> to find any app, project, note or link.
- **Noir & Blanc theme:** black and lime green in dark mode, white and ice blue in light mode. There is also a Classic scheme with a choice of accent colours.
- **Mobile:** under 768px the desktop turns into a home screen, and each app opens full screen.
- **Accessibility:** works with the keyboard, has visible focus rings, and respects *reduced motion*. Transitions last 160ms or less.

## Editing content

All content is edited from a private editor at `/admin`, which asks for a password.

- Every field from bio to projects, notes and photos can be edited. **Save & publish** puts the changes live straight away.
- Images and PDFs can be uploaded directly. Images are resized before they upload.
- A **to-do list** shows what's still missing and disappears once everything is filled in.
- **Version history** keeps the last 15 published versions, and any of them can be restored.

## How it works

No framework and no build step: plain HTML, CSS and JavaScript on Vercel.

```
index.html        desktop shell
style.css         all styles, including the Noir & Blanc theme
app.js            window manager, apps, search and terminal
admin/            the private editor (index.html + admin.js)
api/data.js       GET: public content · POST: save (needs the password)
api/upload.js     image / PDF uploads (needs the password)
api/history.js    earlier published versions (needs the password)
lib/auth.js       password check, plus a slow-down and lockout after wrong guesses
middleware.js     puts everything under /admin behind the password prompt
vercel.json       routes /admin/save, /admin/upload and /admin/history to the API
```

Content is stored as one JSON file in **Vercel Blob**. If nothing has been saved yet, the site shows the starter content built into `app.js`.

## Running your own copy

1. Deploy the folder to Vercel.
2. Create a Blob store and connect it to the project. This sets `BLOB_READ_WRITE_TOKEN`.
3. Add an `ADMIN_PASSWORD` environment variable. Use a long password.
4. Open `/admin`, sign in, fill in your details and press **Save & publish**.

## Credits

Designed and built by Emmanuel Yee ([@Liquefy7822](https://github.com/Liquefy7822)), Singapore Polytechnic.
