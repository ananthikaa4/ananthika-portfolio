// Two short 3D films, drawn live. Each builder returns { len, update(t, clock) }: t is the place in
// the film; clock is real time, for flames and steam, so they don't jump when the film loops.
import * as T from 'three';

const TAU = Math.PI * 2;
const lim = (x, a = 0, b = 1) => Math.min(Math.max(x, a), b);
const ss = (a, b, t) => { const x = lim((t - a) / (b - a)); return x * x * (3 - 2 * x); };
const mix = (a, b, t) => a + (b - a) * t;
const drop = (t0, h, t, g = 14) => { // falls from h, lands with two small bounces
    const f = Math.sqrt(2 * h / g); let x = t - t0;
    if (x < 0) return h;
    if (x < f) return h - g * x * x / 2;
    x -= f;
    for (const v of [2, .9]) { const d = 2 * v / g; if (x < d) return v * x - g * x * x / 2; x -= d; }
    return 0;
};
const rnd = s => { let a = s; return () => { a = (a * 16807) % 2147483647; return a / 2147483647; }; };
const mat = (color, roughness = .6, more = {}) => new T.MeshPhysicalMaterial({ color, roughness, ...more });
const lathe = (pts, seg = 72, a = 0, l = TAU) => new T.LatheGeometry(pts.map(p => new T.Vector2(...p)), seg, a, l);
const mesh = (g, m, parent, shadow = true) => { const o = new T.Mesh(g, m); o.castShadow = o.receiveShadow = shadow; parent && parent.add(o); return o; };

function table(scene) {
    const c = document.createElement("canvas"); c.width = c.height = 512;
    const x = c.getContext("2d"), r = rnd(7);
    x.fillStyle = "#7a5236"; x.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 260; i++) { x.fillStyle = `rgba(${r() > .5 ? "40,20,8" : "190,140,95"},${r() * .12})`; x.fillRect(0, r() * 512, 512, 1 + r() * 4); }
    const map = new T.CanvasTexture(c); map.colorSpace = T.SRGBColorSpace;
    const top = mesh(new T.CylinderGeometry(4.6, 4.6, .18, 96), [mat("#4d3220"), mat("#ffffff", .55, { map }), mat("#4d3220")], scene);
    top.position.y = -.09;
    return top;
}

function puffs(scene, n, size) {
    const c = document.createElement("canvas"); c.width = c.height = 128;
    const x = c.getContext("2d"), g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, "rgba(255,255,255,.55)"); g.addColorStop(.5, "rgba(255,255,255,.18)"); g.addColorStop(1, "rgba(255,255,255,0)");
    x.fillStyle = g; x.fillRect(0, 0, 128, 128);
    const map = new T.CanvasTexture(c), r = rnd(31);
    const list = Array.from({ length: n }, () => { const m = new T.Sprite(new T.SpriteMaterial({ map, transparent: true, depthWrite: false })); m.q = [r() * TAU, r(), .5 + r()]; scene.add(m); return m; });
    return (t, amount, y, spread, rise) => list.forEach(m => {
        const [a, p, s] = m.q, k = (t * .4 * s + p) % 1;
        m.visible = amount > .01;
        m.position.set(Math.cos(a + k) * spread * (.3 + k), y + k * rise, Math.sin(a) * spread * (.3 + k));
        m.scale.setScalar(size * (.7 + k * 1.6));
        m.material.opacity = amount * Math.sin(k * Math.PI) * .55;
    });
}

