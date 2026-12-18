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
index.html                     # Home scene + one <section class="page"> window per petal
style.css                      # Design tokens, layout, responsive + accessibility styles
script.js                      # Scroll-to-grow engine, fairy sparkles, page windows + router, filters, copy-email
rose3d.js                      # The 3D rose (three.js): petals, stem, lighting, menu placement
assets/
  vendor/three.min.js          # three.js r158 (MIT licence in three.LICENSE)
  previews/                    # Screenshots of each project (used in the Work list)
  photos/                      # Your personal photos go here (see below)
  docs/Kayloni_Hartsfield_Resume.pdf
```

## How the rose works

The home screen is a misty violet night with a few threads of glowing rain and an **enchanted rose**: limp and nodding at first, but with a crimson light glowing inside it.

1. **Scroll** (or swipe up on a phone) and the rose grows: the stem straightens, the head lifts, and the petals unfurl, while the camera steps closer.
2. At the end of the scroll it is in **full bloom** and the six outer petals become the menu: About me, My work, Experience, Leadership, Skills, Contact. Hover a petal to light it up.
3. **Click a petal** and its page opens as a desktop-style window that grows out of the petal. Use the **‹ ›** arrows (or the Left/Right arrow keys) for the next petal page.
4. **Return to the rose** with **Esc**, the red window dot, scrolling up past the top of the page, or swiping down on a phone. Scrolling back out makes the rose droop again.

Clicking the rose itself (or tabbing to it and pressing Enter) grows it all the way. Deep links such as `yoursite.com/#work` skip the animation and open straight to that page. A visible **"Skip the magic"** text menu at the bottom lets anyone jump to a page without scrolling, `prefers-reduced-motion` visitors get no sway or falling rain, and no-JS visitors get a plain, readable page.

**How it's built:** `rose3d.js` makes the rose with [three.js](https://threejs.org) (a copy lives in `assets/vendor/`, so there is still no build step and no network needed). Around 36 curved petal surfaces are laid out in a spiral using the golden angle, like a real rose, inside a ring of six larger menu petals. Two numbers drive everything: `z` (how far you've scrolled) and `v` (how alive the rose is, worked out from `z`). Low `v` bends the stem so the head nods, closes the bud and lets the outer petals hang down, dried and mauve at the edges. High `v` raises the head, lifts and unfurls the petals, and turns them velvet crimson. A crimson point light burns in the heart of the rose the whole time. Each frame the canvas also moves the six menu links so they sit on their petals. To change the look, tweak the palette (`C`), the lights, and the petal parameters (`fillBank`) in `rose3d.js`. If WebGL is unavailable, the page falls back to the text menu.

**The background** is one CSS gradient (`.layer-sky`) with a faint film grain, a sparse `.layer-rain` of glowing threads, and drifting dust.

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
