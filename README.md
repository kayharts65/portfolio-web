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
index.html                     # Rose garden scene + one <section class="page"> window per petal
style.css                      # Design tokens, layout, responsive + accessibility styles
script.js                      # Zoom/wake/bloom engine, fairy sparkles, page windows + router, filters, copy-email
assets/
  previews/                    # Screenshots of each project (used in the Work list)
  photos/                      # Your personal photos go here (see below)
  docs/Kayloni_Hartsfield_Resume.pdf
```

## How the rose garden works

The home screen is a misty violet gradient with twinkling fairy lights, a few threads of glowing rain, and an **enchanted rose**: limp and drooping like it is dying, but glowing with light from within.

1. **Scroll in** (or pinch / swipe up on a phone) to step toward the rose.
2. **Wake it with your fairy light.** Moving the cursor over the rose (or dragging a finger on touch screens) leaves sparkles and slowly brings it back to life.
3. **Click the rose** and it blooms. The six outer petals are the menu: About me, My work, Experience, Leadership, Skills, Contact.
4. **Click a petal** and its page opens as a desktop-style window that grows out of the petal. Use the **‹ ›** arrows (or the Left/Right arrow keys) for the next petal page.
5. **Return to the rose** with **Esc**, the red window dot, scrolling up past the top of the page, or swiping down on a phone.

Deep links such as `yoursite.com/#work` skip the animation and open straight to that page. A visible **"Skip the magic"** text menu at the bottom lets anyone jump to a page without playing with the rose, and `prefers-reduced-motion` and no-JS visitors get a plain, readable page.

**How it's built:** the scene is plain HTML/SVG. Two CSS variables on `.stage` drive everything: `--z` (how far you've zoomed in, 0 to 1) and `--v` (how alive the rose is, 0 limp to 1 in full bloom). `script.js` eases them each frame from scroll, cursor, and click input, and the CSS turns them into petal rotation, cupping, dried-edge tint, and head droop. The rose is five rings of layered petals (`.ring0` to `.ring4`) around a spiral heart (`.rose-core`). The outer ring is the clickable menu; the others are decoration. The enchanted glow comes from three things that stay on even when the rose is limp: a pink light layer inside each petal, `.rose-glow` over the heart, and `.rose-halo` behind the head. The background is a single CSS gradient (`.layer-sky`) with a faint film grain, a sparse `.layer-rain` of glowing threads, and the fairy lights, one SVG layer (`.layer-lights`) whose bulbs twinkle with CSS animation.

**Adding a petal page:** add a `<section class="page" id="name">` and a matching `<a class="petal petal-menu" data-page="name">` in the outer ring plus a `.petal-label` entry. Six petals sit 60° apart (`--a`), so re-space them if you change the count.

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