export function bake(scene) {
    table(scene);
    const r = rnd(42);
    const steel = mat("#d9dde2", .22, { metalness: .9, side: T.DoubleSide });

    // bowl, with its contents
    const bowl = new T.Group(); scene.add(bowl);
    mesh(lathe([[0, 0], [.6, 0], [.74, .06], [1.24, .56], [1.5, 1.14], [1.58, 1.18], [1.5, 1.2], [1.18, .6], [.68, .14], [0, .12]]), mat("#f4efe6", .25, { clearcoat: .7, side: T.DoubleSide }), bowl);
    const mix1 = mesh(new T.CylinderGeometry(1, .8, .16, 56), mat("#fbf6ea", .75), bowl);
    const tongue = mesh(new T.SphereGeometry(1, 28, 18), mat("#f3dc9c", .4, { clearcoat: .5 }), bowl); tongue.scale.set(.62, .05, .2); tongue.position.set(1, .82, 0); tongue.rotation.z = .92;
    const mound = mesh(new T.ConeGeometry(.85, .55, 40), mat("#fdfaf2", 1), bowl);
    const yolks = [[-.3, .2], [.35, .28]].map(([x, z]) => { const y = mesh(new T.SphereGeometry(.2, 24, 16), mat("#ffab1a", .18, { clearcoat: 1 }), bowl); y.position.set(x, .62, z); return y; });
    const butter = mesh(new T.BoxGeometry(.46, .28, .34), mat("#ffe08a", .4), scene);
    const eggs = [0, 1].map(() => { const g = new T.SphereGeometry(.24, 28, 20); g.scale(1, 1.3, 1); return mesh(g, mat("#e2b48c", .5), scene); });

    // flour in the air, and the share that misses the bowl
    const cnt = 420, fp = new Float32Array(cnt * 3), fg = new T.BufferGeometry();
    fg.setAttribute("position", new T.BufferAttribute(fp, 3));
    const dust = new T.Points(fg, new T.PointsMaterial({ size: .045, color: "#fffdf6", transparent: true, opacity: .9 })); dust.frustumCulled = false; scene.add(dust);
    const fq = Array.from({ length: cnt }, (_, i) => { const a = r() * TAU, m = i % 4 === 0; return [Math.cos(a) * (m ? 1.7 + r() * 1.3 : r() * .8), Math.sin(a) * (m ? 1.7 + r() * 1.1 : r() * .8), r() * 1.4, m ? .02 : .6]; });

    // whisk
    const whisk = new T.Group(); scene.add(whisk);
    const grip = mesh(new T.CapsuleGeometry(.1, 1.1, 8, 20), mat("#2b2b30", .4), whisk); grip.position.y = 1.75;
    for (let i = 0; i < 5; i++) { const g = new T.TorusGeometry(.3, .014, 8, 44); g.scale(1, 1.9, 1); const w = mesh(g, steel, whisk); w.position.y = .6; w.rotation.y = i * Math.PI / 5; }

    // tin and batter
    const tin = new T.Group(); scene.add(tin);
    mesh(new T.CylinderGeometry(1.14, 1.08, .8, 64, 1, true).translate(0, .4, 0), steel, tin);
    mesh(new T.TorusGeometry(1.14, .03, 10, 64).rotateX(Math.PI / 2).translate(0, .8, 0), steel, tin);
    const stream = mesh(new T.CylinderGeometry(.09, .06, 1, 18), mat("#f3dc9c", .3, { clearcoat: .6 }), scene);

    // sponge: two layers with a domed top
    const raw = new T.Color("#f3dc9c"), gold = new T.Color("#c98238");
    const dome = R => lathe([[0, 0], [R - .03, 0], [R, .04], [R, .8], [R - .06, .9], [R - .3, .98], [R * .4, 1.05], [0, 1.07]]);
    const s1 = mesh(dome(1.06), mat("#f3dc9c", .85), scene), s2 = mesh(dome(1.02), mat("#c98238", .85), scene);

    // oven
    const oven = new T.Group(); scene.add(oven);
    const red = mat("#b3342a", .32, { clearcoat: .8 }), dark = mat("#17120f", .8);
    const box = (w, h, d, x, y, z, m) => { const b = mesh(new T.BoxGeometry(w, h, d), m, oven); b.position.set(x, y, z); return b; };
    box(3.7, .14, 2.9, 0, .07, 0, dark); box(3.7, .2, 2.9, 0, 2.6, 0, red); box(.22, 2.6, 2.9, -1.85, 1.3, 0, red); box(.22, 2.6, 2.9, 1.85, 1.3, 0, red); box(3.7, 2.6, .12, 0, 1.3, -1.4, dark);
    box(3.92, .56, .16, 0, 2.94, 1.38, red); box(3.7, .24, .1, 0, .12, 1.42, red);
    [-1.45, -.95, .95, 1.45].forEach(x => { const k = mesh(new T.CylinderGeometry(.14, .16, .14, 28).rotateX(Math.PI / 2), steel, oven); k.position.set(x, 2.94, 1.52); });
    const led = box(1, .28, .03, 0, 2.94, 1.48, new T.MeshBasicMaterial({ color: "#ff8a2a" }));
    box(3.4, 2.24, .03, 0, 1.36, 1.44, new T.MeshPhysicalMaterial({ color: "#ffb070", transparent: true, opacity: .13, roughness: .05, clearcoat: 1, depthWrite: false })).castShadow = false;
    const bar = mesh(new T.CapsuleGeometry(.05, 2.7, 6, 14).rotateZ(Math.PI / 2), steel, oven); bar.position.set(0, 2.4, 1.6);
    const heat = [-.7, 0, .7].map(z => { const h = mesh(new T.CapsuleGeometry(.035, 2.9, 6, 12).rotateZ(Math.PI / 2), new T.MeshBasicMaterial({ color: "#ff5a1c" }), oven, false); h.position.set(0, 2.4, z); return h; });
    const fire = new T.PointLight("#ff8a3a", 0, 7, 1.4); fire.position.set(0, 2, .3); oven.add(fire);

    // finished cake: the main part and the slice that leaves
    const plate = mesh(lathe([[0, 0], [.9, 0], [1.5, .1], [1.72, .2], [1.72, .23], [1.45, .15], [0, .09]]), mat("#f7f5f0", .18, { clearcoat: 1, side: T.DoubleSide }), scene);
    const cut = .72, clip = new T.Plane(new T.Vector3(0, 1, 0), 0);
    const cream = mat("#fff3e6", .42, { clearcoat: .25, side: T.DoubleSide, clippingPlanes: [clip] });
    const choc = mat("#3a1c10", .16, { clearcoat: 1, side: T.DoubleSide });
    const H = 1.98, R = 1.16;
    const glaze = (a, l, seg) => { // a poured top with drips of different lengths
        const pos = [], idx = [], prof = [[0, H + .05], [R * .7, H + .055], [R - .03, H + .045], [R + .035, H - .02], [R + .05, H - .1], [R + .045, H - .2]];
        const drip = f => .1 + .34 * Math.max(0, Math.sin(f * 9 + 1)) ** 3 + .2 * Math.max(0, Math.sin(f * 14 + 2.4)) ** 4;
        for (let i = 0; i <= seg; i++) {
            const f = a + l * i / seg, d = drip(f);
            [...prof, [R + .05, H - .2 - d * .8], [R + .02, H - .2 - d]].forEach(([q, y]) => pos.push(Math.sin(f) * q, y, Math.cos(f) * q));
        }
        const w = prof.length + 2;
        for (let i = 0; i < seg; i++) for (let j = 0; j < w - 1; j++) { const p = i * w + j; idx.push(p, p + 1, p + w, p + 1, p + w + 1, p + w); }
        const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
    };
    const fc = document.createElement("canvas"); fc.width = 256; fc.height = 400;
    const x = fc.getContext("2d");
    x.fillStyle = "#fff3e6"; x.fillRect(0, 0, 256, 400);
    [[22, 172], [214, 172]].forEach(([y, h]) => { x.fillStyle = "#d9a35c"; x.fillRect(0, y, 236, h); for (let i = 0; i < 420; i++) { x.fillStyle = `rgba(${r() > .5 ? "120,70,25" : "255,225,165"},.28)`; x.beginPath(); x.arc(r() * 236, y + 5 + r() * (h - 10), 1 + r() * 2.4, 0, 7); x.fill(); } });
    x.fillStyle = "#c4304a"; x.fillRect(0, 199, 236, 8);
    const faceMap = new T.CanvasTexture(fc); faceMap.colorSpace = T.SRGBColorSpace;
    const face = (f, parent) => { const p = mesh(new T.PlaneGeometry(R, H).translate(R / 2, H / 2, 0), mat("#ffffff", .85, { map: faceMap, side: T.DoubleSide }), parent); p.rotation.y = f - Math.PI / 2; return p; };
    const part = (a, l, seg) => {
        const g = new T.Group(); scene.add(g);
        mesh(lathe([[0, H], [R - .08, H], [R - .02, H - .02], [R, H - .08], [R, .02], [0, .02]], seg, a, l), cream, g);
        g.top = mesh(glaze(a, l, seg), choc, g);
        g.faces = [face(a, g), face(a + l, g)];
        return g;
    };
    const A = .25, slice = part(A, cut, 18), cake = part(A + cut, TAU - cut, 110);
    const berries = Array.from({ length: 8 }, (_, i) => {
        const b = new T.Group(); scene.add(b);
        mesh(new T.SphereGeometry(.17, 28, 20), mat("#c4122f", .12, { clearcoat: 1 }), b);
        const s = mesh(new T.TubeGeometry(new T.QuadraticBezierCurve3(new T.Vector3(0, .15, 0), new T.Vector3(.02, .36, 0), new T.Vector3(.14, .5, 0)), 12, .013, 6), mat("#5b7a2c"), b); s.castShadow = false;
        b.f = A + cut / 2 + i * TAU / 8;
        return b;
    });
    const spr = new T.InstancedMesh(new T.CapsuleGeometry(.016, .07, 3, 8), mat("#ffffff", .4), 90); scene.add(spr); spr.castShadow = true;
    const cols = ["#ff7a9c", "#ffd166", "#7bdff2", "#ffffff", "#b8f2a0"];
    const sq = Array.from({ length: 90 }, (_, i) => { spr.setColorAt(i, new T.Color(cols[i % 5])); const f = A + cut + .12 + r() * (TAU - cut - .24); return [f, .12 + r() * .6, r() * TAU, r()]; });
    const steam = puffs(scene, 20, 1), dm = new T.Object3D(), c = new T.Color();

    const update = (t, clock) => {
        // mixing
        const wet = ss(3, 5, t), pour = ss(6.1, 7.7, t), lift = ss(5.2, 6, t), gone = ss(7.8, 8.6, t);
        const shake = t > 3 && t < 5 ? Math.sin(t * 40) * .012 : 0;
        bowl.visible = t < 8.6;
        bowl.position.set(mix(0, -1.95, lift) - gone * 7 + shake, lift * 2.75 + gone * 1.5, 0);
        bowl.rotation.z = -lift * .3 - ss(6, 6.6, t) * .95;
        tongue.visible = t > 6.3 && t < 7.6; tongue.scale.x = .62 * ss(6.3, 6.6, t) + .01;
        const fill = ss(.5, 2, t), lv = mix(.24, .52, fill) + wet * .14;
        mix1.position.y = lv; mix1.scale.set(mix(.8, 1.2, lim((lv - .24) / .42)), 1, mix(.8, 1.2, lim((lv - .24) / .42)));
        mix1.material.color.copy(c.set("#fbf6ea").lerp(raw, wet)); mix1.visible = t > .5 && pour < .85;
        mix1.scale.multiplyScalar(1 - pour * .45);
        mound.visible = t > .5 && wet < 1; mound.scale.set(fill, Math.max(fill * (1 - wet), .001), fill); mound.position.y = lv + .27 * fill * (1 - wet);
        dust.visible = t < 6.5;
        fq.forEach(([a, b, d, y], i) => { const k = t - .3 - d; fp[i * 3] = a; fp[i * 3 + 1] = k < 0 ? 9 : Math.max(4.2 - 5.5 * k * k, y); fp[i * 3 + 2] = b; if (y > .1 && t > 3) fp[i * 3 + 1] = -5; });
        fg.attributes.position.needsUpdate = true;
        eggs.forEach((e, i) => { const y = drop(1.5 + i * .4, 3.6, t, 16); e.visible = t > 1.5 + i * .4 && y > .75 && t < 3; e.position.set(i ? .35 : -.3, y + .1, i ? .28 : .2); e.rotation.z = t * 5; yolks[i].visible = t > 1.5 + i * .4 + .6 && wet < .6; yolks[i].scale.set(1 + wet, .55 * (1 - wet * .9), 1 + wet); });
        butter.visible = t < 3.9 && t > 2.4; butter.position.set(.05, Math.max(drop(2.4, 3.4, t, 16), .72 - wet * .3), -.35); butter.rotation.set(t < 3 ? t * 2 : 6, .5, .2);
        const wd = ss(2.8, 3.2, t) * (1 - ss(4.9, 5.4, t)), wa = t * 11;
        whisk.visible = wd > .001; whisk.position.set(Math.cos(wa) * .45, mix(4.5, .35, wd), Math.sin(wa) * .45); whisk.rotation.set(Math.sin(wa) * .22, t * 16, -Math.cos(wa) * .22);

        // pouring and baking
        const inT = ss(5.2, 5.9, t), rise = ss(9.4, 12.2, t), outT = ss(13.1, 13.9, t), floor = ss(8.4, 9, t) * .14 * (1 - ss(12.6, 13, t));
        tin.visible = t > 5.2 && t < 13.9; tin.position.set((1 - inT) * 6, floor + outT * 5, 0);
        stream.visible = t > 6.45 && t < 7.7; const sy = mix(1.68, .2, ss(6.45, 6.8, t)), st = mix(1.7, .4, ss(7.45, 7.7, t)); stream.scale.y = Math.max(st - sy, .01); stream.position.set(-.36, (st + sy) / 2, 0);
        const sag = ss(12.9, 13.3, t) * .05;
        s1.visible = t > 6.7 && t < 17.2; s1.scale.set(1, mix(.03, .42, ss(6.7, 7.7, t)) + rise * .52 - sag, 1); s1.position.set(0, .1 * ss(12.6, 13, t) + floor + .01, 0);
        s1.rotation.z = rise * .05; s1.material.color.copy(raw).lerp(gold, rise);
        const od = 1 - ss(8.4, 9.2, t) + ss(12.3, 13, t); oven.visible = od < 1; oven.position.y = od * 6.5;
        const hot = ss(9.2, 9.8, t) * (1 - ss(12, 12.5, t)); fire.intensity = hot * (26 + Math.sin(clock * 9) * 3); heat.forEach(h => h.material.color.set("#2b1510").lerp(c.set("#ff6a22"), hot)); led.scale.x = Math.max(rise, .04); led.position.x = -(1 - led.scale.x) / 2;
        steam(clock, ss(12.4, 13, t) * (1 - ss(14.5, 15.5, t)), 1, .6, 2);

        // assembly
        plate.visible = t > 12.6; plate.scale.setScalar(Math.max(ss(12.6, 13.1, t), .01));
        const y2 = drop(14.2, 4, t), sq2 = t > 14.9 && t < 15.3 ? Math.sin((t - 14.9) * 16) * .07 * (15.3 - t) * 2.5 : 0;
        s2.visible = t > 14 && t < 17.2; s2.position.set(.13, 1.02 + y2, 0); s2.scale.set(1 + sq2, .84 - sq2, 1 + sq2); s2.rotation.z = -.045;
        const fr = ss(15.6, 17.1, t); clip.constant = -mix(H + .1, 0, fr);
        const gl = ss(17.2, 18.3, t), out = ss(21.3, 22.6, t), am = A + cut / 2;
        [cake, slice].forEach(p => { p.visible = t > 15.6; p.position.set(0, .1, 0); p.top.visible = gl > .01; p.top.scale.set(mix(.2, 1, ss(17.2, 17.8, t)), 1, mix(.2, 1, ss(17.2, 17.8, t))); p.top.position.y = (1 - gl) * .12; p.faces.forEach(f => { f.visible = out > .001; }); });
        slice.position.set(Math.sin(am) * out * 1.25, .1 + Math.sin(out * Math.PI) * .25, Math.cos(am) * out * 1.25);
        berries.forEach((b, i) => {
            const t0 = 18.1 + i * .16, q = .82, y = drop(t0, 3, t);
            b.visible = t > t0 - .05; b.position.set(Math.sin(b.f) * q, H + .3 + y, Math.cos(b.f) * q); b.rotation.set(0, b.f, 0);
            if (i === 7) { // the one that gets away
                const k = Math.max(t - t0 - .65, 0), d = q + Math.min(k * 1.5, 2.4), gy = H + .3 + 1.6 * k - 7 * k * k;
                if (k > 0) { b.position.set(Math.sin(b.f) * d, d > R ? Math.max(gy, .17) : Math.max(gy, H + .3), Math.cos(b.f) * d); b.rotation.z = -Math.min(k, 1.6) * 6; }
            }
            if (i === 0) b.position.add(c1.set(slice.position.x, slice.position.y - .1, slice.position.z));
        });
        sq.forEach(([f, q, a, d], i) => { const y = drop(19.2 + d * .8, 2.6, t); dm.position.set(Math.sin(f) * q, H + .17 + y, Math.cos(f) * q); dm.rotation.set(Math.PI / 2, 0, a); dm.scale.setScalar(t > 19.1 + d * .8 ? 1 : 0); dm.updateMatrix(); spr.setMatrixAt(i, dm.matrix); });
        spr.instanceMatrix.needsUpdate = true;
    };
    const c1 = new T.Vector3();
    return {
        len: 25, update,
        lines: [
            [0, "Add flour. Most of it lands in the bowl."],
            [2.8, "Whisk until your arm files a complaint."],
            [5.2, "Pour. Lick the spoon. This is called testing."],
            [8.6, "Bake at 180. Stare through the glass. Staring does not help."],
            [12.6, "It leans a little. That is a feature."],
            [15.4, "Frosting: hides every known bug."],
            [18.1, "One cherry has left the project."],
            [21.2, "Shipped. Nobody asks about the lean."],
        ],
    };
}

