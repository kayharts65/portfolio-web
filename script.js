// =====================================================
//  Kayloni Hartsfield: Portfolio scripts
//  Everything here is an enhancement: the site still
//  works and all content is readable without JavaScript.
// =====================================================

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;


// ---------- 1. Reveal sections as they scroll into view ----------

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.08 });

    revealElements.forEach((element) => observer.observe(element));
} else {
    revealElements.forEach((element) => element.classList.add("visible"));
}


// ---------- 2. Mobile navigation menu ----------

const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.getElementById("site-nav");

function setMenu(open) {
    navToggle.setAttribute("aria-expanded", String(open));
    siteNav.classList.toggle("is-open", open);
}

navToggle.addEventListener("click", () => {
    setMenu(navToggle.getAttribute("aria-expanded") !== "true");
});

// Close the menu after choosing a link, or when Escape is pressed
siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenu(false));
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && siteNav.classList.contains("is-open")) {
        setMenu(false);
        navToggle.focus();
    }
});


// ---------- 3. Highlight the current section in the nav ----------

const navLinks = [...siteNav.querySelectorAll('a[href^="#"]')];
const trackedSections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

if ("IntersectionObserver" in window) {
    const navObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            navLinks.forEach((link) => {
                const isCurrent = link.getAttribute("href") === "#" + entry.target.id;
                if (isCurrent) link.setAttribute("aria-current", "true");
                else link.removeAttribute("aria-current");
            });
        });
    }, { rootMargin: "-45% 0px -50% 0px" });

    trackedSections.forEach((section) => navObserver.observe(section));
}


// ---------- 4. Project filters ----------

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

        const label = filter === "all" ? "all" : button.textContent.trim();
        filterStatus.textContent = filter === "all"
            ? `Showing all ${shown} projects`
            : `Showing ${shown} ${label} project${shown === 1 ? "" : "s"}`;
    });
});


// ---------- 5. Copy email button ----------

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


// ---------- 6. Keep the footer year current ----------

document.getElementById("year").textContent = new Date().getFullYear();
