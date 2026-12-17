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


// ---------- 6. Lo-fi player ----------
// All music is generated live with the Web Audio API: soft jazzy chords,
// a gentle melody with echo, a quiet beat, and vinyl crackle. No audio files,
// nothing to license, and it only starts when the visitor presses play.

const TRACKS = [
    {   // Fmaj7 – Em7 – Dm7 – Cmaj7
        name: "Petals & Pixels",
        bpm: 72,
        chords: [[53, 57, 60, 64], [52, 55, 59, 62], [50, 53, 57, 60], [48, 52, 55, 59]],
    },
    {   // Am7 – Dm9 – G7 – Cmaj7
        name: "Late Night Commit",
        bpm: 68,
        chords: [[45, 57, 60, 64, 67], [50, 57, 60, 64, 65], [43, 55, 59, 62, 65], [48, 55, 59, 64]],
    },
    {   // Ebmaj7 – Cm7 – Abmaj7 – Bb6
        name: "Wisteria Rain",
        bpm: 64,
        chords: [[51, 55, 58, 62], [48, 51, 55, 58], [44, 56, 60, 63, 67], [46, 53, 55, 58, 62]],
    },
];

const midiToHz = (m) => 440 * Math.pow(2, (m - 69) / 12);

class LofiRadio {
    constructor() {
        this.ctx = null;
        this.trackIndex = 0;
        this.beat = 0;
        this.nextBeatTime = 0;
        this.timer = null;
        this.volume = 0.55;
    }

    // Build the audio graph the first time play is pressed (browsers require a click first)
    init() {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        this.ctx = new AudioCtx();
        const ctx = this.ctx;

        this.master = ctx.createGain();
        this.master.gain.value = this.volume * 0.6;

        // Warm, "tape-y" tone: cut the highs, gently compress
        this.tone = ctx.createBiquadFilter();
        this.tone.type = "lowpass";
        this.tone.frequency.value = 2200;
        this.comp = ctx.createDynamicsCompressor();
        this.tone.connect(this.comp).connect(this.master).connect(ctx.destination);

        // Echo for the melody
        this.delay = ctx.createDelay(1);
        this.delay.delayTime.value = 0.42;
        const feedback = ctx.createGain();
        feedback.gain.value = 0.32;
        this.delay.connect(feedback).connect(this.delay);
        this.delay.connect(this.tone);

        this.noise = this.makeNoiseBuffer();
        this.startCrackle();
    }

    makeNoiseBuffer() {
        const len = this.ctx.sampleRate * 2;
        const buffer = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
        return buffer;
    }

    // Vinyl crackle: quiet hiss plus random little pops
    startCrackle() {
        const ctx = this.ctx;
        const hiss = ctx.createBufferSource();
        hiss.buffer = this.noise;
        hiss.loop = true;
        const hissFilter = ctx.createBiquadFilter();
        hissFilter.type = "bandpass";
        hissFilter.frequency.value = 3000;
        const hissGain = ctx.createGain();
        hissGain.gain.value = 0.012;
        hiss.connect(hissFilter).connect(hissGain).connect(this.master);
        hiss.start();

        const len = ctx.sampleRate * 3;
        const popBuffer = ctx.createBuffer(1, len, ctx.sampleRate);
        const pops = popBuffer.getChannelData(0);
        for (let i = 0; i < len; i++) pops[i] = Math.random() < 0.0004 ? (Math.random() * 2 - 1) * 0.6 : 0;
        const popSource = ctx.createBufferSource();
        popSource.buffer = popBuffer;
        popSource.loop = true;
        const popGain = ctx.createGain();
        popGain.gain.value = 0.18;
        popSource.connect(popGain).connect(this.master);
        popSource.start();
    }

    pad(notes, time, length) {
        const ctx = this.ctx;
        notes.forEach((note, i) => {
            ["triangle", "sine"].forEach((type, j) => {
                const osc = ctx.createOscillator();
                osc.type = type;
                osc.frequency.value = midiToHz(note);
                osc.detune.value = j ? 6 : -6;
                const g = ctx.createGain();
                const peak = (i === 0 ? 0.07 : 0.045) / (j + 1);
                g.gain.setValueAtTime(0, time);
                g.gain.linearRampToValueAtTime(peak, time + 0.08);
                g.gain.exponentialRampToValueAtTime(peak * 0.5, time + length * 0.6);
                g.gain.exponentialRampToValueAtTime(0.0001, time + length);
                osc.connect(g).connect(this.tone);
                osc.start(time);
                osc.stop(time + length + 0.05);
            });
        });
    }

