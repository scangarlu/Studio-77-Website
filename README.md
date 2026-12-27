# Studio 77 — Website

A responsive, static marketing site for Studio 77 (interior design, NYC), built to match
the Claude Design export (`Studio 77 Website.dc.html`) and the Studio 77 Brand Guidelines.

No build step, no dependencies. Plain HTML + CSS + a little JavaScript.

## Run it locally

```bash
cd "site"
python3 -m http.server 8000
# then open http://localhost:8000
```

Or open `index.html` directly in a browser (the project-detail page needs the local
server, because it reads a `?id=` from the URL).

## Deploy

Upload the entire `site/` folder to any static host — Netlify, Vercel, GitHub Pages,
Cloudflare Pages, or plain S3. There is nothing to compile.

## Structure

```
site/
  index.html        Home
  work.html         Portfolio grid + filters
  project.html      Project detail (reads ?id=p1 … p6)
  services.html     Services + process + investment
  studio.html       About / founder
  contact.html      Consultation form
  assets/
    css/
      tokens/       Design-system tokens, copied verbatim from the Claude Design export
                    (colors, fonts, typography, spacing, base) — the single source of truth
      site.css      Layout + component styles, all derived from those tokens
    js/site.js      Nav, scroll reveals, work filters, project detail, contact form
    img/            Photography + the lamp mark (favicon)
```

## Editing content

- **Projects** (names, copy, photos, facts) live in one place: the `PROJECTS` array at the
  top of `assets/js/site.js`. Add a real photo by setting a project's `photo:` /
  `gallery:` to an image path. Projects without a photo show an on-brand placeholder tile.
- **Text** on each page is plain HTML — edit it directly.
- **Design values** (color, type, spacing) are CSS variables in `assets/css/tokens/`.
  Change a token once and it updates everywhere. Don't hardcode hex/px in the pages.
- **Photos**: drop new images into `assets/img/` and reference them. Keep them reasonably
  sized (long edge ~1600px) and they'll lazy-load below the fold automatically.

## Notes / things to confirm

- **Studio address** is **77 Bleecker st, New York**, used consistently in every page
  footer and on the contact page. Change if wrong.
- **Contact form** currently shows a success state on the client only — it does not send
  email yet. Wire it to a form service (Formspree, Basin, Netlify Forms) or your inbox.
- **Email** is `sara@studio77design.com` (footers + contact page). **Instagram** is still the
  design placeholder `@studio77design` — update to your real handle when ready.
- **Photography** uses the five inspiration interiors as project images. Swap in real
  project photos when ready (see "Editing content").
- **Accessibility**: one small caveat — the project-meta labels use the design's
  `--text-subtle` token (~3.36:1 contrast). To meet WCAG AA on that 13–14px text, change
  `.work-card__meta` in `site.css` from `var(--text-subtle)` to `var(--text-muted)`.
