import React, { useEffect, useRef, useState } from 'react';
import { me } from '../../data/me';

const log = [
    "[    0.000000] Linux version 5.4.0-ananthika (gcc 9.4.0) #1 SMP",
    "[    0.004211] Command line: BOOT_IMAGE=/boot/vmlinuz root=/dev/portfolio ro quiet splash",
    "[    0.118302] CPU0: Curiosity(TM) Core, running at full speed",
    "[    0.231877] Memory: 9.34G available",
    "[    0.402116] usb 1-1: new device found: whisk",
    "ok Mounted Boot Partition.", "ok Started Journal Service.", "ok Reached target Local File Systems.",
    "ok Started Network Manager.", "ok Started Python Runtime.", "ok Started Machine Learning Service.",
    "ok Mounted /home/ananthika.", "ok Started Database Server.", "ok Reached target Internships.",
    "ok Started Project Loader (6 units).", "ok Started Oven Preheat Daemon.", "ok Reached target Multi-User System.",
    "ok Started GNOME Display Manager.",
];
const T = { grub: 1700, log: 1900, logo: 2600, login: 1900 };
const next = { grub: "log", log: "logo", logo: "login" };

export default function BootingScreen({ visible, isShutDown, turnOn, onDone }) {
    const [step, setStep] = useState("grub");
    const [n, setN] = useState(0);
    const done = useRef(onDone);
    done.current = onDone;
    const on = visible && !isShutDown;

    useEffect(() => { if (on) { setStep("grub"); setN(0); } }, [on]);
    useEffect(() => {
        if (!on) return;
        const quick = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? .3 : 1;
        const t = setTimeout(() => next[step] ? setStep(next[step]) : done.current(), T[step] * quick);
        return () => clearTimeout(t);
    }, [step, on]);
    useEffect(() => { // log lines, countdown and password dots all run off this counter
        if (!on) return;
        setN(0);
        const t = setInterval(() => setN(x => x + 1), step === "log" ? 90 : step === "login" ? 130 : 550);
        return () => clearInterval(t);
    }, [step, on]);
    useEffect(() => {
        if (!on) return;
        const skip = () => done.current();
        window.addEventListener("keydown", skip);
        return () => window.removeEventListener("keydown", skip);
    }, [on]);

    const show = visible || isShutDown;
    return (
        <div className={"boot" + (show ? "" : " gone")} onClick={() => on && done.current()}>
            {isShutDown ? (
                <button className="b-power" onClick={turnOn} aria-label="Turn on"><img src="./themes/Yaru/status/power-button.svg" alt="" width="34" height="34" /></button>
            ) : step === "grub" ? (
                <div className="b-grub">
                    <p>GNU GRUB  version 2.04</p>
                    <div><b>*Ubuntu</b><span> Advanced options for Ubuntu</span><span> Memory test (memtest86+)</span><span> UEFI Firmware Settings</span></div>
                    <p>Use the arrow keys to select which entry is highlighted.<br />The highlighted entry will be executed automatically in {Math.max(3 - n, 0)}s.</p>
                </div>
            ) : step === "log" ? (
                <pre className="b-log">{log.slice(0, n + 1).map((l, i) => <div key={i}>{l.startsWith("ok ") ? <>[  <i>OK</i>  ] {l.slice(3)}</> : l}</div>)}</pre>
            ) : step === "logo" ? (
                <div className="b-logo">
                    <img src="./themes/Yaru/status/cof_orange_hex.svg" alt="" />
                    <span className="b-spin" />
                    <img src="./themes/Yaru/status/ubuntu_white_hex.svg" alt="Ubuntu" />
                </div>
            ) : (
                <div className="b-login">
                    <img src={me.photo} alt="" />
                    <p>{me.first}</p>
                    <div>{"\u2022".repeat(Math.min(n, 9))}<i /></div>
                </div>
            )}
            {on && <span className="b-skip">Press any key or tap to skip</span>}
        </div>
    );
}
