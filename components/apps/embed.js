import React, { useEffect, useState } from 'react';

// Shows another site in a window. Some previews block outside pages, so if that happens show `children` instead.
export default function Embed({ src, title, children, ...rest }) {
    const [blocked, setBlocked] = useState(false);
    const [ready, setReady] = useState(false);
    useEffect(() => {
        if (/claude/.test(window.location.hostname)) setBlocked(true);
        const no = e => { if (/frame-src|child-src|default-src/.test(e.violatedDirective)) setBlocked(true); };
        document.addEventListener("securitypolicyviolation", no);
        setReady(true);
        return () => document.removeEventListener("securitypolicyviolation", no);
    }, []);
    if (!ready) return <div className="h-full w-full bg-ub-cool-grey" />;
    if (blocked) return children;
    return <iframe src={src} title={title} frameBorder="0" allow="autoplay; encrypted-media; fullscreen; clipboard-write" className="h-full w-full bg-ub-cool-grey" {...rest} />;
}
