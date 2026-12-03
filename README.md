<p align="center">
  <img src="assets/img/logo.png" width="120" alt="LinguaOS logo">
</p>

<h1 align="center">LinguaOS</h1>

<p align="center">
  A tiny desktop that lives in your browser — Paint, Notes, Files, a web browser,
  YouTube and a reaction game, in six Indian languages.
</p>

<p align="center">
  <a href="https://kinshuksb.github.io/LOS/"><strong>Open LinguaOS →</strong></a>
  &nbsp;·&nbsp;
  <a href="#getting-started">Run it locally</a>
  &nbsp;·&nbsp;
  <a href="#tests">Tests</a>
</p>

![LinguaOS desktop with Paint open](assets/img/screenshot.jpg)

## What it is

LinguaOS is a small, self-contained desktop environment built with plain
HTML, CSS and JavaScript. There is no framework, no bundler and no install
step — the whole OS is a set of ES modules served straight from a folder.

Type in English letters and LinguaOS can write in Devanagari, Bengali, Tamil or
Telugu. Everything you create stays in your own browser.

## Apps

| App | What it does |
| --- | --- |
| **Paint** | Eight pens, two erasers, a 18-colour palette, live size preview, undo/redo and PNG export. The canvas survives resizing. |
| **Notes** | Autosaving notes with voice typing, read-aloud and a live transliteration preview. Notes are mirrored to `Documents/Notes.txt`. |
| **Files** | Folders, text files and images in a virtual file system. Upload by picker or drag-and-drop, rename, delete, download and set any image as wallpaper. |
| **Browser** | Tabs, back/forward history, an address bar, quick links to sites that allow embedding, and an "open in a real tab" escape hatch. |
| **YouTube** | Videos and playlists use YouTube's official no-cookie embed. Search, channels and trending use a public [Invidious](https://invidious.io/) server, with a server switch in the toolbar. |
| **Deadstop** | A reaction-time game with ranks, roasts and a personal best. Space, Enter, click or tap all work. |
| **Settings** | Wallpapers, accent colours, six languages, transliteration toggle, storage details, install prompt and a reset. |

The shell itself includes a draggable and resizable window manager, minimise /
maximise, taskbar chips, a searchable start menu, a clock, desktop icons you can
drag between grid cells, in-OS dialogs, toasts and a `file://` warning.

The Browser can only display sites that allow being embedded. Google, Bing,
DuckDuckGo and GitHub refuse, so its address bar takes full addresses instead of
search queries; the ↗ button opens anything in a real tab.

## Languages

| Language | Script | Transliteration |
| --- | --- | --- |
| English | Latin | — |
| हिन्दी (Hindi) | Devanagari | ✅ |
| मराठी (Marathi) | Devanagari | ✅ |
| বাংলা (Bengali) | Bengali | ✅ |
| தமிழ் (Tamil) | Tamil | ✅ |
| తెలుగు (Telugu) | Telugu | ✅ |

Switch language from the **language button** in the taskbar (it shows the
first letter of the current script) or from **Settings → Language**. With
transliteration enabled in **Settings → Typing**, letters typed into any text
field are converted to the selected script. Notes always use the current
language script; URL bars opt out.

Fonts are self-hosted: **Inter** for UI, **Outfit** for display and **Orbitron**
for Deadstop, with Noto Sans / Nirmala UI / Sangam fallbacks for Indic scripts.
No requests go to Google Fonts.

## Getting started

ES modules need to be served over HTTP. Opening `index.html` directly will show
a helpful warning instead of a broken desktop.

```sh
git clone https://github.com/kinshuksb/LOS.git
cd LOS
npm start
```

Then open <http://localhost:8000/>. Use `npm start -- --port 3000` for another
port.

`npm start` runs `server.mjs`, a tiny static server built on Node's standard
library — no dependencies, no Python, no build step. Any other static file
server pointed at this folder works equally well. Node 18 or newer is
recommended.

## Tests

The transliteration engine is pure JavaScript, so it is tested with Node's
built-in runner:

```sh
node --test tests/
```

or:

```sh
npm test
```

## PWA

LinguaOS ships a web app manifest and a service worker. Install it from
Settings → System (or your browser's install button) and it opens like a normal
app. After the first visit the shell works offline; a navigation is
network-first, so a new deploy is picked up on the next reload.

## Privacy

LinguaOS has no backend and no analytics. Notes, files, wallpapers and settings
are stored in `localStorage` under the `linguaos:` namespace, with a one-time
migration from the old `vatsos-*` keys.

The Browser app loads whatever site you ask for inside a sandboxed iframe. The
YouTube app talks to YouTube's embed player and to a public Invidious instance
for search and channels; those services see their own requests, as they would
in any browser tab.

## Project structure

```
index.html               shell markup + module entry
server.mjs               dependency-free local static server
manifest.webmanifest     PWA manifest
sw.js                    service worker
css/
  tokens.css             design tokens + self-hosted @font-face
  base.css               reset, boot, controls, toasts, dialogs
  desktop.css            desktop, icons, taskbar, start menu, language menu
  windows.css            window chrome
  apps/                  per-app styles + the shared tabbed shell
js/
  main.js                boot sequence
  core/
    config.js            name, version, URLs, credits
    store.js             localStorage wrapper + legacy migration
    i18n.js              language state, t(), DOM translation
    translit.js          English → Indic transliteration engine
    ime.js               live typing conversion + preview
    dom.js               element builder and DOM/file helpers
    windows.js           window manager
    taskbar.js           taskbar, start menu, profile, clock, language picker
    desktop.js           desktop icon grid
    dialogs.js           in-OS prompt/confirm/alert
    toast.js             notifications
    theme.js             accent colours
    wallpaper.js         wallpapers and uploads
    fs.js                virtual file system
    speech.js            read-aloud
    tabbed.js            shared tab/iframe browser shell
    pwa.js               install prompt + service worker registration
  apps/                  Browser, YouTube, Paint, Notes, Files, Deadstop, Settings
  i18n/                  index.js + en, hi, mr, bn, ta, te
games/deadstop/          the standalone game document
tests/                   transliteration tests
assets/
  fonts/                 Inter, Outfit, Orbitron (self-hosted)
  img/                   logo, avatar, YouTube art, screenshot
  img/icons/             favicon + PWA icons
  img/wallpapers/        four wallpapers
```

## Credits

Built by **Kinshuk** ([@kinshuksb](https://github.com/kinshuksb)) with
**[@VatsVerse](https://www.youtube.com/@VatsVerse)**.

Special thanks to **@Aarav** and **@Aryansh** for the game.

## License

[MIT](LICENSE) © Kinshuk