export function cook(scene) {
    table(scene);
    const r = rnd(11), iron = mat("#1b1b1e", .38, { metalness: .6, side: T.DoubleSide });
    mesh(new T.CylinderGeometry(1.7, 1.8, .16, 64).translate(0, .08, 0), mat("#c9ccd1", .3, { metalness: .8 }), scene);
    mesh(new T.CylinderGeometry(.62, .7, .16, 40).translate(0, .24, 0), iron, scene);
    for (let i = 0; i < 4; i++) { const b = mesh(new T.BoxGeometry(1.1, .07, .09).translate(1, .62, 0), iron, scene); b.rotation.y = i * Math.PI / 2 + .4; const l = mesh(new T.BoxGeometry(.09, .5, .09).translate(1.5, .38, 0), iron, scene); l.rotation.y = b.rotation.y; }
    const fire = Array.from({ length: 22 }, (_, i) => { const a = i / 22 * TAU, f = mesh(new T.ConeGeometry(.075, .42, 10).translate(0, .2, 0), new T.MeshBasicMaterial({ color: "#3d8bff", transparent: true, opacity: .75, depthWrite: false }), scene, false); f.position.set(Math.cos(a) * .72, .28, Math.sin(a) * .72); f.rotation.set(Math.sin(a) * .5, 0, -Math.cos(a) * .5); return f; });
    const lamp = new T.PointLight("#5a9bff", 7, 4, 1.5); lamp.position.set(0, .45, 0); scene.add(lamp);
    const wok = new T.Group(); scene.add(wok);
    mesh(lathe([[0, 0], [.7, .02], [1.35, .3], [1.85, .8], [1.92, .82], [1.84, .86], [1.3, .36], [.68, .08], [0, .06]]), iron, wok);
    const h = mesh(new T.CapsuleGeometry(.11, 1.7, 8, 20).rotateZ(Math.PI / 2 + .22), mat("#6b3f22", .5), wok); h.position.set(2.85, 1.02, 0);
    const kinds = [["#d62f2f", [.34, .07, .12]], ["#f08a24", [.2, .09, .2]], ["#4c9a35", [.26, .1, .13]], ["#f2e4c0", [.22, .22, .22]], ["#f3c531", [.32, .07, .11]], ["#7a2c57", [.24, .05, .2]]];
    const bits = Array.from({ length: 54 }, (_, i) => {
        const [col, s] = kinds[i % 6], a = r() * TAU, d = Math.sqrt(r()) * 1.05;
        const b = mesh(new T.BoxGeometry(...s), mat(col, .32, { clearcoat: .6 }), scene);
        b.q = { x: Math.cos(a) * d, z: Math.sin(a) * d, y: .2 + d * d * .26 + r() * .14, up: 1.5 + r() * 1.5, late: r() * .22, spin: 5 + r() * 9, rot: r() * 6 };
        return b;
    });
    const steam = puffs(scene, 20, 1.3), len = 14.4, beat = 2.4;
    const update = (t, clock) => {
        const k = t % beat, go = ss(.5, .72, k) - ss(.72, 1, k);
        wok.position.set(-ss(.3, .55, k) * .25 + ss(.55, .85, k) * .25, .66 + go * .45, 0); wok.rotation.z = go * .3;
        bits.forEach((b, i) => {
            const q = b.q, f = lim((k - .72 - q.late * .5) / 1.05), hop = 4 * f * (1 - f) * q.up, n = Math.floor(t / beat);
            b.position.set(q.x - Math.sin(f * Math.PI) * .35, .66 + q.y + (f ? 0 : go * .45 + q.x * go * .31) + hop, q.z);
            b.rotation.set(q.rot + f * q.spin, q.rot + n * 1.3, f * q.spin * .6);
            if (i === 7 && n >= 2) { // the carrot that never comes back
                const e = t - 2 * beat - .72, x = Math.min(e * 1.7, 2.9); b.position.set(-x, e < 0 ? .66 + q.y : Math.max(1 + 4.4 * e - 5 * e * e, .06), .9); b.rotation.set(Math.PI / 2 * (e > 1.2 ? 2 : e * 4), .4, 0);
            }
        });
        fire.forEach((f, i) => { const s = .8 + .3 * Math.sin(clock * 17 + i * 2.1) + .15 * Math.sin(clock * 31 + i); f.scale.set(1, s, 1); });
        lamp.intensity = 7 + Math.sin(clock * 19) * 1.2;
        steam(clock, .8, 1.3, .8, 2.4);
    };
    return {
        len, update,
        lines: [
            [0, "Heat the pan. Then, somehow, the whole kitchen."],
            [3.4, "Toss with confidence. Confidence is not a skill."],
            [6.2, "We do not talk about that carrot."],
            [9.4, "Taste. Add salt. Taste. Add salt."],
            [12, "The recipe serves four. It serves me."],
        ],
    };
}

