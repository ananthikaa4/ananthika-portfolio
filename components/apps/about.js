import React, { useEffect, useState } from 'react';
import { me, education, skills, projects, project_order } from '../../data/me';

// Everything about me, as plain text files.
const wrap = (s, w = 68) => s.split(" ").reduce((a, x) => {
    const l = a[a.length - 1];
    if ((l + " " + x).trim().length > w) a.push(x); else a[a.length - 1] = (l + " " + x).trim();
    return a;
}, [""]).join("\n");

const files = {
    "about.txt": [
        `Hey! I'm ${me.first}.`, me.tagline + ".", "",
        ...me.about.flatMap(p => [wrap(p), ""]),
        "Off the clock: baking and cooking. I love doing both.", "",
        "GitHub    " + me.github, "LinkedIn  " + me.linkedin, "Email     " + me.email,
    ].join("\n"),
    "education.txt": education.map(e => [e.school, wrap(e.course), e.years, e.score].join("\n")).join("\n\n"),
    "skills.txt": Object.entries(skills).map(([k, v]) => k + "\n" + v.map(x => "  - " + x).join("\n")).join("\n\n"),
    "projects.txt": project_order.map(k => projects[k]).map(p => [p.name, p.title, "", wrap(p.short), "", p.github].join("\n")).join("\n\n\n"),
};

function Text({ text }) {
    return text.split("\n").map((l, i) => {
        const m = l.match(/^(.*?)(https:\/\/\S+|\S+@\S+)$/);
        return <div key={i}><span>{m ? <>{m[1]}<a href={m[2].includes("://") ? m[2] : "mailto:" + m[2]} target="_blank" rel="noreferrer">{m[2]}</a></> : l || " "}</span></div>;
    });
}

export function About({ openApp }) {
    const [at, setAt] = useState("about.txt");
    const [n, setN] = useState(0);
    const text = files[at];
    useEffect(() => { // about.txt types itself out; the others open straight away
        if (at !== "about.txt" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setN(text.length); return; }
        setN(0);
        const t = setInterval(() => setN(x => { if (x >= text.length) clearInterval(t); return x + 5; }), 24);
        return () => clearInterval(t);
    }, [at]);
    const shown = text.slice(0, n), rows = shown.split("\n");
    return (
        <div className="note">
            <nav>
                {Object.keys(files).map(f => <button key={f} aria-pressed={f === at} onClick={() => setAt(f)}>{f}</button>)}
                <button className="go" onClick={() => openApp("portfolio")}>Ananthika's Portfolio</button>
            </nav>
            <div className="note-page windowMainScreen" onClick={() => setN(text.length)}><Text text={shown} /></div>
            <footer><span>Plain Text</span><span>UTF-8</span><span>Ln {rows.length}, Col {rows[rows.length - 1].length + 1}</span></footer>
        </div>
    );
}

export const displayAbout = (addFolder, openApp) => <About openApp={openApp} />;
