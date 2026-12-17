// =====================================================
//  Kayloni Hartsfield: Portfolio scripts
//  The home screen is a flower. Each petal links to a page
//  (#about, #work, ...). This script opens that page as a
//  full-screen sheet that blooms out of the clicked petal.
// =====================================================

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const garden = document.getElementById("home");
const pages = [...document.querySelectorAll(".page")];
const pageIds = pages.map((page) => page.id);

let currentPage = null;


// ---------- 1. Petal page router (works with URL hashes, so #work can be shared) ----------

// Remember where a click happened, so the page can "bloom" from that spot
document.addEventListener("click", (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!link) return;

    const target = link.getAttribute("href").slice(1);
    if (!pageIds.includes(target)) return;

    const box = link.getBoundingClientRect();
    const page = document.getElementById(target);
    page.style.setProperty("--ox", `${box.left + box.width / 2}px`);
    page.style.setProperty("--oy", `${box.top + box.height / 2}px`);

});

function showPage(id) {
    const next = pageIds.includes(id) ? document.getElementById(id) : null;
    if (next === currentPage) return;

    if (next) {
        const previous = currentPage;
        next.scrollTop = 0;
        next.classList.add("is-open");
        next.style.zIndex = "41"; // keep the new page on top while the old one closes
        if (previous) {
            previous.style.zIndex = "";
            // Close the old page once the new one has covered it
            setTimeout(() => {
                if (previous !== currentPage) previous.classList.remove("is-open");
            }, prefersReducedMotion ? 0 : 750);
        }

        document.body.classList.add("page-open");
        garden.inert = true;
        document.title = `${next.querySelector("h2").textContent.trim()} | Kayloni Hartsfield`;

        // Move focus to the page's first heading for keyboard and screen-reader users
        const heading = next.querySelector(".page-inner h2");
        heading.setAttribute("tabindex", "-1");
        heading.focus({ preventScroll: true });
    } else if (currentPage) {
        const closing = currentPage;
        closing.classList.remove("is-open");
        closing.style.zIndex = "";
        document.body.classList.remove("page-open");
        garden.inert = false;
        document.title = "Kayloni Hartsfield | Software Development · Project Management · UI/UX";

        // Return focus to the petal for the page that was open
        const petal = document.querySelector(`.petal a[data-page="${closing.id}"]`);
        if (petal) petal.focus({ preventScroll: true });
    }

    currentPage = next;
}

window.addEventListener("hashchange", () => showPage(location.hash.slice(1)));

// Open the right page if someone lands on a shared link like .../#work
if (pageIds.includes(location.hash.slice(1))) {
    const id = location.hash.slice(1);
    document.getElementById(id).style.setProperty("--ox", "50%");
    document.getElementById(id).style.setProperty("--oy", "50%");
    showPage(id);
}

// Escape closes the open page and goes back to the flower
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && currentPage) {
        location.hash = "home";
    }
});


// ---------- 2. Project filters (Work page) ----------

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


// ---------- 3. Copy email button (Contact page) ----------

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


// ---------- 4. Keep the footer year current ----------

document.getElementById("year").textContent = new Date().getFullYear();


// ---------- 5. Pixie dust (decorative; skipped for reduced motion) ----------

if (!prefersReducedMotion) {
    const MAX_DUST = 60;
    let lastDust = 0;

    function sprinkle(x, y, { spread = 40, fall = 50, size = 8, star = false } = {}) {
        if (document.querySelectorAll(".dust").length > MAX_DUST) return;
        const dot = document.createElement("span");
        dot.className = star ? "dust star" : "dust";
        dot.setAttribute("aria-hidden", "true");
        dot.style.left = `${x}px`;
        dot.style.top = `${y}px`;
        dot.style.setProperty("--s", `${size * (0.5 + Math.random())}px`);
        dot.style.setProperty("--dx", `${(Math.random() - 0.5) * spread}px`);
        dot.style.setProperty("--dy", `${fall * (0.4 + Math.random())}px`);
        dot.style.setProperty("--t", `${0.7 + Math.random() * 0.6}s`);
        document.body.appendChild(dot);
        dot.addEventListener("animationend", () => dot.remove());
    }

    // Sparkle trail behind the mouse on the home screen
    garden.addEventListener("pointermove", (event) => {
        if (event.pointerType !== "mouse") return;
        const now = performance.now();
        if (now - lastDust < 35) return;
        lastDust = now;
        sprinkle(event.clientX, event.clientY, { star: Math.random() < 0.3 });
    });

    // A burst of magic when a petal is chosen
    document.querySelectorAll(".petal a").forEach((petal) => {
        petal.addEventListener("click", () => {
            const box = petal.getBoundingClientRect();
            const cx = box.left + box.width / 2;
            const cy = box.top + box.height / 2;
            for (let i = 0; i < 18; i++) {
                sprinkle(cx, cy, { spread: 220, fall: (Math.random() - 0.5) * 220, size: 10, star: i % 3 === 0 });
            }
        });
    });
} else {
    // Hold the wing flutter still
    document.querySelector(".wings")?.pauseAnimations();
}