    pluck(note, time) {
        const ctx = this.ctx;
        const osc = ctx.createOscillator();
        osc.type = "sine";
        osc.frequency.value = midiToHz(note);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, time);
        g.gain.exponentialRampToValueAtTime(0.09, time + 0.01);
        g.gain.exponentialRampToValueAtTime(0.0001, time + 0.9);
        osc.connect(g);
        g.connect(this.tone);
        g.connect(this.delay);
        osc.start(time);
        osc.stop(time + 1);
    }

    kick(time) {
        const ctx = this.ctx;
        const osc = ctx.createOscillator();
        osc.frequency.setValueAtTime(110, time);
        osc.frequency.exponentialRampToValueAtTime(42, time + 0.18);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.32, time);
        g.gain.exponentialRampToValueAtTime(0.0001, time + 0.3);
        osc.connect(g).connect(this.tone);
        osc.start(time);
        osc.stop(time + 0.32);
    }

    hat(time, level = 0.05) {
        const ctx = this.ctx;
        const src = ctx.createBufferSource();
        src.buffer = this.noise;
        const hp = ctx.createBiquadFilter();
        hp.type = "highpass";
        hp.frequency.value = 7000;
        const g = ctx.createGain();
        g.gain.setValueAtTime(level, time);
        g.gain.exponentialRampToValueAtTime(0.0001, time + 0.05);
        src.connect(hp).connect(g).connect(this.master);
        src.start(time, Math.random());
        src.stop(time + 0.06);
    }

    // Schedule a little ahead of time so playback stays smooth
    schedule() {
        const track = TRACKS[this.trackIndex];
        const beatLen = 60 / track.bpm;

        while (this.nextBeatTime < this.ctx.currentTime + 0.2) {
            const t = this.nextBeatTime;
            const beatInBar = this.beat % 4;
            const bar = Math.floor(this.beat / 4) % track.chords.length;
            const chord = track.chords[bar];

            if (beatInBar === 0) this.pad(chord, t, beatLen * 4);
            if (beatInBar === 0 || beatInBar === 2) this.kick(t + (beatInBar === 2 ? beatLen * 0.5 : 0));
            this.hat(t + beatLen * 0.5);          // swung off-beat hat
            if (beatInBar === 1 || beatInBar === 3) this.hat(t, 0.03);

            // Gentle melody from the chord, an octave up, with some rests
            if (Math.random() < 0.5) {
                const note = chord[1 + Math.floor(Math.random() * (chord.length - 1))] + 12;
                this.pluck(note, t + (Math.random() < 0.3 ? beatLen * 0.5 : 0));
            }

            this.nextBeatTime += beatLen;
            this.beat++;
        }
    }

    async play() {
        if (!this.ctx) this.init();
        await this.ctx.resume();
        this.nextBeatTime = this.ctx.currentTime + 0.1;
        clearInterval(this.timer);
        this.timer = setInterval(() => this.schedule(), 50);
    }

    pause() {
        clearInterval(this.timer);
        if (this.ctx) this.ctx.suspend();
    }

    next() {
        this.trackIndex = (this.trackIndex + 1) % TRACKS.length;
        this.beat = 0;
        if (this.ctx) this.nextBeatTime = this.ctx.currentTime + 0.3;
        return TRACKS[this.trackIndex].name;
    }

    setVolume(v) {
        this.volume = v;
        if (this.master) this.master.gain.setTargetAtTime(v * 0.6, this.ctx.currentTime, 0.05);
    }
}

const player = document.querySelector(".player");

if (player && (window.AudioContext || window.webkitAudioContext)) {
    const radio = new LofiRadio();
    const playBtn = document.getElementById("play-btn");
    const nextBtn = document.getElementById("next-btn");
    const volume = document.getElementById("volume");
    const trackName = document.getElementById("track-name");
    let playing = false;

    playBtn.addEventListener("click", async () => {
        playing = !playing;
        if (playing) await radio.play();
        else radio.pause();
        player.classList.toggle("is-playing", playing);
        playBtn.setAttribute("aria-label", playing ? "Pause music" : "Play lo-fi music");
    });

    nextBtn.addEventListener("click", () => {
        trackName.textContent = radio.next();
    });

    volume.addEventListener("input", () => radio.setVolume(volume.value / 100));
} else if (player) {
    player.hidden = true; // Very old browser: no Web Audio
}
