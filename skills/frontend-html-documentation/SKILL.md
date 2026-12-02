---
name: frontend-html-documentation
description: "Create the buyer-facing documentation for an HTML template (documentation/index.html with sticky header, searchable sidebar, scrollspy, getting started, installation, folder structure, SCSS/JS structure, customizing colors/fonts/logo/animations, credits, support, changelog), plus the ThemeForest preview landing page and the Envato item description (html-stracture.html) — in the house structure and with the same no-AI-look rules. Use this whenever the user asks for documentation, a docs page, a help guide, a preview/sales landing page, a demo showcase page, or an item description for an HTML template, even without naming the skill. For Next.js templates use frontend-nextjs-documentation."
---

# frontend-html-documentation

Every house template ships three marketing/support pieces besides the template: the
**documentation** folder, a **preview landing page**, and the **item description**. This
skill builds them from the real template so every path, class, version and page count is
correct.

> Paths like `<frontend-html-starter>` or `<frontend-nextjs-starter>` mean that skill's folder — a
> sibling of this skill's folder (`../frontend-html-starter/` from here) when the family is installed together.

## Files in this skill

| Path | Use |
| --- | --- |
| `assets/documentation/` | Documentation template: `index.html` + `assets/css/doc.css` + `assets/js/doc.js` (scrollspy, nav search, mobile sidebar; no dependencies) + placeholder logo/favicon |
| `references/landing-and-docs.md` | Preview landing section order and markup, documentation nav, item description structure, HTML vs Next differences |

## Rules

- **Facts come from the template, not from memory.** Before writing, read the template's
  `package.json` (`npm ls --depth=0` for real versions), `style.scss` TOC, `_variables.scss`,
  `main.js` TOC, and list its pages (`ls *.html`). Counts (home pages, inner pages), file
  paths and library names must match.
- Latest packages: if the template's dependencies are outdated, run
  frontend-html-starter's `ensure-latest.mjs` first so the docs list current versions.
- Same design rules as the templates (frontend-html → design-direction.md): quiet neutral
  ramp + the template's accent, no gradients/glows/emoji/hype copy. Write for buyers who may
  not code: short steps, real commands, one consistent support statement.
- Avoid the old boilerplate bugs: another template's name in `<title>`, duplicate section
  ids, contradictory support hours, paths that don't exist, a "Change colors" step pointing
  at a Next path in an HTML doc.

## Workflow — documentation

1. Copy `assets/documentation/` into `<template>/documentation/`.
2. Replace every `__PLACEHOLDER__` (`grep -rn "__[A-Z_]*__" documentation`): name, tagline,
   slug, dates, author, support URL and response time, counts, font names, UI libraries
   (Bootstrap yes/no and the icon set actually used).
3. Match the accent in `doc.css` (`--accent`, `--accent-ink`) to the template's
   `--accent-color`; swap `assets/images/logo.svg` / `favicon.svg` for the template's.
4. Adjust sections to the template: list the real optional libraries, add a section per
   special feature (booking form, filters, dark variant), extend the animation table with any
   extra hooks the template defines.
5. Check in a browser: sidebar scrollspy follows, search filters the nav, mobile menu opens
   and closes on Esc, every in-page link resolves, no console errors.

## Workflow — preview landing (when asked)

Build it as its own small project with frontend-html-starter (same stack, same Sass
architecture), then follow references/landing-and-docs.md §1 for the section order: header
with Demos/Features/Documentation/Support + Purchase, hero with counters and demo strip, demo
grid (real screenshots of each home), inner pages marquee, features grid, responsive
section, FAQ, CTA. Demo links point to the deployed template pages.

## Workflow — item description (when asked)

Write `html-stracture.html` (the house file name) per references/landing-and-docs.md §3:
Envato-allowed tags only, version-2 structure with `item-description__*` ids, real page list
and tech stack versions from `npm ls`, concrete copy without hype words or emoji.
