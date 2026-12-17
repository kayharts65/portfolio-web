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
