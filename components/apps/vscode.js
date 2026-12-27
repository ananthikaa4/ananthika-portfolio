import React, { useState } from 'react'
import Embed from './embed'
import code from '../../data/code'
import { me } from '../../data/me'

const words = /(#.*$|\/\/.*$|--.*$)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`[^`]*`)|\b(def|class|return|import|from|for|in|if|else|elif|while|with|as|not|and|or|is|None|True|False|self|lambda|raise|try|except|const|let|function|export|default|new|async|await|throw|null|true|false|CREATE|TABLE|INT|VARCHAR|PRIMARY|KEY|NOT|NULL|DEFAULT|FOREIGN|REFERENCES|INSERT|INTO|ENUM|TEXT|DATE|TIMESTAMP|DECIMAL|ON|DELETE|CASCADE|IF|EXISTS|USE|DATABASE)\b|\b(\d[\d._]*)\b/;

function line(s) {
    const out = [];
    let m, k = 0;
    while ((m = s.match(words))) {
        out.push(s.slice(0, m.index), <i key={k++} className={"c" + [1, 2, 3, 4].find(i => m[i])}>{m[0]}</i>);
        s = s.slice(m.index + m[0].length);
    }
    return [...out, s];
}

// A small read-only editor with real files from my repositories
function Editor() {
    const [at, setAt] = useState(0);
    const f = code[at];
    const repos = [...new Set(code.map(x => x.repo))];
    return (
        <div className="vs">
            <aside>
                <p>EXPLORER</p>
                {repos.map(r => <div key={r}><b>{r}</b>{code.map((x, i) => x.repo === r && <button key={x.path} aria-pressed={i === at} onClick={() => setAt(i)}>{x.name}</button>)}</div>)}
            </aside>
            <section>
                <header><span>{f.name}</span><a href={`${me.github}/${f.repo}`} target="_blank" rel="noreferrer">Open on GitHub</a></header>
                <pre className="windowMainScreen" key={at}>{f.text.replace(/\n$/, "").split("\n").map((l, i) => <div key={i}>{line(l)}</div>)}</pre>
            </section>
        </div>
    )
}

export default function VsCode() {
    return <Embed src="https://github1s.com/ananthikaa4/Waferix" title="VS Code"><Editor /></Embed>
}

export const displayVsCode = () => <VsCode />
