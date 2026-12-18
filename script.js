// =====================================================
//  Kayloni Hartsfield: Portfolio scripts
//
//  1. The rose: it starts limp. Scrolling steps closer and makes it
//     grow upright and bloom (the 3D rose itself lives in rose3d.js).
//  2. Fairy cursor: a soft light with a sparkle trail.
//  3. Petal windows: each petal opens a desktop-style window.
//     Arrows move between pages; Esc, the red dot, or scrolling
//     up past the top returns to the rose.
//  4. Project filters, copy-email button, footer year.
//
//  Everything here is an enhancement. With JavaScript off, the
//  pages simply stack below the scene.
// =====================================================

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(pointer: fine)").matches;
const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));
const smoothstep = (a, b, x) => { const k = clamp((x - a) / (b - a), 0, 1); return k * k * (3 - 2 * k); };

const stage = document.getElementById("home");
const rose = window.Rose3D || { ok: false };
const has3D = Boolean(rose.ok);
const roseHit = document.getElementById("rose-hit");
const petalMenu = document.getElementById("petal-menu");
const hint = document.getElementById("hint");
const glow = document.querySelector(".cursor-glow");

const pages = [...document.querySelectorAll(".page")];
const pageIds = pages.map((page) => page.id);
const pageNames = { about: "About me", work: "My work", experience: "Experience", leadership: "Leadership", skills: "Skills", contact: "Contact" };

let current = null;      // the page window that is open
let origin = null;       // where the next window should grow from (a petal)
let bloomed = false;
let pauseTimer = 0;
let closedAt = 0, lastWheelAt = 0, wheelGap = 9999;        // when a window last closed (the tail of a scroll-out must not scroll the rose)


// ---------- 1. The rose: scroll to grow and bloom ----------
//  z : how far you've scrolled (0 limp bud far away, 1 in full bloom up close)
//  v : how alive the rose is, worked out from z
// Scrolling back out lets it droop again.

let z = 0, zTarget = 0;
let v = 0.08;
let frame = 0;

const vitalityFor = (value) => 0.08 + 0.92 * smoothstep(0.06, 0.96, value);

function tick() {
    frame = 0;
    z += (zTarget - z) * (reduceMotion ? 1 : 0.07);
    if (Math.abs(zTarget - z) < 0.0006) z = zTarget;
    v = vitalityFor(z);

    if (!bloomed && z >= 0.985) setBloomed(true);
    else if (bloomed && z < 0.93) setBloomed(false);

    stage.style.setProperty("--z", z.toFixed(4));
    stage.style.setProperty("--v", v.toFixed(4));
    if (has3D) rose.set(z, v);
    updateHint();

    if (z !== zTarget) frame = requestAnimationFrame(tick);
}
const wake = () => { if (!frame) frame = requestAnimationFrame(tick); };

let hintText = "";
function updateHint() {
    let text;
    if (!has3D) text = "Choose a page below";
    else if (bloomed) text = "Choose a petal";
    else if (zTarget < 0.06) text = finePointer ? "Scroll to help the rose grow" : "Swipe up to help the rose grow";
    else text = finePointer ? "Keep scrolling and watch it come back to life" : "Keep swiping and watch it come back to life";
    if (text !== hintText) { hint.textContent = text; hintText = text; }
}

function setBloomed(flag) {
    if (flag === bloomed) return;
    bloomed = flag;
    stage.dataset.state = flag ? "bloomed" : "intro";
    petalMenu.inert = !flag;
    roseHit.hidden = flag;
    if (flag && !reduceMotion) burstFromRose();
}

// Grow the rose all the way (the quick links, shared links and the rose itself use this)
function growFully(instant = false) {
    zTarget = 1;
    if (instant || reduceMotion) { z = 1; tick(); }
    else wake();
}

roseHit.addEventListener("click", () => growFully());

