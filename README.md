# Kayloni Hartsfield: Portfolio

Personal portfolio for **Kayloni Hartsfield**, an Honors Computer Science student at Texas Tech University seeking software development, project management, and UI/UX design opportunities.

Plain HTML, CSS, and JavaScript. No build step, no dependencies.

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8080
```

## Project structure

```
index.html                     # Flower home screen + one <section class="page"> per petal
style.css                      # Design tokens, layout, responsive + accessibility styles
script.js                      # Petal page router (#about, #work…), project filters, copy-email
assets/
  previews/                    # Screenshots of each project (used in the Work list)
  photos/                      # Your personal photos go here (see below)
  docs/Kayloni_Hartsfield_Resume.pdf
```

## How the flower works

The home screen is a flower. Each petal is a link to a page (`#about`, `#work`, `#experience`, `#leadership`, `#skills`, `#contact`). Clicking a petal opens that page as a full-screen sheet that blooms out of the petal. "Back to the flower", the Escape key, or the browser's back button return home. Links like `yoursite.com/#work` open straight to that page, so you can send recruiters directly to your projects.

**Avatar:** the fairy in the middle of the flower is an inline SVG in `index.html` (search for `AVATAR`). The braids use a small SVG `<pattern>` (`av-braid`), so changing that pattern's colors recolors all of her hair. The wings are a separate `<svg class="wings">` just above the petals in the markup, and pixie dust is section 5 of `script.js`. Edit its colors there, or swap the `<svg>` for `<img src="assets/photos/headshot.jpg" alt="...">` to use a photo.

**Adding a petal:** add an `<li class="petal" style="--i:N">` in the flower, and a matching `<section class="page">`. The petals are spaced 60° apart for six, so change `--i * 60deg` in `style.css` (`.petal`) to `360 / count`.

**Lo-fi radio:** the music player at the bottom is generated with the Web Audio API (`LofiRadio` in `script.js`). To add or change a song, edit the `TRACKS` list: each track has a name, a tempo (`bpm`), and four chords written as MIDI note numbers (60 = middle C).

## Adding your photos

Drop these files into `assets/photos/` and they appear automatically. Until then, a styled placeholder shows instead:

| File | Where it appears | Suggested size |
|---|---|---|
| `headshot.jpg` | Hero (top of page) | ~800 × 1000, portrait |
| `about.jpg` | "A little about me" | ~900 × 1100, portrait |
| `leadership.jpg` | Leadership banner (hidden if missing) | ~1600 × 700, landscape |

After adding a photo, update its `alt` text in `index.html` to describe it.

## Adding a new project

Copy any `<li class="project">` block in `index.html`, update the text and links, and set `data-tags` to any of `dev`, `ux`, `team`, `comp` so the filters pick it up. Update the project count in the hero stats and the `filter-status` text.

## Deploying

Works as-is on **GitHub Pages** (Settings → Pages → Deploy from branch `main` / root) or **Netlify** (drag-and-drop the folder).
