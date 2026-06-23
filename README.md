# AI Sakhi — Website

The marketing website for **AI Sakhi**, an AI-literacy initiative for women by the
Aakshya Foundation. Plain **static HTML / CSS / JS** — no build step, no npm, no
backend.

## Run it

- **Open** `index.html` in a browser, or
- **Serve** the folder (recommended):
  ```bash
  python -m http.server 8000     # then open http://localhost:8000
  ```
- **Deploy:** upload the whole folder to any static host (GitHub Pages, Netlify,
  Vercel, S3, nginx…). No server-side step.

> The pages render via `js/support.js` in the browser, so **JavaScript must be
> enabled**. Most images come from Unsplash and fonts from Google Fonts, so an
> internet connection is needed when viewing.

## Pages

`index.html`, `about.html`, `learn-ai.html`, `ai-tools.html`,
`ai-ambassador.html`, `impact.html`, `resources.html`, `events.html`,
`blog.html`, `partners.html`, `contact.html`, `join.html`.

## Project layout

```
*.html        the 12 pages (page shell + markup)
css/styles.css  shared styles (utility classes, keyframes); most styling is inline
js/support.js   the small runtime that renders the pages + wires interactivity
js/app.js       the site's components (nav, footer), page logic, and link map
assets/         brand logos (SVG)
dc/             original DesignContent (.dc.html) source files — archive/reference
```

## Editing

- **Content / layout** → the markup inside `<x-dc>` in a page's `.html`.
- **Page data & behavior** (tool lists, posts, carousels, forms) → that page's
  `class Component` in `js/app.js`.
- **Nav / footer** (shared) → the `SiteNav` / `SiteFooter` blocks in `js/app.js`.
- **Shared styles / colors / fonts** → `css/styles.css`.

See [CLAUDE.md](CLAUDE.md) for how the runtime and the `{{ }}` / `sc-for` /
`sc-if` / `dc-import` directives work.