// How long since the previous wheel event anywhere (a window's scroll-out counts too)
window.addEventListener("wheel", () => {
    const now = performance.now();
    wheelGap = now - lastWheelAt;
    lastWheelAt = now;
}, { capture: true, passive: true });

// Scroll / swipe / keys grow the rose (only while no window is open)
stage.addEventListener("wheel", (event) => {
    if (current) return;
    event.preventDefault();
    if (performance.now() - closedAt < 3000 && wheelGap < 250) return;   // still the scroll-out that closed the window
    const dy = event.deltaMode === 1 ? event.deltaY * 16 : event.deltaY;
    zTarget = clamp(zTarget + dy * 0.0011, 0, 1);
    wake();
}, { passive: false });

let touchY = null;
stage.addEventListener("touchstart", (event) => { touchY = event.touches[0].clientY; }, { passive: true });
stage.addEventListener("touchmove", (event) => {
    if (current || touchY === null) return;
    const touch = event.touches[0];
    zTarget = clamp(zTarget + (touchY - touch.clientY) * 0.004, 0, 1);
    touchY = touch.clientY;
    event.preventDefault();
    wake();
}, { passive: false });

// Hovering or focusing a menu petal lights it up on the rose
petalMenu.addEventListener("pointerover", (event) => {
    const link = event.target.closest(".petal-menu");
    if (link && has3D) rose.hover(link.dataset.page);
});
petalMenu.addEventListener("pointerout", () => { if (has3D) rose.hover(null); });
petalMenu.addEventListener("focusin", (event) => {
    const link = event.target.closest(".petal-menu");
    if (link && has3D) rose.hover(link.dataset.page);
});
petalMenu.addEventListener("focusout", () => { if (has3D) rose.hover(null); });

if (!has3D) {
    document.documentElement.classList.add("no-webgl");
    roseHit.hidden = true;
}


// ---------- 2. Fairy cursor and pixie dust ----------

const MAX_DUST = 70;
function sprinkle(x, y, { spread = 40, fall = 50, size = 8, star = false } = {}) {
    if (reduceMotion || document.querySelectorAll(".dust").length > MAX_DUST) return;
    const dot = document.createElement("span");
    dot.className = star ? "dust star" : "dust";
    dot.setAttribute("aria-hidden", "true");
    dot.style.left = `${x}px`;
    dot.style.top = `${y}px`;
    dot.style.setProperty("--s", `${size * (0.5 + Math.random())}px`);
    dot.style.setProperty("--dx", `${(Math.random() - 0.5) * spread}px`);
    dot.style.setProperty("--dy", `${fall * (0.4 + Math.random())}px`);
    dot.style.setProperty("--t", `${0.7 + Math.random() * 0.7}s`);
    document.body.appendChild(dot);
    dot.addEventListener("animationend", () => dot.remove());
}

function burstFromRose() {
    const cx = has3D ? rose.head.x : window.innerWidth / 2;
    const cy = has3D ? rose.head.y : window.innerHeight / 2;
    for (let i = 0; i < 46; i++) {
        sprinkle(cx, cy, { spread: 520, fall: (Math.random() - 0.5) * 480, size: 12, star: i % 3 === 0 });
    }
}

let lastTrail = 0;
document.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse") return;

    if (finePointer) {
        glow.classList.add("on");
        glow.style.transform = `translate(${event.clientX}px, ${event.clientY}px)`;
        glow.classList.toggle("is-hot", Boolean(event.target.closest && event.target.closest("a, button, input")));
    }

    const now = performance.now();
    if (now - lastTrail > 32) {
        lastTrail = now;
        sprinkle(event.clientX, event.clientY, { star: Math.random() < 0.3 });
    }

    if (has3D) rose.pointer((event.clientX / window.innerWidth - 0.5) * 2, (event.clientY / window.innerHeight - 0.5) * 2);
});
document.addEventListener("pointerleave", () => glow.classList.remove("on"));


// ---------- 3. Petal windows ----------

