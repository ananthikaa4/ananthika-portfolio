import React, { useEffect, useRef, useState } from 'react';
import { me, experience, roles, awards, certificates, letters, projects, project_order } from '../../data/me';
import Saturn from './saturn';
import Stars from './stars';
import Film from './film';
import Cover from './covers';

const icons = { python: "Python", pytorch: "PyTorch", tensorflow: "TensorFlow", scikitlearn: "Scikit-learn", opencv: "OpenCV", react: "React", javascript: "JavaScript", mysql: "MySQL", mongodb: "MongoDB", docker: "Docker", git: "Git", figma: "Figma" };
const files = {
    python: "./images/icons/python.svg", pytorch: "./images/icons/pytorch.svg", tensorflow: "./images/icons/tensorflow.svg", scikitlearn: "./images/icons/scikitlearn.svg", opencv: "./images/icons/opencv.svg", react: "./images/icons/react.svg",
    javascript: "./images/icons/javascript.svg", mysql: "./images/icons/mysql.svg", mongodb: "./images/icons/mongodb.svg", docker: "./images/icons/docker.svg", git: "./images/icons/git.svg", figma: "./images/icons/figma.svg",
};
const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const out = { target: "_blank", rel: "noreferrer" };
const lim = x => Math.min(Math.max(x, 0), 1);

function Typed({ text }) {
    const [n, setN] = useState(0);
    useEffect(() => {
        if (calm()) { setN(text.length); return; }
        const t = setInterval(() => setN(x => { if (x >= text.length) clearInterval(t); return x + 1; }), 60);
        return () => clearInterval(t);
    }, []);
    return <p className="typed"><span className="sr">{text}</span><span aria-hidden="true">{text.slice(0, n)}<i>_</i></span></p>;
}

// My interests, played like songs
function Player() {
    const [i, setI] = useState(0), [play, setPlay] = useState(true), [liked, setLiked] = useState([]);
    const list = me.interests, len = list.length, like = liked.includes(i);
    useEffect(() => { if (calm()) setPlay(false); }, []);
    return (
        <div className="player-wrap">
            <p>Interested in:</p>
            <div className={"player" + (play ? "" : " off")}>
                <div className="now"><span aria-hidden="true"><i /><i /><i /><i /><i /></span><div key={i}><b>{list[i]}</b><small>{me.first}</small></div></div>
                <div className="ctrl">
                    <small>{i + 1}/{len}</small>
                    <button onClick={() => setI((i + len - 1) % len)} aria-label="Previous interest"><svg viewBox="0 0 24 24"><path d="M19 5v14L8 12zM5 5v14" /></svg></button>
                    <button className="main" onClick={() => setPlay(!play)} aria-label={play ? "Pause" : "Play"}><svg viewBox="0 0 24 24"><path d={play ? "M9 6v12M15 6v12" : "M8 5v14l11-7z"} /></svg></button>
                    <button onClick={() => setI((i + 1) % len)} aria-label="Next interest"><svg viewBox="0 0 24 24"><path d="M5 5v14l11-7zM19 5v14" /></svg></button>
                    <button className="like" aria-pressed={like} aria-label="Like" onClick={() => setLiked(like ? liked.filter(x => x !== i) : [...liked, i])}><svg viewBox="0 0 24 24"><path d="M12 20S4 15 4 9.200A4.200 4.200 0 0 1 12 7a4.200 4.200 0 0 1 8 2.200C20 15 12 20 12 20z" /></svg></button>
                </div>
                <div className="seek"><span key={i} onAnimationEnd={() => setI((i + 1) % len)} /></div>
            </div>
        </div>
    );
}

// Letters settle out of noise when `go` turns true
function Decode({ text, go }) {
    const [s, setS] = useState(text);
    useEffect(() => {
        if (!go || calm()) return;
        const pool = "01<>/{}[]#*+=_ABCDEFGHJKMNPRSTUVXYZ";
        let k = 0;
        const t = setInterval(() => {
            k += .7;
            setS(text.split("").map((c, i) => i < k || c === " " ? c : pool[Math.floor(Math.random() * pool.length)]).join(""));
            if (k >= text.length) clearInterval(t);
        }, 32);
        return () => { clearInterval(t); setS(text); };
    }, [go]);
    return <><span className="sr">{text}</span><span aria-hidden="true">{s}</span></>;
}

