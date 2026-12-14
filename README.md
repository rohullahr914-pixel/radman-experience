# RADMAN — Interactive Portfolio

Rohullah Radman's edition of [ITom](https://itomdev.com/) uses the illustrated entrance, infinite corridor, room map, paper transitions and four original React Three Fiber rooms.

## Local use

Use Node 22 and run `npm ci`, then `npm run dev`. Click a door to enter. Use the map to visit About, Gallery, Studio and Contact. The message paper prepares a draft in the visitor's email application.

Run `npm run lint` and `npm run build`. After the build, `npm run test:browser` starts a local Vite preview on port 5174 and runs the room tour in Edge. Set BASE_URL to test an existing server. Screenshots are saved under tmp.

## Content and deployment

Edit `src/radman-data.js` and the scene adapter in `src/hooks/useSanityData.js`. Vite serves `radman-public` and builds to `dist`. The original documents in `assist` are tracked in this repository at the owner's request. They are excluded from the website build and Vercel uploads. See [asset notes](docs/RADMAN_IMPLEMENTATION.md).

## Attribution

The [original code](https://github.com/ITomPoland/portfolio-itom) is copyright 2026 Tomasz Szmajda under the [MIT license](LICENSE). The user confirmed separate permission for the original artwork in this edition. That permission does not grant general reuse rights to others. See [credits](radman-public/credits.txt).