// Remember which petal was clicked, so its window can grow out of it
document.addEventListener("click", (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!link || !pageIds.includes(link.getAttribute("href").slice(1))) return;
    if (current) { origin = null; return; }
    const spot = link.getBoundingClientRect();
    origin = { x: spot.left + spot.width / 2, y: spot.top + spot.height / 2 };
});

function petalCenter(id) {
    const link = document.querySelector(`.petal-menu[data-page="${id}"]`);
    if (!link) return null;
    const box = link.getBoundingClientRect();
    if (box.right < 0 || box.bottom < 0) return null;     // the rose hasn't placed it yet
    return { x: box.left + box.width / 2, y: box.top + box.height / 2 };
}

function setOrigin(page, point) {
    const x = point ? point.x - page.offsetLeft : page.offsetWidth / 2;
    const y = point ? point.y - page.offsetTop : page.offsetHeight / 2;
    page.style.setProperty("--ox", `${x}px`);
    page.style.setProperty("--oy", `${y}px`);
}

const arrowPrev = document.querySelector(".win-prev");
const arrowNext = document.querySelector(".win-next");

function updateArrows(id) {
    const i = pageIds.indexOf(id);
    const prev = pageIds[(i - 1 + pageIds.length) % pageIds.length];
    const next = pageIds[(i + 1) % pageIds.length];
    arrowPrev.dataset.target = prev;
    arrowNext.dataset.target = next;
    arrowPrev.dataset.label = pageNames[prev];
    arrowNext.dataset.label = pageNames[next];
    arrowPrev.setAttribute("aria-label", `Previous page: ${pageNames[prev]}`);
    arrowNext.setAttribute("aria-label", `Next page: ${pageNames[next]}`);
    arrowPrev.hidden = arrowNext.hidden = false;
}

function showPage(id, { instant = false } = {}) {
    const next = pageIds.includes(id) ? document.getElementById(id) : null;
    if (next === current) return;

    if (next) {
        if (!bloomed) growFully(instant);   // the quick links and shared links grow the rose first
        const previous = current;

        if (previous) {                  // arrow or link from another window: cross-fade
            previous.classList.add("is-swap");
            previous.classList.remove("is-open");
            previous.style.zIndex = "";
            setTimeout(() => previous.classList.remove("is-swap"), 450);
            setOrigin(next, null);
        } else {
            setOrigin(next, origin);
        }
        origin = null;

        next.querySelector(".page-scroll").scrollTop = 0;
        next.style.zIndex = "41";
        next.classList.add("is-open");
        document.body.classList.add("page-open");
        stage.inert = true;
        clearTimeout(pauseTimer);
        pauseTimer = setTimeout(() => { if (has3D && current) rose.pause(true); }, 900);
        updateArrows(id);
        document.title = `${pageNames[id]} | Kayloni Hartsfield`;

        const heading = next.querySelector(".page-inner h2");
        if (heading) {
            heading.setAttribute("tabindex", "-1");
            heading.focus({ preventScroll: true });
        }
        current = next;
    } else {
        closePage();
    }
}

function closePage() {
    if (!current) return;
    const closing = current;
    setOrigin(closing, petalCenter(closing.id));   // shrink back into its petal
    closing.classList.remove("is-open");
    closing.style.zIndex = "";
    document.body.classList.remove("page-open");
    arrowPrev.hidden = arrowNext.hidden = true;
    stage.inert = false;
    closedAt = performance.now();
    clearTimeout(pauseTimer);
    if (has3D) rose.pause(false);
    document.title = "Kayloni Hartsfield | Software Development · Project Management · UI/UX";
    current = null;

    const petal = document.querySelector(`.petal-menu[data-page="${closing.id}"]`);
    if (petal) petal.focus({ preventScroll: true });
}

// Close without leaving an extra history entry
function returnToRose() {
    if (!current) return;
    history.replaceState(null, "", location.pathname + location.search);
    closePage();
}

