# What changed

## Update 4: Cozy night aesthetic + lo-fi radio

Inspired by cozy lo-fi room games: same flower menu, new mood. All art is original.

- **Deep plum "room" background** with a warm pink-red glow behind the flower, and cream text.
- **Flat, cozy-illustration petals** in hot rose-pinks with a flat shadow band and a small highlight. Labels are cream pills with plum text.
- **Decor:**
  - glowing string lights that gently flicker
  - a swaying hanging plant in a macramé hanger
  - a potted plant
  - a sleeping cat (breathing, tail swish, floating "z"s) next to a stack of books and a steaming mug

  Phones show only the cat, to keep things uncluttered.
- **Lo-fi radio:**
  - a fixed player with play/pause, next track, and a volume slider
  - the music is generated live in the browser with the Web Audio API (jazzy chords, a soft melody with echo, a quiet beat, vinyl crackle), so there are no audio files and nothing to license
  - three original "tracks": *Petals & Pixels*, *Late Night Commit*, *Wisteria Rain*
  - it never autoplays, and it keeps playing while you browse pages
- The page bars inside each petal page now use the plum color, so the whole site feels like one place.
- **Fix:** Skills chips were invisible on the pink-tinted pages; they now use a white background.
- **Reduced motion:** turns off the light flicker, plant sway, cat animation, and equalizer.

## Update 3: Fairy avatar that looks like Kayloni

- **New avatar based on Kayloni's photo:** long burgundy box braids with a center part, black rectangular glasses, a big bright smile, a black ribbed mock-neck top with a silver necklace, silver stud earrings, and a wisteria sprig tucked in her braids. It's drawn in a soft, cozy-game illustration style (warm palette, soft brown outlines, gentle shading) and is an original character, not a copy of any existing game's or film's art.
- **Fairy magic:**
  - Iridescent wisteria-lavender wings flutter behind the flower, peeking out between the petals.
  - A warm golden glow pulses around her.
  - Pixie dust trails the mouse cursor on the home screen, and sparkles burst when you click a petal.
  - Golden stars twinkle in the background.
- **Real headshot added:** `assets/photos/headshot.jpg` (Kayloni among wisteria) now fills the About page portrait and is the social-share image.
- The avatar circle is larger, so her face reads clearly.
- The avatar glow no longer blocks clicks on the inner parts of the petals.
- Reduced-motion users get no wing flutter, glow pulse, twinkles, or pixie dust.

## Update 2: Creative "flower" redesign

The home screen is no longer a scrolling page. It's now an interactive **rose-toned flower**. (Roses are Kayloni's favorite flower; she wrote about them on her first website.)

- **Avatar in the center:** an illustrated SVG of Kayloni, with curly hair and a rose tucked in her hair. It blinks every few seconds, and a speech bubble says "Hi, I'm Kayloni! Pick a petal 🌸".
- **Six clickable petals:** About me, My work, Experience, Leadership, Skills, Contact. Petals bloom in one after another on load, the flower sways gently, and a petal lifts when you hover over it or focus it with the keyboard. Each label sits in a white pill that stays upright, for readability and contrast.
- **Pages bloom out of the petal:** clicking a petal opens its page as a full-screen sheet with a circular reveal from the spot you clicked.
- **Page navigation:** a sticky bar with **Back to the flower** plus quick links to the other pages (hidden on phones), and a **Next petal →** button at the bottom of every page.
- **Shareable links:** `#work`, `#contact`, etc. open straight to that page, and the browser's back button works.
- **About page:** now starts with the old hero (headline, intro, résumé button, quick stats, headshot frame) and adds a line about why the site is a rose.
- Decorative falling petals in the background. A stem with leaves.
- **Accessibility:**
  - Petals are real links inside a labeled `<nav>`.
  - Opening a page moves focus to its heading. Closing returns focus to that page's petal, and Escape closes.
  - The flower is made `inert` while a page is open, so screen readers and the Tab key stay inside the page.
  - Reduced-motion users get instant transitions, no sway, and no falling petals.
  - Without JavaScript, the pages stack below the flower as normal sections.
- Removed the old sticky top nav, hamburger menu, and scroll-reveal code, which the flower replaces.

## Update 1: Starter template → full portfolio

## Summary

This update turns the starter template (commit "Add starter portfolio template") into a full portfolio aimed at **software development, project management, and UI/UX design** internships. All content comes from Kayloni's two résumés and her GitHub repositories. I kept the original palette (blush / rose / berry) and fonts (Playfair Display + DM Sans) so the site still looks and feels like hers.

