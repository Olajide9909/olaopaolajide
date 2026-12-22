# Olaopa Olajide Michael: portfolio

General portfolio: social media, websites and web apps, AI automation, project management, trainings and video.
Static site (three.js, anime.js, Lenis). No build step.

- Edit content in `js/data.js` (folders, experience, tools).
- Hero, summary and contact text are in `index.html`.
- Live: https://olaopaolajide.vercel.app/ (Vercel), also mirrored on GitHub Pages. SEO files: robots.txt, sitemap.xml, site.webmanifest, vercel.json.
- Hero (2026-11-30): mobile-first, CSS 3D only (no three.js). Cut-out photo `assets/img/me-hero.webp` pops out of an orange disc, tool tiles orbit it, `js/hero.js` tilts the stage toward the pointer (sways on touch). `js/scene.js` (old 3D folder) is no longer loaded.
- Phones (760px and narrower) get a plain single page: Menu button, all sections stacked. Desktop keeps the tab window.
- CSS/JS are cached for a day (vercel.json), so after changing `css/` or `js/` files bump the `?v=` date on their links in `index.html`.
- "What I do" cards (2026-12-22) open their evidence: `data-open` in `index.html` is a folder key, or a key in `PORTFOLIO.evidence` (end of `js/data.js`) for Paid Ads and Training & Projects, which mix items from several folders.
