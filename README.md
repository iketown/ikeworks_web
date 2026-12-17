# ike.works

Brian Eichenberger’s homepage features The Swell, The Beach Boys and The Four Freshmen. React renders the HTML at build time. Browsers load a static page with local fonts, CSS and photos.

## Local development

Use Node 22 and run `npm ci`, then `npm run dev`. Open http://127.0.0.1:4173. Edit `src/pages.jsx` and `src/main.css`, then run `npm run build` to refresh `dist/`.

- `npm run check` tests 13 viewport widths, links, images and metadata in Chrome and saves screenshots under `mockups/`.
- `CHECK_URL=https://example.com/ npm run check` runs the same tests against a deployed site. Replace the example URL with the preview URL.
- `npm run artwork` refreshes the share image and icon from the page.
- `npm run package` also produces a standalone Vercel Build Output API package for manual previews.

## Deployment

The existing Vercel project `ikeworks-web` tracks this repository. The `redesign` branch is for preview. Merging to `main` publishes to ike.works. The static build settings are in `vercel.json`, with the Node version specified in `package.json`. No environment variables are required.

The `archive-2021` branch preserves the previous Next.js site at commit `cbe4fce`. The old music, development, design and Redux links redirect to the corresponding paths on its original Vercel deployment. Keep that deployment available for old bookmarks.

Stage photo by @jacobshepherd_.