## What changed

### 🧭 Navigation
- **Sticky, frosted nav bar** with links to About, Work, Experience, Leadership, Skills, and a highlighted **Contact** button.
- **Active-section highlighting**: the nav link for the section on screen is highlighted (`aria-current`).
- **Mobile menu**: a hamburger toggle with `aria-expanded`. It closes when you pick a link or press Escape. If JavaScript is off, the links still show.

### ✨ Hero
- New eyebrow that names the three target roles: *Software Development · Project Management · UI/UX Design*.
- Kept the tagline *"Creating possibilities through technology."* and added her full name and a short intro.
- Two calls to action: **Explore my work** and **View résumé (PDF)**.
- Quick-facts row: 13 projects, 3.8 GPA (Honors CS), 4+ years of coding.
- **Portrait frame** with an "Open to internships" badge. It shows a "KH" monogram until `assets/photos/headshot.jpg` is added.

### 👋 About
- Bio covering the path from her first website in 7th grade, to TSA, to Girls Who Code, to Texas Tech Honors and the HiACE Lab.
- Education card (Texas Tech, Honors B.S. CS, 2025–2029).
- **"What I bring to a team"**: three cards, one per target role, each backed by real experience.
- Candid photo slot (`assets/photos/about.jpg`) with a styled placeholder.

### 💼 Work: all 13 projects in one list
Each project row has a **preview**, date, solo or team context, a description, *my role / highlights*, tech tags, and **Visit site** / **View code** buttons.

| Project | Preview | Links |
|---|---|---|
| Lava Zen (2026) | Screenshot | Code |
| Career Match, Engineering team project (2025) | Screenshot | Code |
| Strawberry Shortcake To-Do List (2025) | Screenshot | Code |
| Fruit Memory Game (2025) | Screenshot | Code |
| Purple Calculator (2025) | Screenshot | Code |
| Confetti Tester (2025) | Screenshot | Code |
| Personal Website v1 (2024) | Screenshot | Live + Code |
| TSA Green Energy (2023–24) | Designed cover | Live |
| Flooding Facts (2023–24) | Designed cover | Live |
| Starlite, TSA Regional & State (2022–23) | Screenshot | Live + Code |
| Forest Fire Awareness (2022–23) | Designed cover | Live |
| Activist Toolkit, Girls Who Code (2022) | Screenshot | Live + Code |
| Oil Spills, first website (7th grade) | Designed cover | Live |

- Preview screenshots were rendered from each repository and saved in `assets/previews/`. Sites with no local source (Wix and Netlify-only) get a matching gradient cover card.
- **Filters**: All · Software Dev · UI/UX Design · Team & PM · Competitions. These use `aria-pressed` toggle buttons, and an `aria-live` status line announces how many projects are showing.
- Team projects spell out her **specific contributions** (taken from the Engineering project README and her old site), which matters most for PM roles.

### 🏢 Experience (timeline)
- HiACE Lab, Undergraduate Research Assistant (Feb 2026 – Present)
- Aquatic Advisors, Manager, Head Guard & Water Aerobics Instructor (2023–2026, seasonal): framed as team management and leadership
- Girls Who Code × JPMorgan Chase, Summer Immersion Student (2022)

### 🌟 Leadership & Involvement
- Cards for MLT, ColorStack (Event Coordinator), CodePath (Operations), Career.edYOU Academy, Fostering the Future (Ambassador), and SWE.
- An **Honors & Recognition** list (Honors College, College Board National African American Recognition Program, JPMC Youth Talent Network, GWC certificate, TSA).
- Optional banner photo slot (`assets/photos/leadership.jpg`). The slot is removed automatically when no file is there.

### 🛠 Skills
Grouped chips for Languages, Tools, Research & Emerging Tech, and Professional skills.

### 📬 Contact
- Five large, clearly labeled cards: **Email, Phone (tap to call), LinkedIn, GitHub, Résumé**, each with an icon and visible text (not icon-only).
- **Get in touch** (mailto) and **Copy email address** buttons. The copy button confirms through a `role="status"` live region.

## ♿ Accessibility
- Skip-to-content link, semantic landmarks (`header`, `nav`, `main`, `footer`), and labeled sections (`aria-labelledby`).
- Visible `:focus-visible` outlines on everything interactive. Touch targets are at least 44px.
- **Color contrast fixed**: the starter used dusty rose (`#B87987`) as hover text and button backgrounds, which is only about 3.3:1 against white. Text now uses berry (`#713B4B`, 8.6:1) or a new muted ink (`#5E5157`, 7.4:1). Dusty rose is kept for decoration only.
- Links that open a new tab say so to screen readers. Decorative arrows and icons use `aria-hidden`.
- **Bug fix**: in the starter, `.reveal` sections started at `opacity: 0`, so with JavaScript off the whole page below the hero was invisible. Hiding now applies only when JS is running (`html.js`).
- Respects `prefers-reduced-motion`: no scroll animations or smooth scrolling.

