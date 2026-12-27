# Ananthika C - Portfolio

An Ubuntu-style desktop with my portfolio inside it. Built with Next.js and Tailwind CSS.

## Run it
Needs Node.js 22.

    npm install
    npm run dev

Open http://localhost:3000

## Change the content
All text, links, projects and certificates are in `data/me.js`.

- Photo: replace `public/images/ananthika.webp`
- Project screenshot: add the file to `public/images/projects`, then set `image` for that project in `data/me.js`
- Portfolio colour: change `--acc` and `--bg` at the top of `styles/portfolio.css`

- Certificates: add the image to `public/images/certificates`, then add a line to `letters` in `data/me.js`
- Spotify playlist: change the id in `components/apps/spotify.js`
- VS Code repo: change the link in `components/apps/vscode.js`

## Put it online
Push this folder to a GitHub repo, then import the repo at vercel.com and press Deploy. `vercel.json` holds the settings. Every later `git push` updates the live site.

## Contact form (optional)
By default it opens the visitor's email app. To send from the page instead, create an EmailJS account and add a `.env` file:

    NEXT_PUBLIC_USER_ID=...
    NEXT_PUBLIC_SERVICE_ID=...
    NEXT_PUBLIC_TEMPLATE_ID=...

## Credit
The desktop is based on [vivek9patel.github.io](https://github.com/vivek9patel/vivek9patel.github.io) (MIT licence, see `LICENSE`).
