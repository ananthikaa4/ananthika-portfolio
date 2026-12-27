import React, { useEffect, useRef } from 'react';

// Drifting stars that scatter away from the pointer
export default function Stars() {
    const ref = useRef(null);
    useEffect(() => {
        const cv = ref.current, box = cv.parentElement, x = cv.getContext("2d");
        const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const list = Array.from({ length: box.clientWidth < 768 ? 48 : 120 }, () => ({
            x: Math.random(), y: Math.random(), r: .9 + Math.random() * 1.6, a: .24 + Math.random() * .4,
            vx: (Math.random() - .5) * 26, vy: (Math.random() - .5) * 26, k: Math.random() * 6,
        }));
        let w = 0, h = 0, raf = 0, last = performance.now();
        const m = { x: -999, y: -999 };
        const draw = now => {
            const dt = Math.min((now - last) / 1000, .1); last = now;
            x.clearRect(0, 0, w, h); x.fillStyle = "#fff";
            list.forEach(s => {
                let px = s.x * w, py = s.y * h;
                if (!still) {
                    px += s.vx * dt; py += s.vy * dt;
                    const dx = px - m.x, dy = py - m.y, d = Math.hypot(dx, dy) || 1;
                    if (d < 130) { const f = (130 - d) / 130 * 90 * dt; px += dx / d * f; py += dy / d * f; }
                    px = (px + w) % w; py = (py + h) % h; s.x = px / w; s.y = py / h;
                }
                x.globalAlpha = s.a * (.75 + .25 * Math.sin(now / 900 + s.k));
                x.beginPath(); x.arc(px, py, s.r, 0, 7); x.fill();
            });
            if (!still) raf = requestAnimationFrame(draw);
        };
        const size = () => {
            const d = Math.min(window.devicePixelRatio || 1, 2);
            w = box.clientWidth || 1; h = box.clientHeight || 1; cv.width = w * d; cv.height = h * d; x.setTransform(d, 0, 0, d, 0, 0);
            if (still) draw(last);
        };
        const move = e => { const r = box.getBoundingClientRect(); m.x = e.clientX - r.left; m.y = e.clientY - r.top; };
        const ro = new ResizeObserver(size); ro.observe(box); size();
        box.addEventListener("pointermove", move);
        if (!still) raf = requestAnimationFrame(draw);
        return () => { cancelAnimationFrame(raf); ro.disconnect(); box.removeEventListener("pointermove", move); };
    }, []);
    return <canvas ref={ref} className="pf-space" aria-hidden="true" />;
}
