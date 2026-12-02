---
name: frontend-nextjs-documentation
description: "Create the buyer-facing documentation for a Next.js template (documentation/index.html covering requirements, npm install / dev / build / start, src/ folder structure, demo routing, editing content/ files, images with next/image, colors, next/font fonts, animation hooks, forms, SEO metadata, environment variables, deploying, updating packages with the Next codemod, credits, support, changelog), plus the preview landing page and the Envato item description — in the house structure with the no-AI-look rules. Use this whenever the user asks for documentation, a docs/help page, a preview or sales landing page, or an item description for a Next.js / React template, even without naming the skill. For plain HTML templates use frontend-html-documentation."
---

# frontend-nextjs-documentation

Builds the documentation, preview landing and item description for a Next.js template from
the real project, so routes, file paths, versions and counts are correct.

> Paths like `<frontend-html-starter>` or `<frontend-nextjs-starter>` mean that skill's folder — a
> sibling of this skill's folder (`../frontend-html-starter/` from here) when the family is installed together.

## Files in this skill

| Path | Use |
| --- | --- |
| `assets/documentation/` | Next.js documentation template: `index.html` (install, scripts table, `src/` tree, routing, content files, images, colors, fonts, animations, forms, SEO, env, deploy, updates) + `assets/css/doc.css` + `assets/js/doc.js` + placeholder logo/favicon |
| `references/landing-and-docs.md` | Preview landing section order and markup, documentation nav, item description structure, HTML vs Next differences |

## Rules

- **Facts from the project:** read `package.json` + `npm ls --depth=0` (real versions),
  `src/app` (list demos and routes), `src/content`, `next.config.ts` (default redirect),
  `src/app/layout.tsx` (fonts, Bootstrap/icon options), `src/sass/abstracts/_variables.scss`.
- **Latest first:** if the project is behind, upgrade it before documenting
  (`npx @next/codemod@canary upgrade latest`, then frontend-nextjs-starter's
  `ensure-latest.mjs --next`), so the docs state current versions and commands.
- The documentation is a static page (no Next app) so buyers can open it from the zip;
  host it as `documentation/` next to the source folder or in the landing project.
- Same design rules as the templates: quiet ramp + the template's accent, no
  gradients/glows/emoji/hype; plain steps for buyers who may not code.

## Workflow — documentation

1. Copy `assets/documentation/` to `<package>/documentation/`.
2. Replace every `__PLACEHOLDER__` (`grep -rn "__[A-Z_]*__" documentation`): name, slugs,
   Next version, counts, dates, author, support, fonts, UI libraries.
3. Adapt sections: list every demo route and its inner pages in "Routing and demos"; add
   the content file for each demo; document any API/form endpoint the buyer must wire
   (replace `fakeRequest()`); add env variables the project actually reads
   (`grep -rn "process.env" src`).
4. Match `doc.css` accent and logo to the template.
5. Check in a browser: scrollspy, search, mobile sidebar (Esc), all in-page links, no
   console errors.

## Workflow — preview landing and item description (when asked)

Same as frontend-html-documentation, using the Next variant in
references/landing-and-docs.md §4: demo links to the deployed Next routes (no `.html`),
title/h1 "Next.js Template", feature chips Next.js / React / TypeScript, tech stack with real
versions, documentation link to the Next docs.
