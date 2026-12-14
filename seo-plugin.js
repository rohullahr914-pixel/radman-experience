/* global process */
import { projects, profile } from "./src/radman-data.js";
const escape = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
export function generateSeoHtml(env = process.env) {
  return {
    name: "radman-seo",
    enforce: "post",
    generateBundle(_options, bundle) {
      const raw =
        env.SITE_URL ||
        (env.VERCEL_PROJECT_PRODUCTION_URL
          ? `https://${env.VERCEL_PROJECT_PRODUCTION_URL}`
          : env.VERCEL_URL
            ? `https://${env.VERCEL_URL}`
            : "");
      const site = raw ? new URL(raw).origin : "";
      const index = bundle["index.html"];
      if (!index) return;
      const template = String(index.source);
      const pages = [
        {
          path: "",
          title: "Rohullah Radman — RADMAN · Portfolio 2027",
          description:
            "AI Engineer · Full-Stack Developer · Founder of Radman Labs. Building Intelligence. Engineering the Future.",
        },
        ...["gallery", "studio", "about", "contact"].map((path) => ({
          path,
          title: `${{ gallery: "Selected Projects", studio: "Radman Labs", about: "My Journey", contact: "Let’s Build Something" }[path]} — RADMAN`,
          description: profile.bio,
        })),
        ...projects.map((p) => ({
          path: `projects/${p.id}`,
          title: `${p.name} — RADMAN`,
          description: p.description,
          image: p.images[0],
        })),
      ];
      for (const page of pages) {
        const image = `${site}${page.image || "/media/rooh-01.webp"}`;
        const meta = `<meta property="og:url" content="${site}/${page.path}"/><meta name="author" content="Rohullah Radman"/>${site ? `<link rel="canonical" href="${site}/${page.path}"/>` : ""}<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@type": "Person", name: profile.name, alternateName: profile.legalName, jobTitle: "AI Engineer · Full-Stack Developer · Founder", description: profile.bio, ...(site ? { url: site } : {}), image: `${site}/media/rohullah-radman.webp`, sameAs: [profile.github, profile.linkedin], worksFor: { "@type": "Organization", name: "Radman Labs" }, address: { "@type": "PostalAddress", addressLocality: "Kabul", addressCountry: "AF" } }).replace(/</g, "\\u003c")}</script>`;
        const fallback = `<noscript><style>body{padding:5%;font-family:Arial,sans-serif;line-height:1.6}a{display:inline-block;margin:10px}</style><h1>${escape(page.title)}</h1><p>${escape(page.description)}</p><nav><a href="/">Home</a><a href="/gallery">Projects</a><a href="/about">About</a><a href="/contact">Contact</a></nav>${projects.map((p) => `<article><h2>${escape(p.name)}</h2><p>${escape(p.description)}</p><a href="/projects/${p.id}">Project notes</a>${p.live ? `<a href="${p.live}">Visit website</a>` : ""}</article>`).join("")}<p>${escape(profile.bio)}</p><a href="mailto:${profile.email}">${profile.email}</a></noscript>`;
        let html = template
          .replace(
            /<title>.*?<\/title>/,
            `<title>${escape(page.title)}</title>`,
          )
          .replace(
            /<meta name="description" content="[^"]*"\s*\/>/,
            `<meta name="description" content="${escape(page.description)}"/>`,
          )
          .replace(
            /<meta property="og:title" content="[^"]*"\s*\/>/,
            `<meta property="og:title" content="${escape(page.title)}"/>`,
          )
          .replace(
            /<meta property="og:description" content="[^"]*"\s*\/>/,
            `<meta property="og:description" content="${escape(page.description)}"/>`,
          )
          .replace(
            /<meta property="og:image" content="[^"]*"\s*\/>/,
            `<meta property="og:image" content="${image}"/>`,
          )
          .replace("</head>", `${meta}</head>`)
          .replace("</body>", `${fallback}</body>`);
        if (page.path)
          this.emitFile({
            type: "asset",
            fileName: `${page.path}/index.html`,
            source: html,
          });
        else index.source = html;
      }
      this.emitFile({
        type: "asset",
        fileName: "robots.txt",
        source: `User-agent: *\nAllow: /\nDisallow: /assist/\n${site ? `Sitemap: ${site}/sitemap.xml\n` : ""}`,
      });
      if (site)
        this.emitFile({
          type: "asset",
          fileName: "sitemap.xml",
          source: `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages.map((p) => `<url><loc>${escape(site)}/${p.path}</loc></url>`).join("")}</urlset>`,
        });
    },
  };
}