function Deck() {
    const [at, setAt] = useState(0);
    const len = project_order.length, start = useRef(null), moved = useRef(false);
    const go = d => setAt(x => (x + d + len) % len);
    const down = e => { start.current = e.clientX; moved.current = false; };
    const up = e => {
        if (start.current === null) return;
        const d = e.clientX - start.current;
        start.current = null;
        if (Math.abs(d) > 45) { moved.current = true; go(d < 0 ? 1 : -1); }
    };
    const key = e => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); };
    return (
        <div onKeyDown={key}>
            <div className="deck" onPointerDown={down} onPointerUp={up} onPointerCancel={() => { start.current = null; }}>
                {project_order.map((k, i) => {
                    const p = projects[k];
                    let d = i - at;
                    if (d > len / 2) d -= len;
                    if (d < -len / 2) d += len;
                    const a = Math.abs(d), far = a > 2;
                    return (
                        <article key={k} className="card" data-on={d === 0} aria-hidden={d !== 0} onClick={() => d !== 0 && !moved.current && setAt(i)}
                            style={{ transform: `translateX(${d * 78}%) translateZ(${a * -170}px) rotateY(${d * -16}deg)`, opacity: [1, .5, .16, 0][Math.min(a, 3)], zIndex: 5 - a, pointerEvents: far ? "none" : "auto" }}>
                            <div className="shot">{p.image ? <img src={p.image} alt={`${p.name} screenshot`} draggable="false" /> : <Cover id={k} />}</div>
                            <div className="info">
                                <h3>{p.name}</h3>
                                <p>{p.short}</p>
                                <small>Tech stack</small>
                                <div className="tags">{p.tags.map(t => <span key={t}>{t}</span>)}</div>
                                <a href={p.github} {...out} tabIndex={d === 0 ? 0 : -1}>View on GitHub</a>
                            </div>
                        </article>
                    );
                })}
            </div>
            <div className="dots">
                <button className="arr" onClick={() => go(-1)} aria-label="Previous project"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" /></svg></button>
                {project_order.map((k, i) => <button key={k} className="dot" aria-label={projects[k].name} aria-current={i === at} onClick={() => setAt(i)} />)}
                <button className="arr" onClick={() => go(1)} aria-label="Next project"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" /></svg></button>
            </div>
        </div>
    );
}

// Three internships on one path. A comet travels it with the scroll and switches each one on.
function Path({ lit }) {
    const tilt = e => {
        const b = e.currentTarget, r = b.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        b.style.setProperty("--x", x * 100 + "%"); b.style.setProperty("--y", y * 100 + "%");
        if (e.pointerType === "mouse" && !calm()) b.style.transform = `perspective(800px) rotateX(${(.5 - y) * 14}deg) rotateY(${(x - .5) * 14}deg)`;
    };
    const flat = e => { e.currentTarget.style.transform = ""; };
    return (
        <div className="path">
            <div className="track" aria-hidden="true"><i /></div>
            {experience.map((e, i) => (
                <article key={e.role} data-lit={lit > i}>
                    <span className="node" aria-hidden="true" />
                    <div className="job" onPointerMove={tilt} onPointerLeave={flat}>
                        <time>{e.when}</time>
                        <h3><Decode text={e.role} go={lit > i} /></h3>
                        <p>{e.org.replace(", Coimbatore", "")}</p>
                    </div>
                </article>
            ))}
        </div>
    );
}

// Certificates in a fanned stack that springs open; a click shows the original
const fan = [[10, -120], [0, 0], [-8, 100]];
function Certificates() {
    const [hot, setHot] = useState(-1);
    const [open, setOpen] = useState(null);
    const box = useRef(null), from = useRef(null);
    const close = () => { setOpen(null); from.current && from.current.focus({ preventScroll: true }); };
    useEffect(() => {
        if (!open) return;
        box.current.focus();
        const key = e => e.key === "Escape" && close();
        window.addEventListener("keydown", key);
        return () => window.removeEventListener("keydown", key);
    }, [open]);
    return (
        <>
            <div className="fan" role="group" aria-label="Internship certificates" onPointerLeave={() => setHot(-1)}>
                {letters.map((l, i) => {
                    const [rot, x] = fan[i], me = hot === i, side = hot < 0 || me ? 0 : i < hot ? -100 : 100;
                    return (
                        <button key={l.name} aria-label={`Open the ${l.name} certificate`}
                            onPointerEnter={() => setHot(i)} onFocus={() => setHot(i)} onBlur={() => setHot(-1)}
                            onClick={e => { from.current = e.currentTarget; setOpen(l); }}
                            style={{ "--rot": (me ? 0 : rot) + "deg", "--x": x + side, zIndex: me ? 10 : hot < 0 ? 3 - i : 5, transitionDelay: hot < 0 || me ? "0s" : Math.abs(i - hot) * .05 + "s" }}>
                            <span className="paper"><img src={l.image} alt="" draggable="false" /></span>
                            <span className="cap"><b>{l.name}</b><small>View certificate</small></span>
                        </button>
                    );
                })}
            </div>
            {open && (
                <div className="zoom" role="dialog" aria-modal="true" aria-label={`${open.name} internship certificate`} onClick={close}>
                    <img src={open.image} alt={`${open.name} internship certificate`} />
                    <button ref={box} onClick={close}>Close</button>
                </div>
            )}
        </>
    );
}