export function stage(canvas, build) {
    const gl = new T.WebGLRenderer({ canvas, alpha: true, antialias: true });
    gl.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    gl.shadowMap.enabled = true; gl.shadowMap.type = T.PCFSoftShadowMap;
    gl.toneMapping = T.ACESFilmicToneMapping; gl.toneMappingExposure = 1.05; gl.localClippingEnabled = true;
    const cam = new T.PerspectiveCamera(32, 1, .1, 60);
    // soft window-like light for the reflections
    const env = new T.Scene(); env.background = new T.Color("#241f1c");
    [["#fff2dc", 7, [0, 6, 0], [5, .1, 5]], ["#ffd9b0", 5, [-7, 3, 3], [.1, 4, 4]], ["#8fb0ff", 2.5, [7, 2, -2], [.1, 4, 5]]].forEach(([col, k, p, s]) => { const m = new T.Mesh(new T.BoxGeometry(...s), new T.MeshBasicMaterial({ color: new T.Color(col).multiplyScalar(k) })); m.position.set(...p); env.add(m); });
    const pm = new T.PMREMGenerator(gl), rt = pm.fromScene(env, .04);
    const scene = new T.Scene(); scene.environment = rt.texture;
        const key = new T.SpotLight("#ffe6c4", 260, 30, .5, .7, 2); key.position.set(-4, 9, 5.5); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); key.shadow.bias = -.0006; key.shadow.radius = 5; scene.add(key, key.target);
        const fill = new T.DirectionalLight("#fff4e6", 1.1); fill.position.set(3, 2.5, 9);
        scene.add(new T.HemisphereLight("#fff1df", "#8a6248", 1.1), fill);
    const film = build(scene);
    return {
        ...film,
        size() { const w = canvas.clientWidth, h = canvas.clientHeight; if (!w) return; gl.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); },
        draw(t, clock) {
            film.update(t, clock);
            const a = Math.sin(t / film.len * TAU) * .3, d = Math.max(9.6, 18.5 - cam.aspect * 7);
            cam.position.set(Math.sin(a) * d, 4.1, Math.cos(a) * d); cam.lookAt(0, 1.45, 0);
            gl.render(scene, cam);
        },
        free() { scene.traverse(o => { o.geometry && o.geometry.dispose(); }); rt.dispose(); pm.dispose(); gl.dispose(); gl.forceContextLoss(); },
    };
}
