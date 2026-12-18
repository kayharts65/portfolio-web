// =====================================================
//  Rose3D: a procedural 3D rose (three.js)
//
//  The rose is built from curved petal surfaces laid out in a spiral
//  (the golden angle, like a real rose), inside a ring of six larger
//  petals that are the menu. Two numbers drive everything:
//
//    z : how far you have stepped in    (0 far away, 1 up close)
//    v : how alive the rose is          (0 limp bud, 1 open bloom)
//
//  At low v the head nods on a bent stem and the outer petals hang
//  down like a closing umbrella, dried and mauve at the edges. As v
//  rises the stem straightens, the petals lift and unfurl, and the
//  dried colour gives way to velvet crimson. A crimson light burns
//  in the heart of the rose the whole time (the enchanted-rose glow).
//
//  If WebGL is not available, window.Rose3D.ok stays false and the
//  site falls back to its text menu.
// =====================================================

(function () {
    "use strict";

    const T = window.THREE;
    const canvas = document.getElementById("rose-canvas");
    const api = {
        ok: false,
        set() {}, hover() {}, pointer() {}, pause() {},
        head: { x: 0, y: 0, size: 0 },
    };
    window.Rose3D = api;
    if (!T || !canvas) return;

    let renderer;
    try {
        renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch (error) {
        return;
    }
    if (!renderer.getContext()) return;
    api.ok = true;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));
    const lerp = (a, b, k) => a + (b - a) * k;
    const smooth = (a, b, x) => { const k = clamp((x - a) / (b - a), 0, 1); return k * k * (3 - 2 * k); };

    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = T.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.95;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = T.PCFSoftShadowMap;

    const scene = new T.Scene();
    const camera = new T.PerspectiveCamera(32, 1, 0.1, 120);
    const FOV_TAN = Math.tan((32 * Math.PI) / 360);

    // ---------- seeded randomness (the rose is the same every visit) ----------
    function mulberry32(seed) {
        return function () {
            seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
            let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
            t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
            return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
        };
    }
    const rnd = mulberry32(23);

    // ---------- lights ----------
    scene.add(new T.HemisphereLight(0x8a6bd0, 0x1c0620, 0.42));

    const key = new T.DirectionalLight(0xffd0dc, 1.7);
    key.position.set(-3.2, 5.5, 4.2);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.camera.left = -2.4; key.shadow.camera.right = 2.4;
    key.shadow.camera.top = 2.4; key.shadow.camera.bottom = -2.4;
    key.shadow.camera.near = 1; key.shadow.camera.far = 14;
    key.shadow.bias = -0.0012;
    key.shadow.normalBias = 0.045;
    key.shadow.radius = 4;
    scene.add(key);

    const rim = new T.DirectionalLight(0xa860ff, 1.5);
    rim.position.set(3.6, 2.2, -4.2);
    scene.add(rim);

    // ---------- the rose head ----------
    const head = new T.Group();
    scene.add(head);

    const heart = new T.PointLight(0xff2f5e, 5, 5, 1.7);   // the light inside the rose
    heart.position.set(0, 0.28, 0);
    head.add(heart);

    // ---------- petal surfaces ----------
    const NU = 30, NW = 38;                 // grid across and along each petal
    const PER = (NU + 1) * (NW + 1);
    const GOLDEN = 137.508 * Math.PI / 180;

    const specs = [];
    const SPIRAL = 30;
    for (let i = 0; i < SPIRAL; i++) {
        const t = (i / (SPIRAL - 1)) * 0.93;
        specs.push({ t, phi: i * GOLDEN + rnd() * 0.12, menu: -1, wJ: 0.9 + rnd() * 0.2, lJ: 0.94 + rnd() * 0.12, skew: 1.2 + rnd() * 0.35, ph: rnd() * 6.28, rf: 0.6 + rnd() * 0.8 });
    }
    for (let k = 0; k < 6; k++) {            // the six menu petals, 60 degrees apart (about at the back)
        specs.push({ t: 1, phi: Math.PI - k * Math.PI / 3 + (rnd() - 0.5) * 0.05, menu: k, wJ: 1.12, lJ: 1.14, skew: 1.3, ph: rnd() * 6.28, rf: 1 });
    }

    const petals = makeBank(specs);
    const petalMaterial = new T.MeshPhysicalMaterial({
        vertexColors: true, side: T.DoubleSide, roughness: 0.52, metalness: 0,
        sheen: 1, sheenRoughness: 0.32, sheenColor: new T.Color(0xff5c86),
        emissive: new T.Color(0x6e0a28), emissiveIntensity: 0.5,
    });
    petalMaterial.shadowSide = T.DoubleSide;
    const petalMesh = new T.Mesh(petals.geometry, petalMaterial);
    petalMesh.castShadow = petalMesh.receiveShadow = true;
    petalMesh.frustumCulled = false;
    head.add(petalMesh);

    // five sepals hug the base of the flower
    const sepalSpecs = [];
    for (let i = 0; i < 5; i++) sepalSpecs.push({ t: 1, phi: i * (Math.PI * 2 / 5) + 0.3, menu: -1, sepal: true, wJ: 1, lJ: 1, skew: 1.1, ph: i, rf: 0 });
    const sepals = makeBank(sepalSpecs);
    const sepalMesh = new T.Mesh(sepals.geometry, new T.MeshStandardMaterial({ vertexColors: true, side: T.DoubleSide, roughness: 0.7 }));
    sepalMesh.frustumCulled = false;
    head.add(sepalMesh);

    function makeBank(list) {
        const positions = new Float32Array(list.length * PER * 3);
        const colors = new Float32Array(list.length * PER * 3);
        const index = [];
        for (let s = 0; s < list.length; s++) {
            const base = s * PER;
            for (let j = 0; j < NW; j++) {
                for (let i = 0; i < NU; i++) {
                    const a = base + j * (NU + 1) + i, b = a + 1, c = a + NU + 1, d = c + 1;
                    index.push(a, c, b, b, c, d);
                }
            }
        }
        const geometry = new T.BufferGeometry();
        geometry.setAttribute("position", new T.BufferAttribute(positions, 3));
        geometry.setAttribute("color", new T.BufferAttribute(colors, 3));
        geometry.setIndex(index);
        return { geometry, positions, colors, specs: list };
    }

    // ---------- petal shape ----------
    const rho = new Float32Array(NW + 1);
    const yy = new Float32Array(NW + 1);
    const tmpColor = new T.Color();
    const C = {
        deep: new T.Color(0x34051a), mid: new T.Color(0x5e0719), lip: new T.Color(0x9c1c3f),
        edge: new T.Color(0xc9476c), dried: new T.Color(0x9a4668), hover: new T.Color(0xff93b2),
        sepal: new T.Color(0x2f5a3a), sepalDry: new T.Color(0x3b3a30),
    };

    // petal outline: narrow claw at the base, widest about 60% up, rounded tip
    function outline(w, skew) { return Math.pow(Math.sin(Math.PI * Math.pow(w, skew)), 0.5); }

    function fillBank(bank, v, time, hoverOf) {
        const wilt = 1 - v;
        const { positions, colors, specs: list } = bank;
        for (let s = 0; s < list.length; s++) {
            const sp = list[s];
            const t = sp.t;
            const hov = sp.menu >= 0 ? hoverOf(sp.menu) : 0;
            let L, wid, r0, y0, th0, K, lip;

            if (sp.sepal) {
                L = 0.5; wid = 0.1; r0 = 0.2; y0 = -0.12;
                th0 = lerp(2.5, 2.0, v) + wilt * 0.15; K = -0.3; lip = 0;
            } else {
                const tp = Math.pow(t, 1.1), tk = Math.pow(t, 1.3);
                L = (0.42 + 0.8 * t) * sp.lJ * (1 - 0.1 * wilt);
                wid = (0.27 + 0.45 * t) * sp.wJ * (1 + 0.45 * wilt);
                r0 = 0.05 + 0.24 * t;
                y0 = -0.16 * t * t;
                const open0 = lerp(0.1, 0.86, tp), openK = lerp(0.12, 0.9, tk);
                const bud0 = lerp(0.04, 0.24, t), budK = lerp(-0.8, -0.42, Math.pow(t, 0.7));
                const droop0 = lerp(0, 0.12, Math.pow(t, 3)), droopK = lerp(0, 0.3, Math.pow(t, 2.4));
                th0 = lerp(bud0, open0, v) + wilt * droop0 - hov * 0.1 + Math.sin(time * 0.7 + sp.ph) * 0.02 * (0.3 + wilt);
                K = lerp(budK, openK, v) + wilt * droopK;
                lip = lerp(-0.1, 0.55, v) * t;
            }

            // centre line of the petal, as a curve in (radius, height)
            let r = r0, y = y0;
            rho[0] = r; yy[0] = y;
            const ds = L / NW;
            for (let j = 1; j <= NW; j++) {
                const w1 = (j - 0.5) / NW;
                const sm = smooth(0.74, 1, w1);
                const theta = th0 + K * Math.pow(w1, 1.3) + lip * sm * sm;
                r += Math.sin(theta) * ds;
                y += Math.cos(theta) * ds;
                if (r < 0.015) r = 0.015;
                rho[j] = r; yy[j] = y;
            }

            const base = s * PER;
            for (let j = 0; j <= NW; j++) {
                const w = j / NW;
                const half = sp.sepal ? wid * Math.sin(Math.PI * Math.pow(w, 0.7)) : wid * outline(w, sp.skew);
                const edgeFade = smooth(0.5, 1, w);
                for (let i = 0; i <= NU; i++) {
                    const u = -1 + (2 * i) / NU;
                    const q = u * half;
                    let delta = q / (rho[j] + 0.1);
                    delta = clamp(delta, -1.75, 1.75);
                    // ruffled lip and a lift at the edges
                    const ruffle = sp.rf * edgeFade * (0.022 * Math.sin(u * 4.6 + sp.ph) + 0.01 * Math.sin(u * 11 + sp.ph * 1.7 + w * 3)) * (0.35 + 0.65 * v);
                    const curl = 0.06 * edgeFade * u * u * (0.5 + t);
                    const rr = rho[j] + ruffle + curl * 0.6;
                    const yv = yy[j] - curl * 0.5;
                    const a = sp.phi + delta;
                    const p = (base + j * (NU + 1) + i) * 3;
                    positions[p] = rr * Math.sin(a);
                    positions[p + 1] = yv;
                    positions[p + 2] = rr * Math.cos(a);

                    // colour: shadowed crimson at the base, velvet in the middle, rose pink on the lip
                    if (sp.sepal) {
                        tmpColor.copy(C.sepal).lerp(C.sepalDry, wilt * 0.6).multiplyScalar(0.55 + 0.45 * w);
                    } else {
                        const au = Math.abs(u);
                        tmpColor.copy(C.deep).lerp(C.mid, smooth(0.02, 0.5, w));
                        tmpColor.lerp(C.lip, smooth(0.45, 1, w) * (0.55 + 0.35 * t));
                        tmpColor.lerp(C.edge, smooth(0.8, 1, w) * 0.4 + au * au * au * 0.18 * edgeFade);
                        tmpColor.lerp(C.lip, wilt * 0.95 * smooth(0.0, 0.7, w));
                        tmpColor.lerp(C.edge, wilt * 0.35 * smooth(0.3, 1, w));
                        tmpColor.lerp(C.dried, wilt * 0.35 * t * Math.pow(w, 0.5));
                        // velvet: fine veins running up the petal, gently stronger at the lip
                        tmpColor.multiplyScalar(1 + 0.06 * Math.sin(u * 15 + sp.ph) * smooth(0.08, 0.6, w) + 0.035 * Math.sin(u * 37 + w * 6 + sp.ph * 2) * smooth(0.2, 0.8, w));
                        if (hov > 0) tmpColor.lerp(C.hover, hov * 0.45);
                        const shade = lerp(0.56, 1, smooth(0, 0.62, w)) * lerp(0.62, 1, smooth(0, 0.85, t * 1.25)) * (1 + 0.3 * wilt);
                        tmpColor.multiplyScalar(shade * (1 + wilt * (0.16 * Math.sin(s * 2.3 + 0.7) - 0.22 * au * au * au * au)));
                    }
                    colors[p] = tmpColor.r; colors[p + 1] = tmpColor.g; colors[p + 2] = tmpColor.b;
                }
            }
        }
        bank.geometry.attributes.position.needsUpdate = true;
        bank.geometry.attributes.color.needsUpdate = true;
        bank.geometry.computeVertexNormals();
    }

    // ---------- stem, leaves, thorns ----------
    const stemMaterial = new T.MeshStandardMaterial({ color: 0x3a6a46, roughness: 0.55, emissive: 0x0d2a16, emissiveIntensity: 0.6 });
    const stemMesh = new T.Mesh(new T.BufferGeometry(), stemMaterial);
    stemMesh.frustumCulled = false;
    stemMesh.castShadow = true;
    scene.add(stemMesh);

    function leafGeometry() {
        const gu = 6, gw = 12;
        const pos = [], idx = [];
        for (let j = 0; j <= gw; j++) {
            const w = j / gw;
            const half = 0.15 * Math.pow(Math.sin(Math.PI * Math.pow(w, 0.62)), 0.8);
            for (let i = 0; i <= gu; i++) {
                const u = -1 + (2 * i) / gu;
                const serration = Math.abs(u) > 0.75 ? Math.sin(w * 46) * 0.012 : 0;
                pos.push(w * 0.95, -0.2 * w * w - 0.05 * Math.abs(u) * Math.sin(Math.PI * w), u * half + serration);
            }
        }
        for (let j = 0; j < gw; j++) for (let i = 0; i < gu; i++) {
            const a = j * (gu + 1) + i, b = a + 1, c = a + gu + 1, d = c + 1;
            idx.push(a, c, b, b, c, d);
        }
        const g = new T.BufferGeometry();
        g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
        g.setIndex(idx);
        g.computeVertexNormals();
        return g;
    }
    const leafGeo = leafGeometry();
    const leafMaterial = new T.MeshStandardMaterial({ color: 0x4a8a58, roughness: 0.5, side: T.DoubleSide, emissive: 0x0d2a16, emissiveIntensity: 0.55 });
    const leaves = [
        { at: 0.3, yaw: -0.25, scale: 1.25, flip: 1 },
        { at: 0.46, yaw: Math.PI + 0.3, scale: 1.05, flip: -1 },
    ].map((spec) => {
        const pivot = new T.Group();
        const mesh = new T.Mesh(leafGeo, leafMaterial);
        mesh.scale.setScalar(spec.scale);
        mesh.castShadow = true;
        pivot.add(mesh);
        scene.add(pivot);
        return { ...spec, pivot, mesh };
    });

    const thornGeo = new T.ConeGeometry(0.028, 0.12, 6);
    thornGeo.translate(0, 0.06, 0);
    const thorns = [0.22, 0.38, 0.55, 0.7].map((at, i) => {
        const mesh = new T.Mesh(thornGeo, stemMaterial);
        mesh.userData = { at, side: i % 2 ? 1 : -1 };
        scene.add(mesh);
        return mesh;
    });

    // ---------- state ----------
    let z = 0, v = 0.08;
    let paused = false;
    let pointerX = 0, pointerY = 0, smoothX = 0, smoothY = 0;
    let lastV = -1, lastHover = "";
    const hoverAmount = [0, 0, 0, 0, 0, 0];
    let hoverIndex = -1;
    let width = 1, height = 1;

    const pageOrder = ["about", "work", "experience", "leadership", "skills", "contact"];
    const anchors = pageOrder.map((id) => document.querySelector(`.petal-menu[data-page="${id}"]`));
    const menuLayer = document.getElementById("petal-menu");
    const stageEl = document.getElementById("home");
    const tmpV = new T.Vector3();
    const menuVertex = [];                      // vertex index of each menu petal's visual centre
    specs.forEach((sp, s) => { if (sp.menu >= 0) menuVertex[sp.menu] = s * PER + Math.round(0.8 * NW) * (NU + 1) + NU / 2; });

    api.set = function (nextZ, nextV) { z = nextZ; v = nextV; };
    api.hover = function (page) { hoverIndex = page ? pageOrder.indexOf(page) : -1; };
    api.pointer = function (nx, ny) { pointerX = nx; pointerY = ny; };
    let raf = 0;
    api.pause = function (flag) { paused = flag; if (!flag && !raf) raf = requestAnimationFrame(loop); };

    function resize() {
        width = window.innerWidth; height = window.innerHeight;
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, width < 700 ? 1.75 : 2));
        renderer.setSize(width, height, false);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
    }
    window.addEventListener("resize", resize);
    resize();

    canvas.addEventListener("webglcontextlost", (event) => {
        event.preventDefault();
        api.ok = false;
        document.documentElement.classList.add("no-webgl");
    });

    // ---------- one frame ----------
    const stemPoints = [new T.Vector3(), new T.Vector3(), new T.Vector3(), new T.Vector3(), new T.Vector3()];
    const curve = new T.CatmullRomCurve3(stemPoints);
    const tmpTangent = new T.Vector3();

    let curSink = 0;
    function updateStem(wilt) {
        const rise = Math.pow(wilt, 1.2) * 1.5;                 // the bud sits lower while it is limp
        stemPoints[0].set(0, -6.2, 0);
        // an S-shaped stem that arches over, like the enchanted rose in the fairy tale
        stemPoints[1].set(-wilt * 0.3, -4.1, 0);
        stemPoints[2].set(-wilt * 0.12, -2.3 - rise * 0.3, 0);
        stemPoints[3].set(wilt * 0.45, -0.7 - rise * 0.35, 0);
        stemPoints[4].set(wilt * 1.2, -rise * 1.05 - wilt * 0.25, 0);
        // the whole flower sinks down while it is dead and rises as it grows
        const sink = Math.pow(wilt, 1.15) * 2.1;
        curSink = sink;
        stemPoints[1].y -= sink * 0.15;
        stemPoints[2].y -= sink * 0.45;
        stemPoints[3].y -= sink * 0.8;
        stemPoints[4].y -= sink;
        curve.arcLengthDivisions = 40;
        curve.updateArcLengths();
        const old = stemMesh.geometry;
        stemMesh.geometry = new T.TubeGeometry(curve, 42, 0.05, 8, false);
        old.dispose();

        curve.getTangent(1, tmpTangent);
        head.position.copy(stemPoints[4]);
        // limp: the bud hangs straight down from the hooked stem; growing swings it back up
        const hang = Math.pow(wilt, 1.25);
        head.rotation.set(-wilt * 0.12, 0.0, lerp(Math.atan2(-tmpTangent.x, tmpTangent.y), -Math.PI, hang));

        leaves.forEach((leaf) => {
            curve.getPoint(leaf.at, tmpV);
            leaf.pivot.position.copy(tmpV);
            leaf.pivot.rotation.y = leaf.yaw;
            leaf.mesh.rotation.z = lerp(0.42, -0.5, wilt);
        });
        thorns.forEach((thorn) => {
            curve.getPoint(thorn.userData.at, tmpV);
            thorn.position.copy(tmpV);
            thorn.rotation.set(0, 0, -thorn.userData.side * 1.15);
            thorn.position.x += thorn.userData.side * 0.04;
        });
    }

    function placeCamera(time) {
        const ease = z * z * (3 - 2 * z);
        const aspect = width / height;
        const radius = 1.55;
        const dNear = Math.max(radius / (0.6 * FOV_TAN), radius / (0.94 * FOV_TAN * Math.min(aspect, 1.4)));
        const dist = lerp(dNear * 1.4, dNear, ease);
        const elevation = lerp(0.16, 0.46, ease);
        const azimuth = smoothX * 0.28 + (reduceMotion ? 0 : Math.sin(time * 0.25) * 0.04);
        const lift = smoothY * 0.12;

        head.updateMatrixWorld(true);
        const hp = head.getWorldPosition(tmpV);
        const shift = dist * FOV_TAN * lerp(0.34, -0.03, ease);        // far away: rose sits low in the frame
        const tx = hp.x * (1 - ease * 0.9), ty = hp.y + curSink * 0.62 - Math.pow(1 - v, 1.25) * 1.5 + shift, tz = hp.z;
        const el = elevation + lift;
        camera.position.set(
            tx + dist * Math.sin(azimuth) * Math.cos(el),
            ty + dist * Math.sin(el),
            tz + dist * Math.cos(azimuth) * Math.cos(el)
        );
        camera.lookAt(tx, ty, tz);
        camera.updateMatrixWorld(true);
        return dist;
    }

    function project(point) {
        tmpV.copy(point).project(camera);
        return { x: (tmpV.x * 0.5 + 0.5) * width, y: (-tmpV.y * 0.5 + 0.5) * height };
    }

    function frame(time) {
        const sec = time / 1000;
        smoothX += (pointerX - smoothX) * 0.05;
        smoothY += (pointerY - smoothY) * 0.05;

        for (let i = 0; i < 6; i++) {
            const target = i === hoverIndex ? 1 : 0;
            hoverAmount[i] += (target - hoverAmount[i]) * 0.18;
            if (Math.abs(target - hoverAmount[i]) < 0.01) hoverAmount[i] = target;
        }
        const hoverOf = (k) => hoverAmount[k];

        const wilt = 1 - v;
        updateStem(wilt);
        fillBank(petals, v, reduceMotion ? 0 : sec, hoverOf);
        fillBank(sepals, v, 0, hoverOf);

        heart.intensity = lerp(8, 6, v) * (reduceMotion ? 1 : 0.92 + 0.08 * Math.sin(sec * 1.7));
        petalMaterial.emissiveIntensity = lerp(0.7, 0.16, v);

        const dist = placeCamera(sec);
        key.target.position.copy(head.position);
        key.target.updateMatrixWorld();
        key.position.set(head.position.x - 3.2, head.position.y + 5.5, head.position.z + 4.2);
        renderer.render(scene, camera);

        // where is the rose on screen? (the halo, falling petals and menu follow it)
        const pxPerUnit = (height / 2) / (dist * FOV_TAN);
        const hp = project(head.localToWorld(tmpV.set(0, 0.35, 0).clone()));
        api.head.x = hp.x; api.head.y = hp.y; api.head.size = pxPerUnit * 1.5;
        stageEl.style.setProperty("--hx", hp.x.toFixed(1) + "px");
        stageEl.style.setProperty("--hy", hp.y.toFixed(1) + "px");
        stageEl.style.setProperty("--hs", (pxPerUnit * 1.5).toFixed(1) + "px");

        if (stageEl.dataset.state === "bloomed" && menuLayer) {
            menuLayer.style.setProperty("--pd", (pxPerUnit * 0.95).toFixed(1) + "px");
            const arr = petals.geometry.attributes.position.array;
            for (let k = 0; k < 6; k++) {
                const a = anchors[k];
                if (!a) continue;
                const idx = menuVertex[k] * 3;
                tmpV.set(arr[idx], arr[idx + 1], arr[idx + 2]);
                head.localToWorld(tmpV);
                const p = project(tmpV);
                a.style.transform = `translate(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px) translate(-50%, -50%)`;
            }
        }
    }

    function loop(time) {
        raf = 0;
        if (paused || !api.ok) return;
        frame(time === undefined ? performance.now() : time);
        raf = requestAnimationFrame(loop);
    }
    raf = requestAnimationFrame(loop);
    api.frame = frame;
})();
