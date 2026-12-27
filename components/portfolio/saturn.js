import React, { useEffect, useRef } from 'react';

// Saturn, stars and a comet behind the page. Saturn follows the scroll in three legs:
// intro > projects, projects > hobbies, hobbies > footer.
const legs = [
    { p: [2, 0, 0], r: [0, 0, .5], s: 1 },
    { p: [-2, 0, 0], r: [0, Math.PI * .3, 0], s: 1 },
    { p: [1.5, -.5, 0], r: [0, Math.PI * .6, 0], s: .7 },
    { p: [0, -3, 0], r: [0, 0, 0], s: .6 },
];
const mix = (a, b, t) => a + (b - a) * t;

function planetArt() {
    const c = document.createElement("canvas"); c.width = 1024; c.height = 512;
    const x = c.getContext("2d"), g = x.createLinearGradient(0, 0, 0, 512);
    [[0, "#e8d4a5"], [.2, "#d4c090"], [.4, "#f0e0c0"], [.5, "#e8d4a5"], [.6, "#f0e0c0"], [.8, "#d4c090"], [1, "#e8d4a5"]].forEach(s => g.addColorStop(...s));
    x.fillStyle = g; x.fillRect(0, 0, 1024, 512);
    for (let i = 0; i < 50; i++) {
        x.fillStyle = `rgba(139,119,101,${Math.random() * .3})`;
        x.fillRect(0, Math.random() * 512, 1024, 5 + Math.random() * 20);
    }
    return c;
}

function ringArt() {
    const c = document.createElement("canvas"); c.width = c.height = 512;
    const x = c.getContext("2d"), g = x.createRadialGradient(256, 256, 100, 256, 256, 256);
    [[0, "220,210,180,0"], [.3, "220,210,180,.7"], [.5, "230,220,190,.9"], [.7, "220,210,180,.6"], [1, "220,210,180,0"]].forEach(([a, b]) => g.addColorStop(a, `rgba(${b})`));
    x.fillStyle = g; x.fillRect(0, 0, 512, 512);
    return c;
}