export function Portfolio() {
    const root = useRef(null);
    const [lit, setLit] = useState(0);

    useEffect(() => {
        const el = root.current, path = el.querySelector(".path");
        const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add("in")), { root: el, rootMargin: "0px 0px -10% 0px" });
        el.querySelectorAll(".rise").forEach(x => io.observe(x));
        let raf = 0;
        const on = () => {
            raf = 0;
            const h = el.clientHeight, top = el.getBoundingClientRect().top;
            const r = path.getBoundingClientRect(), p = lim((h * .82 - (r.top - top)) / (h * .4 + r.height * .5));
            path.style.setProperty("--p", p);
            setLit(p > .82 ? 3 : p > .48 ? 2 : p > .14 ? 1 : 0);
        };
        const sc = () => { raf = raf || requestAnimationFrame(on); };
        el.addEventListener("scroll", sc); on();
        const ro = new ResizeObserver(sc); ro.observe(el);
        return () => { io.disconnect(); ro.disconnect(); el.removeEventListener("scroll", sc); cancelAnimationFrame(raf); };
    }, []);

    return (
        <div className="pf">
            <Stars />
            <Saturn scroller={root} />
            <div className="pf-scroll windowMainScreen" ref={root}>
                <main>
                    <section className="hero">
                        <h1>Hey! I'm <em>{me.first}</em></h1>
                        <Typed text={me.tagline} />
                        <div className="face"><img src={me.photo} alt="Ananthika" /><span>{me.cgpa} CGPA</span></div>
                        <div className="hero-row">
                        <Player />
                        <div className="icons">{Object.keys(icons).map((k, i) => <span key={k} title={icons[k]} style={{ animationDelay: i * .06 + .3 + "s" }}><img src={files[k]} alt={icons[k]} /></span>)}</div>
                        </div>
                    </section>

                    <section id="projects">
                        <h2 className="rise">Projects</h2>
                        <Deck />
                    </section>

                    <section>
                        <h2 className="rise">Internships</h2>
                        <div className="intern"><Path lit={lit} /><Certificates /></div>
                    </section>

                    <section className="club rise">
                        <img src="./images/sdc-logo.webp" alt="Student Developers Cell logo" />
                        <h2>Responsibilities</h2>
                        {roles.map(r => <article key={r.role}><h3>{r.role}</h3><p>{r.org}</p><time>{r.when}</time></article>)}
                    </section>

                    <section>
                        <h2 className="rise">Achievements</h2>
                        <ul className="same">
                            {awards.map(a => <li key={a.name} className="rise"><span>{a.name}</span><span>{a.place}</span></li>)}
                            {certificates.map(c => <li key={c} className="rise"><span>{c}</span><span>Certification</span></li>)}
                        </ul>
                    </section>

                    <section id="hobbies">
                        <h2 className="rise">Beyond the code</h2>
                        <Film kind="bake" name="Baking" about="Animation of a cake being mixed, baked, frosted and sliced" />
                        <Film kind="cook" name="Cooking" about="Animation of vegetables being tossed in a wok" />
                    </section>

                    <footer>
                        <nav><a href={me.github} {...out}>GitHub</a><a href={me.linkedin} {...out}>LinkedIn</a><a href={"mailto:" + me.email}>Email</a></nav>
                        <p>{me.email}</p>
                    </footer>
                </main>
            </div>
        </div>
    );
}

export const displayPortfolio = () => <Portfolio />;
