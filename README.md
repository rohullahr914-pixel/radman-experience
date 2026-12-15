# RADMAN — Interactive Portfolio

Rohullah Radman's edition of [ITom](https://itomdev.com/) uses the illustrated entrance, infinite corridor, room map, paper transitions and four original React Three Fiber rooms.

## Local use

Use Node 22 and run `npm ci`, then `npm run dev`. Click a door to enter. Use the map to visit About, Gallery, Studio and Contact. The message paper prepares a draft in the visitor's email application.

Run `npm run lint` and `npm run build`. After the build, `npm run test:browser` starts a local Vite preview on port 5174 and runs the room tour in Edge. Set BASE_URL to test an existing server. Screenshots are saved under tmp.

## Content and deployment

Edit `src/radman-data.js` and the scene adapter in `src/hooks/useSanityData.js`. Vite serves `radman-public` and builds to `dist`. The original documents in `assist` are tracked in this repository at the owner's request. They are excluded from the website build and Vercel uploads. See [asset notes](docs/RADMAN_IMPLEMENTATION.md).

## Attribution

The [original code](https://github.com/ITomPoland/portfolio-itom) is copyright 2026 Tomasz Szmajda under the [MIT license](LICENSE). The user confirmed separate permission for the original artwork in this edition. That permission does not grant general reuse rights to others. See [credits](radman-public/credits.txt).

## Cloudflare deployment

For Cloudflare Workers Builds, set the build command to `npm run build` and the deploy command to `npx wrangler deploy`. `wrangler.json` declares `./dist` as the static assets directory with SPA fallback and a compatibility date. For Cloudflare Pages, use `npm run build` and `dist` as the output directory; do not use `wrangler deploy` as a Pages deployment command. The generated room routes include their own HTML, and the root SPA handles navigation. Public cache headers are included in `radman-public/_headers`. No Node server is required at runtime. Set `SITE_URL` to the production origin for canonical metadata.

The paper notebook in About contains the biography, journey, credentials, and three resumes. Studio includes independent social monitors plus an accessible project index. Document previews use local page images so they work without an embedded PDF plugin; downloads preserve the original supplied files. Regenerate document pages and social crops with `python scripts/prepare-portfolio-documents.py` (Pillow and PyMuPDF required).

Run `node scripts/test-portfolio-content.mjs` after a build to check desktop and mobile content, fullscreen document previews, downloads, local document URLs, and social link targets. These are Chromium device emulations; physical iOS and Android testing is still recommended.
