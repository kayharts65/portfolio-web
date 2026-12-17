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
index.html                     # All page content (projects, experience, contact…)
style.css                      # Design tokens, layout, responsive + accessibility styles
script.js                      # Scroll reveal, mobile menu, project filters, copy-email
assets/
  previews/                    # Screenshots of each project (used in the Work list)
  photos/                      # Your personal photos go here (see below)
  docs/Kayloni_Hartsfield_Resume.pdf
```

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
