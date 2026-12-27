import React from 'react';

// Drawn covers for projects without a screenshot. Add an `image` in data/me.js to replace one.
function Carbon() {
    const pts = Array.from({ length: 25 }, (_, i) => [i * 20, 150 + Math.sin(i / 24 * Math.PI * 4 + .6) * 55]);
    const path = d => pts.map(([x, y], i) => `${i ? "L" : "M"}${x} ${y + d}`).join(" ");
    const band = path(-26) + " " + [...pts].reverse().map(([x, y]) => `L${x} ${y + 26}`).join(" ") + "Z";
    return (
        <svg viewBox="0 0 480 300" preserveAspectRatio="xMidYMid slice">
            <rect width="480" height="300" fill="#071a17" />
            <path d={band} fill="#2dd4a0" opacity=".18" />
            <path d={path(0)} fill="none" stroke="#4fe3b4" strokeWidth="3.500" />
            {pts.map(([x, y], i) => y > 175 && <rect key={i} x={x - 8} y="252" width="16" height="22" rx="3" fill="#4fe3b4" />)}
            {pts.map(([x, y], i) => y <= 175 && <rect key={i} x={x - 8} y="266" width="16" height="8" rx="3" fill="#1d4a40" />)}
        </svg>
    );
}

function Bone() {
    return (
        <svg viewBox="0 0 480 300" preserveAspectRatio="xMidYMid slice">
            <defs>
                <radialGradient id="cv-x"><stop offset="0" stopColor="#2a4a66" /><stop offset="1" stopColor="#060d16" /></radialGradient>
                <radialGradient id="cv-h"><stop offset="0" stopColor="#ff5b3c" stopOpacity=".95" /><stop offset=".45" stopColor="#ffb03c" stopOpacity=".5" /><stop offset="1" stopColor="#ffb03c" stopOpacity="0" /></radialGradient>
            </defs>
            <rect width="480" height="300" fill="url(#cv-x)" />
            <g transform="rotate(-18 240 150)" fill="#d6e8f5" opacity=".88">
                <path d="M62 128c-22-26 16-50 34-22 20-8 40 12 60 14l80 3-10 14 12 12-10 16 8 12-80 3c-20 2-40 22-60 14-18 28-56 4-34-22-14-14-14-30 0-44z" />
                <path d="M418 128c22-26-16-50-34-22-20-8-40 12-60 14l-74 3-10 14 12 12-10 16 8 12 74 3c20 2 40 22 60 14 18 28 56 4 34-22 14-14 14-30 0-44z" />
            </g>
            <circle cx="243" cy="149" r="72" fill="url(#cv-h)" />
            <rect x="184" y="90" width="118" height="118" rx="6" fill="none" stroke="#fff" strokeWidth="2.500" strokeDasharray="22 74 44 74" strokeDashoffset="22" />
        </svg>
    );
}

function Homes() {
    const win = [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1], [0, 2], [2, 2]];
    return (
        <svg viewBox="0 0 480 300" preserveAspectRatio="xMidYMid slice">
            <rect width="480" height="300" fill="#20160a" />
            <path d="M0 262h480v38H0z" fill="#362511" />
            <path d="M150 262V112l90-58 90 58v150z" fill="#f0a24b" />
            <path d="M134 122l106-69 106 69" fill="none" stroke="#ffd9a3" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
            {win.map(([x, y]) => <rect key={x + "-" + y} x={176 + x * 48} y={128 + y * 46} width="32" height="30" rx="4" fill={x === 1 && y === 1 ? "#e5533d" : "#3a2510"} />)}
            <rect x="222" y="218" width="36" height="44" rx="4" fill="#3a2510" />
            <path d="M256 188L356 188" stroke="#e5533d" strokeWidth="3" strokeDasharray="6 6" />
            <circle cx="384" cy="188" r="28" fill="#e5533d" /><path d="M372 188l9 9 16-18" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="90" cy="188" r="28" fill="#ffd9a3" /><path d="M80 176h20M80 185h20M85 176c14 0 14 15 0 15l12 11" fill="none" stroke="#3a2510" strokeWidth="3.500" strokeLinecap="round" />
        </svg>
    );
}

const all = { riskforge: Carbon, radfrac: Bone, paynpatch: Homes };

export default function Cover({ id }) {
    const C = all[id];
    return C ? <C /> : null;
}
