# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

The marketing website for **AI Sakhi** — an AI-literacy initiative for women by the Aakshya Foundation. It is a **plain static website**: HTML/CSS/JS files served as-is, with **no build step, no npm, and no backend**. Open the files in a browser or host the folder anywhere.

## Structure

- `*.html` (root) — the 12 pages: `index`, `about`, `learn-ai`, `ai-tools`, `ai-ambassador`, `impact`, `resources`, `events`, `blog`, `partners`, `contact`, `join`. Each is a thin shell: `<head>` links the shared CSS/JS, `<body>` holds a `<x-dc data-dc-root="page_…">` element containing that page's markup.
- `css/styles.css` — all shared design styles (font-driven utility classes, keyframes, component styles). Most per-element styling is still **inline `style="…"`** in the page markup; this file holds the class-based rules + the `x-dc` visibility guard.
- `js/support.js` — the **runtime** (see below). Shared by every page.
- `js/app.js` — this site's data/logic: the `SiteNav` + `SiteFooter` components, every page's logic class, and the link map. Shared by every page; each page mounts only the component named by its `data-dc-root`.
- `assets/` — brand SVG logos.
- `dc/` — the **original DesignContent source files** (`*.dc.html`) the site was authored from. These are an archive/reference; the root `*.html` + `css` + `js` are what actually ship. Editing `dc/` does nothing unless you regenerate (there is no generator in the repo anymore — see history).

## How a page renders (the runtime)

`js/support.js` is a small from-scratch reimplementation of the proprietary DesignContent runtime (which was never in the repo). It runs in the browser on `DOMContentLoaded`:

1. Finds `<x-dc data-dc-root="…">` and instantiates the matching component registered in `js/app.js`.
2. Compiles the markup, handling the directives: `{{ expr }}` interpolation (text + attributes), `sc-for` lists, `sc-if` conditionals, `style-hover`/`style-focus`, the `onClick`/`onChange`/`onSubmit` events, and `dc-import` (mounts `SiteNav`/`SiteFooter` from the registry — no fetch, so `file://` works).
3. Reveals the page (the CSS hides `x-dc` until mounted to avoid a flash of raw `{{ }}`).

**Reactivity is binding-level**: a component's `setState` recomputes `renderVals()` and updates only the dependent text nodes / attributes / `sc-for` blocks — so CSS animations (floaty cards, the impact counters, the journey reveal) and input focus survive updates. The link map rewrites `href="Foo.dc.html"` → the `.html` slug at render time.

Because content is rendered by `js/support.js` at load, **the site requires JavaScript**. There is a `<noscript>` reveal so something still shows without JS, but the interactive widgets won't run.

## Editing guidance

- **Page content / layout** → edit the markup inside `<x-dc>` in the page's root `*.html`. The directives (`{{ }}`, `sc-for`, `sc-if`, `dc-import`) work because `support.js` interprets them.
- **Per-page data or behavior** (the tool list, blog posts, carousel facts, form handling, etc.) → edit that page's `class Component` in `js/app.js` — specifically its `state`, data arrays, and `renderVals()` (the object it returns is the binding scope; every `{{ name }}` in the markup must resolve to a key there).
- **Nav / footer** (shared) → edit the `SiteNav` / `SiteFooter` registration in `js/app.js`. The nav highlights the current page via the `active` prop passed in each page's `<dc-import name="SiteNav" active="…">`.
- **Adding/renaming a page** → create the root `*.html` (copy an existing one's head + `<x-dc data-dc-root="page_<slug>">`), add a matching `page_<slug>` registration in `js/app.js`, and add the new file to the `SiteNav`/`SiteFooter`/link-map entries in `js/app.js`.
- **Shared classes / keyframes / fonts** → `css/styles.css`. Brand palette: purple `#6E3FF3`, deep indigo `#2A1B4A`, accent pink `#E94D9B`, CTA gradient `linear-gradient(135deg,#6E3FF3,#E94D9B)`. Fonts: Poppins (headings) + Nunito (body).

## Notes

- The home page intentionally ships a **single hero** (the "Photo" variant). The original had three switchable hero variants; the others and the switcher were removed.
- The proprietary runtime and the `assets/*.png` logos were never in the repo — `js/support.js` is reimplemented and the logos are generated SVGs.
- Most images are remote (Unsplash); fonts load from Google Fonts. Both need internet at view time.

## Preview locally

Just open `index.html`, or serve the folder (avoids any `file://` quirks):

```bash
python -m http.server 8000   # then open http://localhost:8000
```
