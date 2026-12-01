<div align="center">

<img src="LinguaOS-logo.png" width="150" alt="LinguaOS logo">

# LinguaOS

**A desktop operating system that runs entirely in your browser.**

No framework. No build step. No dependencies — just HTML, CSS and vanilla JavaScript.

[**▶ Open LinguaOS**](https://kinshuksb.github.io/LOS/) · [Report an issue](https://github.com/kinshuksb/LOS/issues)

</div>

---

## What it is

LinguaOS (LOS) is a fake desktop environment built for the web. It boots, drops you on a
wallpaper, and lets you open draggable, minimisable app windows — with a small
app suite that actually does things and saves your data in `localStorage`.

It was built as a school project around one idea: **an OS that understands Indian
languages**. The UI ships in six languages, and the Notes app converts English typing into
Devanagari, Bengali, Tamil or Telugu script as you type.

## Features

### Desktop & window manager
- Boot screen with logo and spinner
- Draggable desktop icons with snap-to-grid placement that survives reloads
- Windows you can drag, minimise to a taskbar chip, maximise, and stack
- Live clock that follows the selected language's locale

### Apps
| App | What it does |
| --- | --- |
| 🎨 **Paint** | 10 tools — pen, pencil, marker, highlighter, brush, spray, dotted, rainbow, round & square erasers. Palette + custom colour, size slider, undo/redo (15 steps), clear, export as PNG. `Ctrl+Z` / `Ctrl+Y` supported. |
| 📝 **Notes** | Autosaved notes, plus voice typing through the Web Speech API in the selected language. |
| 🌐 **Browser** | Tabbed browser with an address bar, search fallback and "open externally" escape hatch. |
| ▶️ **YouTube** | Tabbed YouTube viewer that parses video, playlist and channel links and plays them through public Invidious servers (with a server switcher). |
| 👤 **Profile / Files** | A virtual file system: folders, text files and images. Create, rename, delete, edit and view. Notes are mirrored into `Documents/Notes.txt`. |
| 🎮 **Deadstop** | A reaction-time game embedded in its own window, with ranks, jokes and a personal best. |
| ⚙️ **Settings** | Wallpapers, language picker and developer credits. |

### Languages
English, हिन्दी (Hindi), বাংলা (Bengali), தமிழ் (Tamil), తెలుగు (Telugu) and मराठी (Marathi).

The Notes app has a transliteration engine: type `namaste dost`, press Space, and get
`नमस्ते दोस्त`. It handles consonant clusters, matras, anusvara, short e/o in Tamil/Telugu,
and a dictionary of common words that can't be spelled phonetically.

## Run it locally

Clone the repo and open `index.html`, or serve the folder:

```bash
# any static server works
npx serve .
# or
python -m http.server 8000
```

Then visit `http://localhost:8000`.

Opening the file directly works too, but a local server is recommended because some
browser features (iframes, speech recognition) behave better over `http://`.

## Project structure

```
index.html        # boot screen, desktop, windows
style.css         # all styling
script.js         # languages, transliteration, paint, windows, file system
deadstop/         # the reaction game (loaded in an iframe)
*.jpg / *.png     # wallpapers, logo, channel art
```

Everything is client-side. Saved data lives in `localStorage` under keys starting with
`vatsos-` (notes, language, wallpapers, file system, icon positions).

## Known limitations

- Many sites (Google, YouTube itself) refuse to be embedded in an iframe — use the **↗**
  button in the Browser to open the page in a real tab.
- The YouTube app depends on public Invidious instances, which can go down. Use **⇄** to
  switch servers.
- Wallpaper images ship as full-size JPEGs, so the first load can take a few seconds on a
  slow connection.
- The OS is laid out for desktop-sized screens; the window and icon layout is not adapted
  for phones yet.
- Voice typing needs Chrome or Edge.
- Everything is stored per-browser in `localStorage`; clearing site data wipes the OS.

## A note on the history

This project was developed by saving folder snapshots instead of using Git. The commit
history in this repo was reconstructed from those snapshots, oldest first:

1. `feat: Deadstop reaction game` — the standalone game
2. `feat: LinguaOS desktop shell` — the OS, Paint, Notes, languages
3. `feat: embed Deadstop and add browser, YouTube, profile and files`
4. `fix: style profile and file explorer, drop unstable desktop icons`
5. `docs: add README and GitHub Pages entry point`

## Credits

Built by **Kinshuk** ([@kinshuksb](https://github.com/kinshuksb)) with **@VatsVerse**.

Special thanks: **@Aarav** (game), **@Aryansh** (game).

Version 1.0 · Build: Stable
