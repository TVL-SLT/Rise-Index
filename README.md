# Rise Index — Nigerian & African Self-Development Search Engine

![Rise Index screenshot](docs/screenshot.png)

A searchable library of **books, audios, podcasts, videos, posts, toolkits and growth
communities** for personal development — Nigerian and African creators first
(Sam Adeyemi, LEAP Africa, Tony Elumelu Foundation, Fela Durotoye, Ayodeji Awosika,
Techpoint Africa, Money Africa, public Telegram founder communities and more),
plus free public-domain classics.

It works two ways at once:

| Mode | What you get |
|---|---|
| **Standalone HTML** (`index.html`) | One self-contained file. Search, filters, shelves, bookmarks, notes, uploads and downloads all work offline in your browser (localStorage + IndexedDB). No server, no build step, no dependencies. |
| **Optional backend** (`api/` on Vercel) | Live Discovery: search the Internet Archive, Open Library and Project Gutenberg from inside the app; import any public RSS/podcast feed and any **public** Telegram channel; proxy free files so they download with the right filename. |

## Deploy on GitHub (2 minutes)

### Option A — GitHub Pages (simplest, frontend only)

1. Create a new repository on GitHub, e.g. `rise-index`.
2. Upload **all files in this folder** (including the built `index.html`, `api/`, `src/`, `data/`).
3. In the repo: **Settings → Pages → Build and deployment → Deploy from a branch**.
4. Choose branch `main`, folder `/(root)`, and save.
5. Your site is live at `https://<your-username>.github.io/rise-index/`.

The full offline library works there immediately. Live Discovery shows `OPT`
(badge) until you connect a backend (Option B/C).

### Option B — Vercel (frontend + live backend)

1. Push this folder to a GitHub repo (as above).
2. Go to [vercel.com](https://vercel.com) → **Add New → Project** → import the repo.
3. Deploy with the defaults — no settings needed. `index.html` is served
   statically and every file in `api/` becomes a serverless function
   (`/api/health`, `/api/search`, `/api/import`, `/api/proxy`).
4. Optional: add an environment variable `YOUTUBE_API_KEY` (YouTube Data API v3)
   to also enable YouTube results in Live Discovery.

### Option C — GitHub Pages frontend + Vercel backend

Deploy the backend as in Option B, then on your GitHub Pages site open
**Settings (⚙ gear, top-right)**, paste your Vercel URL
(e.g. `https://rise-index.vercel.app`) and click **Save & test connection**.
The Live Discovery badge switches to `ON`.

### Option D — Just the file

Open `index.html` directly in any browser, or send it to yourself/phone.
Everything except live internet downloads works with no hosting at all.

## Run it locally

```bash
python3 build.py      # rebuilds index.html from src/ + data/ (only needed after editing src/ or data/)
npm start             # serves the site + backend at http://localhost:3000
```

Node ≥ 18. No `npm install` needed — there are zero dependencies.

## Using Rise Index

- **Explore** — search 62 curated resources. Filters (format, access, region, topics),
  sort, and search syntax: `topic:Leadership`, `type:podcast`, `source:telegram`,
  `access:download`, `author:"Sam Adeyemi"`, `free`. Press `/` to focus search.
- **Collections** — one-click shelves (Nigerian Leadership Library, Free Direct
  Downloads, Telegram Growth Communities, Audio & Podcasts, …).
- **My Library** — your saved items, resources you added, files you uploaded
  (stored offline on your device), personal notes and download history.
  Export a JSON backup or an `.md` reading list any time.
- **Add / Import** — add a single link, bulk-import JSON/CSV/URL lists, import an
  RSS or podcast feed (episode MP3s become downloadable), fetch a **public**
  Telegram channel's recent posts, or upload your own PDF/EPUB/MP3/MP4 files.
- **Live Discovery** — one-click searches of Google, YouTube, Internet Archive,
  Telegram, Open Library and Project Gutenberg, plus in-app catalogue search
  when the backend is connected. Add anything you find to your library.

### Downloads, honestly

- **Direct download** buttons save the real file for public-domain books
  (Project Gutenberg), publisher-free PDFs (LEAP Africa, Tony Elumelu
  Foundation) and files *you* uploaded. Three complete classics
  (*As a Man Thinketh*, *Franklin's Way to Wealth*, *The Enchiridion*) are
  embedded in the page, so they download even fully offline.
- **Free to access** items open the official free source (YouTube, Spotify,
  podcast feeds, article pages).
- **Official source** items link to the author's/publisher's official store or
  library page — copyrighted Nigerian books (e.g. Sam Adeyemi's) are never
  pirated or ripped here.
- **Join** items open the community (TEFConnect, CcHUB, LEAP, …).

Rise Index never bypasses paywalls, DRM or private groups. Telegram import
reads only `t.me/s/<channel>` **public** previews; private channels are
inaccessible by design.

## Customising

1. Edit `data/resources.json` — each entry: `id, title, author, type`
   (`book|audio|video|post|podcast|community|course|toolkit`), `source`,
   `sourceUrl`, optional `downloadUrl` + `fileType`, `region`
   (`Nigeria|Pan-African|Global`), `topics`, `year`, `access`
   (`direct-download|free-stream|official-purchase|join`), `description`,
   `language`, `featured`.
2. Run `python3 build.py` to regenerate `index.html`.
3. Commit and push both files. (Personal additions made in the browser live in
   that browser only — use **Export backup** to move them.)

## Project structure

```
index.html          Built standalone app (committed — this is what hosts serve)
build.py            Rebuilds index.html from src/ + data/
src/template.html   Page shell    src/app.js   All app logic (no framework)
src/styles.css      Theme/styles  data/resources.json       62 curated entries
data/offline-texts.json  3 embedded public-domain books (Project Gutenberg)
api/health.js       Backend status     api/search.js   Live catalogue search
api/import.js       RSS + public Telegram import    api/proxy.js  File download proxy
server.js           Local dev server (site + API)   vercel.json   Vercel config
```

## Troubleshooting

- **Live Discovery says “not connected”** — you are in offline mode. Deploy
  `api/` to Vercel (Option B) or paste a backend URL in Settings (Option C).
- **A direct download opens in a tab instead of saving** — some hosts force
  that; use the browser's download/Save-As button. With the backend connected,
  downloads stream through the proxy and save directly.
- **Feed/Telegram import fails** — check the channel is public
  (`t.me/s/<name>` opens in a browser) and the feed URL is the direct
  `…/feed/` address of a public RSS/podcast feed.
- **Your saved library vanished on a new device/browser** — personal data is
  stored only in that browser. Re-import the JSON backup from My Library.

## Credits & licences

Code: MIT (see `LICENSE`). Curated links point to their owners' official or
open-licence sources; all rights in linked works belong to their authors and
publishers. Embedded offline texts are public-domain works from
[Project Gutenberg](https://www.gutenberg.org).