export default function Saturn({ scroller }) {
    const ref = useRef(null);
    useEffect(() => {
        let stop = () => { }, dead = false;
        import('three').then(T => {
            if (dead) return;
            const box = ref.current, el = scroller.current;
            const small = window.innerWidth < 768;
            const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            let gl;
            try { gl = new T.WebGLRenderer({ canvas: box, alpha: true, antialias: true }); } catch (e) { return; }
            gl.setPixelRatio(Math.min(window.devicePixelRatio, small ? 1.5 : 2));
            const scene = new T.Scene(), cam = new T.PerspectiveCamera(75, 1, .1, 1000);
            cam.position.z = 12;

            const saturn = new T.Group();
            const seg = small ? 36 : 64;
            const map = new T.CanvasTexture(planetArt()); map.colorSpace = T.SRGBColorSpace;
            const ball = new T.Mesh(new T.SphereGeometry(1.5, seg, seg), new T.MeshPhongMaterial({ map, bumpMap: map, bumpScale: .05, specular: "#333333", shininess: 5 }));
            const rmap = new T.CanvasTexture(ringArt()); rmap.colorSpace = T.SRGBColorSpace;
            const ring = (a, b, opacity) => {
                const m = new T.Mesh(new T.RingGeometry(a, b, small ? 42 : 64), new T.MeshBasicMaterial({ map: rmap, transparent: true, opacity, side: T.DoubleSide, depthWrite: false }));
                m.rotation.x = Math.PI / 2;
                return m;
            };
            const inner = ring(2.5, 4, .9), outer = ring(4, 5.5, .7);
            saturn.add(ball, inner, outer);
            scene.add(saturn);

            const field = (n, size, color, opacity, deep) => {
                const p = new Float32Array(n * 3);
                for (let i = 0; i < n; i++) { p[i * 3] = (Math.random() - .5) * 120; p[i * 3 + 1] = (Math.random() - .5) * 120; p[i * 3 + 2] = -Math.random() * deep; }
                const g = new T.BufferGeometry(); g.setAttribute("position", new T.BufferAttribute(p, 3));
                const s = new T.Points(g, new T.PointsMaterial({ size, color, opacity, transparent: true }));
                scene.add(s); return s;
            };
            const near = field(small ? 340 : 760, small ? .085 : .11, "#ffffff", .6, 120);
            const far = field(small ? 140 : 300, small ? .11 : .16, "#b8d4ff", .2, 170);

            scene.add(new T.AmbientLight("#ffffff", .4 * Math.PI));
            const sun = new T.DirectionalLight("#ffffff", Math.PI); sun.position.set(10, 10, 5); scene.add(sun);
            const glow = new T.PointLight("#7317cf", 40, 20, 1); glow.position.set(5, 5, 5); scene.add(glow);

            // comet with a fading tail
            const tail = 26, cp = new Float32Array(tail * 3), cc = new Float32Array(tail * 3);
            for (let i = 0; i < tail; i++) { const k = (1 - i / tail) ** 2; cc.set([.7 * k, .85 * k, k], i * 3); }
            const cg = new T.BufferGeometry();
            cg.setAttribute("position", new T.BufferAttribute(cp, 3)); cg.setAttribute("color", new T.BufferAttribute(cc, 3));
            const comet = new T.Group();
            const head = new T.Mesh(new T.SphereGeometry(.08, 12, 12), new T.MeshBasicMaterial({ color: "#d6ebff" }));
            const trail = new T.Points(cg, new T.PointsMaterial({ size: .16, vertexColors: true, transparent: true, blending: T.AdditiveBlending, depthWrite: false }));
            trail.frustumCulled = false;
            comet.add(head, trail); comet.visible = false; if (!small && !still) scene.add(comet);

            const size = () => {
                const w = box.parentElement.clientWidth, h = box.parentElement.clientHeight;
                gl.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix();
            };
            const ro = new ResizeObserver(size); ro.observe(box.parentElement); size();

            // where each leg ends, measured from the real sections
            const goal = () => {
                const y = el.scrollTop, end = Math.max(el.scrollHeight - el.clientHeight, 1);
                const top = id => { const s = el.querySelector(id); return s ? s.offsetTop : end; };
                const m = [0, Math.min(top("#projects"), end), Math.min(top("#hobbies"), end), end];
                for (let i = 0; i < 3; i++) if (y <= m[i + 1]) return i + (y - m[i]) / Math.max(m[i + 1] - m[i], 1);
                return 3;
            };
            const mouse = { x: 0, y: 0 };
            const move = e => { mouse.x = e.clientX / window.innerWidth * 2 - 1; mouse.y = e.clientY / window.innerHeight * 2 - 1; };
            window.addEventListener("pointermove", move);

            let raf, last = performance.now(), cur = goal(), time = 0;
            const frame = now => {
                raf = requestAnimationFrame(frame);
                const dt = Math.min((now - last) / 1000, .1); last = now; time += dt;
                const f = dt * 60; // the speeds below are per frame at 60 fps
                cur += (goal() - cur) * (still ? 1 : 1 - Math.exp(-dt / (small ? .16 : .5)));
                const i = Math.min(Math.floor(cur), 2), t = cur - i, a = legs[i], b = legs[i + 1];
                saturn.position.set(...a.p.map((v, j) => mix(v, b.p[j], t)));
                saturn.rotation.set(...a.r.map((v, j) => mix(v, b.r[j], t)));
                saturn.scale.setScalar(mix(a.s, b.s, t));
                if (!still) {
                    ball.rotation.y += (small ? .0011 : .002) * f;
                    inner.rotation.z += .0009 * f;
                    near.rotation.y += .00015 * f; far.rotation.y -= .0001 * f;
                    near.rotation.x = mouse.y * .022; far.rotation.x = mouse.y * .014;
                    glow.intensity = 40 * (1 + Math.sin(time * 1.5) * .12);
                    const e = 1 - Math.pow(1 - .035, f);
                    cam.position.x += (mouse.x * (small ? .35 : .7) - cam.position.x) * e;
                    cam.position.y += (-mouse.y * (small ? .15 : .35) - cam.position.y) * e;
                    const c = ((time + 1.5) % 5) / 1.05;
                    comet.visible = c < 1.25;
                    const at = k => [mix(-17, 17, k), mix(9, -5, k), -4];
                    head.position.set(...at(c));
                    for (let j = 0; j < tail; j++) cp.set(at(c - j * .009), j * 3);
                    cg.attributes.position.needsUpdate = true;
                }
                gl.render(scene, cam);
            };
            raf = requestAnimationFrame(frame);
            stop = () => {
                cancelAnimationFrame(raf); ro.disconnect(); window.removeEventListener("pointermove", move);
                scene.traverse(o => { o.geometry && o.geometry.dispose(); o.material && o.material.dispose(); });
                map.dispose(); rmap.dispose(); gl.dispose(); gl.forceContextLoss();
            };
        });
        return () => { dead = true; stop(); };
    }, []);
    return <canvas ref={ref} className="pf-space" aria-hidden="true" />;
}