## 📱 Responsive
Breakpoints at 980px, 820px, and 520px. Tested at 1440px and 390px with no horizontal overflow. On mobile, project rows stack, the timeline switches to a single column, and the contact cards go from 4 columns to 2 to 1.

## 🔎 Other
- SEO / social: a real `<title>`, a meta description, Open Graph tags, and an inline SVG "K." favicon.
- The footer year updates automatically.
- `README.md` explains how to run the site, add photos, add projects, and deploy to GitHub Pages or Netlify.

## Update 5: fairy-cottage rose garden
Replaces the cozy-room / lo-fi flower home screen.
- **Scroll in, wake, bloom:** the home page opens on a dead pink rose in a fairy-cottage garden. Scrolling steps toward it, moving the cursor (with a trail of fairy sparkles) wakes it, and clicking blooms it. See the README for the full flow.
- **Petals open desktop-style windows** that grow from the clicked petal, with a title bar, address pill, `n / 6` counter, and previous/next arrows. Esc, the red dot, scrolling up, or a swipe down returns to the rose.
- **Look:** softer, more realistic petals (layered rings, cupping, gentle veins, dew) with a dusk-lilac sky, ivy-wrapped twinkling fairy lights, a thatched cottage, foxgloves, daisies, mushrooms, bokeh, and drifting fallen petals.
- **Removed from home:** lo-fi radio, avatar, wings, and the cozy room (all still in git history).
- **Accessibility:** "Skip the magic" text menu, skip link, focus moves into the opened window and back to its petal, `aria-live` hint text, reduced-motion and no-JS fallbacks, labels in their own layer so inner petals never clip them.
- **Mobile:** hint, quick links, and arrows are laid out for 390px wide screens with no horizontal overflow.

## Update 6: enchanted rose in a misty violet night
- **Background** is a soft violet gradient with low mist, a faint film grain, a sparse few threads of glowing rain, and twinkling fairy lights. The cottage, foliage, ground, ivy, bokeh and light rays are gone. Less is more.
- **A more realistic rose:** deep crimson velvet petals with bright rim light on the edges, layered rings, and a tight spiral whorl at the heart.
- **Beauty and the Beast effect:** when dormant the rose droops and its petals look dried, but crimson light glows from inside it (pulsing halo, glowing heart, glowing edge), and glowing petals slowly fall. Waking and blooming brightens it to full colour.

## Update 7: a real 3D rose that grows as you scroll
- **A genuinely 3D rose** (three.js) replaces the drawn one: about 36 curved petals in a golden-angle spiral, velvet crimson with rim light, a dark spiral heart, sepals, a thorned stem and leaves.
- **Scroll drives it.** It starts limp: the head nods on a bent stem, the outer petals hang and look dried, and a crimson light glows inside. Scrolling straightens the stem, lifts the head and unfurls the petals into full bloom, and scrolling back out lets it droop again. Cursor-waking and click-to-bloom are gone; clicking the rose still grows it all the way.
- **Menu:** the six outer petals are links that follow their petals on screen; hovering one lights it up.
- **Fairy lights removed** from the top of the page.
- **Footer** now says Houston, TX.
- **Career Match** now says it was a freshman Engineering Design group project and that the team used Figma for the layout.
- **Fallback:** without WebGL the page shows the text menu instead.
- **Scroll-out fix:** the tail of a scroll-out gesture no longer scrolls the rose back down after a window closes.

## Still to do
- [x] Headshot added
- [ ] Add `assets/photos/about.jpg` (candid photo) and optional `leadership.jpg`
- [x] Confirm GPA: 3.8
- [ ] Enable GitHub Pages on the project repos so code-only projects can get "Live demo" buttons
- [ ] The Memory Game repo is missing its `assets/` fruit images, so the live game shows empty cards
- [x] Email and phone confirmed OK to be public

## How to test
1. Run `python3 -m http.server 8080` in the repo, then open http://localhost:8080
2. Click each filter and check the project count message.
3. Narrow the window to phone width, open and close the menu, and press Escape.
4. Tab through the page and check that every control shows a focus ring.

