import React, { useEffect, useRef } from 'react';

// A looping 3D scene. It starts by itself and only runs while it is on screen.
export default function Film({ kind, name, about }) {
    const canvas = useRef(null), line = useRef(null);
    useEffect(() => {
        const cv = canvas.current, still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        let st = null, loading = false, dead = false, seen = false, raf = 0, last = 0, t = 0;
        const tick = now => {
            t = still ? st.len * .8 : (t + Math.min(Math.max(now - last, 0) / 1000, .1)) % st.len; last = now;
            st.draw(t, now / 1000);
            const s = st.lines.filter(l => l[0] <= t).pop()[1];
            if (line.current.textContent !== s) line.current.textContent = s;
            if (!still) raf = requestAnimationFrame(tick);
        };
        const play = () => { cancelAnimationFrame(raf); if (st && seen) { last = performance.now(); raf = requestAnimationFrame(tick); } };
        const ro = new ResizeObserver(() => { if (st) { st.size(); play(); } }); ro.observe(cv);
        const load = async () => {
            loading = true;
            const k = await import('./kitchen');
            if (dead) return;
            try { st = k.stage(cv, k[kind]); } catch (e) { line.current.textContent = "This browser can't show 3D scenes."; return; }
            st.size(); play();
        };
        const near = new IntersectionObserver(([e]) => { if (e.isIntersecting && !loading) load(); }, { rootMargin: "900px" });
        const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; seen ? play() : cancelAnimationFrame(raf); });
        near.observe(cv); io.observe(cv);
        return () => { dead = true; cancelAnimationFrame(raf); near.disconnect(); io.disconnect(); ro.disconnect(); st && st.free(); };
    }, []);
    return (
        <div className="film">
            <h3>{name}</h3>
            <canvas ref={canvas} role="img" aria-label={about} />
            <p ref={line} />
        </div>
    );
}
