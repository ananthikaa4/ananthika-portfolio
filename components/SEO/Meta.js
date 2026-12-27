import React from 'react'
import Head from 'next/head';

const title = "Ananthika | Bridging Intellect & Innovation";
const about = "Portfolio of Ananthika: projects, internships, responsibilities and achievements.";
const fonts = "@font-face{font-family:'JetBrains Mono';font-weight:500;font-display:swap;src:url(./fonts/jetbrains-mono-latin-500-normal.woff2) format('woff2')}@font-face{font-family:'JetBrains Mono';font-weight:700;font-display:swap;src:url(./fonts/jetbrains-mono-latin-700-normal.woff2) format('woff2')}@font-face{font-family:'Ubuntu';font-weight:300;font-display:swap;src:url(./fonts/ubuntu-latin-300-normal.woff2) format('woff2')}@font-face{font-family:'Ubuntu';font-weight:400;font-display:swap;src:url(./fonts/ubuntu-latin-400-normal.woff2) format('woff2')}@font-face{font-family:'Ubuntu';font-weight:500;font-display:swap;src:url(./fonts/ubuntu-latin-500-normal.woff2) format('woff2')}@font-face{font-family:'Ubuntu';font-weight:700;font-display:swap;src:url(./fonts/ubuntu-latin-700-normal.woff2) format('woff2')}@font-face{font-family:'JetBrains Mono';font-weight:400;font-display:swap;src:url(./fonts/jetbrains-mono-latin-400-normal.woff2) format('woff2')}";

export default function Meta() {
    return (
        <Head>
            <title>{title}</title>
            <meta name="description" content={about} />
            <meta name="author" content="Ananthika C" />
            <meta name="viewport" content="width=device-width, initial-scale=1" />
            <meta name="theme-color" content="#0b0a12" />
            <meta property="og:title" content={title} />
            <meta property="og:description" content={about} />
            <meta property="og:type" content="website" />
            <link rel="icon" href="./images/logos/favicon.svg" />
            <style dangerouslySetInnerHTML={{ __html: fonts }} />
        </Head>
    )
}