function go(delta) {
    if (!current) return;
    const i = pageIds.indexOf(current.id);
    const id = pageIds[(i + delta + pageIds.length) % pageIds.length];
    history.replaceState(null, "", `#${id}`);
    showPage(id);
}

arrowPrev.addEventListener("click", () => go(-1));
arrowNext.addEventListener("click", () => go(1));
document.querySelectorAll("[data-close]").forEach((button) => button.addEventListener("click", returnToRose));
window.addEventListener("hashchange", () => showPage(location.hash.slice(1)));

document.addEventListener("keydown", (event) => {
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(event.target.tagName);
    if (current) {
        if (event.key === "Escape") returnToRose();
        else if (!typing && event.key === "ArrowRight") go(1);
        else if (!typing && event.key === "ArrowLeft") go(-1);
        return;
    }
    // Keyboard version of scrolling into the garden
    if (event.target === document.body || stage.contains(event.target)) {
        const step = { ArrowDown: 0.25, PageDown: 0.5, ArrowUp: -0.25, PageUp: -0.5 }[event.key];
        if (step) { event.preventDefault(); zTarget = clamp(zTarget + step, 0, 1); wake(); }
    }
});

// Scrolling past the top of a window (or pulling down on a phone) returns to the rose
pages.forEach((page) => {
    const scroller = page.querySelector(".page-scroll");
    let pull = 0, pullTimer = 0, startY = null;

    scroller.addEventListener("wheel", (event) => {
        if (scroller.scrollTop <= 0 && event.deltaY < 0) {
            pull += -event.deltaY;
            clearTimeout(pullTimer);
            pullTimer = setTimeout(() => { pull = 0; }, 500);
            if (pull > 260) { pull = 0; returnToRose(); }
        } else {
            pull = 0;
        }
    }, { passive: true });

    scroller.addEventListener("touchstart", (event) => { startY = scroller.scrollTop <= 0 ? event.touches[0].clientY : null; }, { passive: true });
    scroller.addEventListener("touchmove", (event) => {
        if (startY !== null && event.touches[0].clientY - startY > 130) { startY = null; returnToRose(); }
    }, { passive: true });
});

// Landing on a shared link like .../#work goes straight to that window
if (pageIds.includes(location.hash.slice(1))) {
    showPage(location.hash.slice(1), { instant: true });
}


// ---------- 4. Project filters (Work page) ----------

const filterButtons = document.querySelectorAll(".filter");
const projects = document.querySelectorAll(".project");
const filterStatus = document.getElementById("filter-status");

filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const filter = button.dataset.filter;
        let shown = 0;

        filterButtons.forEach((b) => {
            const active = b === button;
            b.classList.toggle("is-active", active);
            b.setAttribute("aria-pressed", String(active));
        });

        projects.forEach((project) => {
            const tags = project.dataset.tags.split(" ");
            const match = filter === "all" || tags.includes(filter);
            project.hidden = !match;
            if (match) shown++;
        });

        const label = button.textContent.trim();
        filterStatus.textContent = filter === "all"
            ? `Showing all ${shown} projects`
            : `Showing ${shown} ${label} project${shown === 1 ? "" : "s"}`;
    });
});


// ---------- 5. Copy email button (Contact page) ----------

const copyButton = document.querySelector(".copy-email");
const copyStatus = document.querySelector(".copy-status");

if (copyButton && navigator.clipboard) {
    copyButton.addEventListener("click", async () => {
        try {
            await navigator.clipboard.writeText(copyButton.dataset.email);
            copyStatus.textContent = "Email copied to clipboard!";
        } catch {
            copyStatus.textContent = "Couldn't copy. The address is " + copyButton.dataset.email;
        }
        setTimeout(() => { copyStatus.textContent = ""; }, 4000);
    });
} else if (copyButton) {
    copyButton.hidden = true; // Clipboard not supported: hide the button
}


// ---------- 6. Footer year ----------

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

updateHint();
