// relative paths, so the site works at any address (Vercel, or GitHub Pages with a repo name)
module.exports = {
    assetPrefix: process.env.NODE_ENV === "production" ? "./" : undefined,
    images: { unoptimized: true },
};
