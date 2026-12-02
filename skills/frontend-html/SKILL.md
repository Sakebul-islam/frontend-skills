---
name: frontend-html
description: "House rules for building static HTML website templates (ThemeForest-style, multi-demo, animated) — Dart Sass 7-1 architecture with CSS-variable tokens and the breakpoint() mixin, Bootstrap 5 grid (or a no-Bootstrap lite grid), one jQuery main.js with numbered [NN] feature blocks, GSAP + ScrollTrigger + SplitText + Lenis animation through .fade-anim / .title-animation / .counter-item hooks, Swiper, meanmenu, a 10-variant button library, a choice of Font Awesome / Remix Icon / Lucide, always-latest npm packages, and an anti-AI-look design pass (no purple gradients, glow blobs, gradient text, emoji, floating loops). Use this whenever the user builds or edits any HTML/SCSS/jQuery template work — a home variant, inner page, section, header, footer, menu, button, slider, animation, Figma/screenshot-to-HTML conversion, or \"make this look less AI\" — even if they don't name the skill. New project → frontend-html-starter first; docs → frontend-html-documentation; Next.js → frontend-nextjs."
---

# frontend-html

How this developer builds HTML templates, learned from ~30 of their repos (dinevo, zyntrix,
boostly, saaslyn, orvio, eduflow, ambrosia …), with one deliberate change: the visual
defaults that read as AI-made (purple→blue gradient, blurred glow blobs, gradient headline
words, pulsing/floating loops, uppercase tracked pills) are replaced by a designed direction
from the unslop method (Damir Sokolovsky, @heydamir, CC BY 4.0).

**Code architecture comes from the house. The look comes from the direction. Animation is
always present, but every motion reveals or explains something.**

Family (frontend-skills): `frontend-html-starter` (new project) · `frontend-html` (this) ·
`frontend-html-documentation` · `frontend-nextjs-starter` · `frontend-nextjs` ·
`frontend-nextjs-documentation` · `frontend-skills` (router).

> Paths like `<frontend-html-starter>` or `<frontend-nextjs-starter>` mean that skill's folder — a
> sibling of this skill's folder (`../frontend-html-starter/` from here) when the family is installed together.

## Fast path — read only what the task needs

| Task | Read | Use from the project |
| --- | --- | --- |
| New project | (go to frontend-html-starter → `scripts/scaffold.mjs`) | — |
| Add / change a section | markup-patterns.md (that section type) + scss-architecture.md §7–8 | `sections/_<name>.scss`, hook classes |
| Any form (contact, booking, newsletter, login) | **forms.md** | `.custom-select`, `[data-datepicker]`, `form[data-validate]` — already in main.js |
| Buttons | buttons.md §1–3 | `_button.scss`, `_buttons-extra.scss` |
| Animation / JS | js-animation.md §2 (hook table) | `fade-anim`, `title-animation`, `counter-item` … |
| Colors, fonts, look | design-direction.md §2–4 | `_variables.scss` |
| "Make it less AI" / review | design-direction.md §9–10 | — |

Before writing, `grep` the project's `main.js` TOC and `style.scss` — most behaviour and
styles already exist; reuse them instead of writing new code.

## References — read before writing the matching kind of code

| File | Read when |
| --- | --- |
| `references/design-direction.md` | **Always first** — colors, fonts, layout, copy, images, motion policy, slop audit |
| `references/forms.md` | **Any form**: field markup, custom dropdown, custom date picker, validation |
| `references/options.md` | Bootstrap or not, icon set (Font Awesome / Remix / Lucide), always-latest package rule |
| `references/project-structure.md` | Folder/page/file naming, head and script order, npm rules, what never to copy |
| `references/scss-architecture.md` | Any SCSS: tokens, breakpoints, placeholders, naming, section partial shape |
| `references/markup-patterns.md` | Any section or shared part: header, menu, breadcrumb, footer, section types, a11y |
| `references/buttons.md` | Any button: core `.common-btn` + library (roll, pill, swap, trio, rise, wipe, circle, magnetic, underline, arrow tilt) |
| `references/js-animation.md` | Any animation or JS: hook contract, load sequence, Lenis, Swiper, pins, reduced motion |

## Non-negotiables

1. **Latest packages, every time.** Before any work on a project, run
   `node <frontend-html-starter>/scripts/ensure-latest.mjs` then `copy-vendors.mjs` and
   `npm run build` (options.md §3). Never use old packages, old vendor files, or scripts
   copied from older templates. package.json is changed only by npm commands (`npm init -y`,
   `npm i <pkg>@latest`, `npm pkg set`); bun/yarn/pnpm users get the equivalent commands.
2. **Ask the options once per project:** Bootstrap (default) or no Bootstrap; icon set
   (Font Awesome Free default, Remix Icon, or Lucide). Record the answers as a comment at
   the top of `_variables.scss` and keep them on every page.
3. **Vendors from node_modules only** (copy-vendors.mjs) into `assets/js/vendor/` and
   `assets/plugins/`. No CDN libraries. Google Fonts via `@import` in `sass/fonts/_fonts.scss`.
4. **House architecture exactly:** folder names, `style.scss` numbered TOC, `@use … as *`
   partial headers, `--x` + `--x-rgb` tokens, `breakpoint()` names, `%placeholder` extends,
   BEM blocks with `-two` variant suffixes and `.v2` modifiers, `[NN]` blocks in main.js,
   `<!-- ===== x area start here ===== -->` markers.
5. **Direction before code** (design-direction.md §2), one per home variant. Banned:
   purple/blue gradients, glow blobs, gradient text, emoji, glassmorphism, uppercase tracked
   labels, 700-900 heading weights, decorative infinite loops, hype copy.
6. **Animated, calmly:** `fade-anim`, `title-animation`, `img-reveal`, `counter-item`,
   `slide-track`, `stack-cards`, `data-magnetic` hooks; reveals run once after the
   preloader; one easing family; `prefers-reduced-motion` fully respected.
7. **Buttons from the library** (buttons.md): one primary, one secondary, one text link per
   template; delete unused variants before release.
7b. **Forms: never a bare `<select>` or `<input type="date">`** — use `.custom-select` and
   `[data-datepicker]` with `form[data-validate]` (forms.md). Every field has a visible
   label, an id, a `.field-error`; one `.form-status` per form; time = a select of real slots.
8. **Never copy `.vscode/` or run files from reference repos** (one carries an auto-run
   malware task — project-structure.md §9).

## Workflow for building

1. **Latest first:** ensure-latest → copy-vendors → build (skip only if the starter just
   installed everything in this session).
2. **Intake.** Niche, audience, template name, home variants and their concepts, inner
   pages (defaults per niche in project-structure.md §3), existing brand assets, the two
   options (Bootstrap, icon set), extras. Ask only for what is missing and matters;
   otherwise choose the defaults and say so.
3. **Direction per home variant** (design-direction.md): product, character, world,
   moments, signature → ramp, accent (contrast-checked), type pair, hero composition, button
   style. Show it before building unless the user said "just build it".
4. **No project yet?** Run the frontend-html-starter workflow first.
5. **Tokens and type:** `abstracts/_variables.scss`, `fonts/_fonts.scss`; per-variant
   overrides under the body class (`.home-two { … }`).
6. **Shared parts:** header (nav = the real page list), hamburger area, preloader,
   back-to-top, breadcrumb, footer, video dialog — starter markup, styles in `layout/` and
   `components/`.
7. **Sections page by page:** markup (markup-patterns.md) → `sections/_<name>.scss`
   registered in page order → animation hooks → new `[NN]` JS block only if no hook covers
   it. Niche-specific copy with plausible data. Each home variant composes differently.
8. **Inner pages:** same head/header/footer/body class; breadcrumb after header; one `<h1>`;
   every link resolves to a real file.
9. **Verify before saying done:**
   - `npm run build` → zero Sass errors and warnings.
   - Browser at 1440×900 and 390×844: no console errors, no 404s; menu (incl. Esc),
     sliders, FAQ, video dialog, counters, reveals, buttons, back-to-top all work.
   - Emulate `prefers-reduced-motion: reduce`: everything visible, nothing moving.
   - Slop audit (design-direction.md §9); grep SCSS for `gradient(`, `blur(`,
     `background-clip: text`, `uppercase`, `transition: all`, `infinite`; justify each hit.
   - Icon names exist in the chosen set; unused button variants removed.
   - Template check per home variant (design-direction.md §10).
   - Report: what was built, options chosen, direction per variant, image slots awaiting
     real photos (with prompts), anything not verified.

## Extending an existing house template

Run the latest-packages step, then read its `style.scss`, `_variables.scss` and main.js TOC
and follow what is there — button, header and hook class names differ between repos
(`.common-btn`, `.button-v1`, `.saaslyn-1-btn`; `text-anim` vs `title-animation`). Apply
the direction rules to new work only unless the user asks for a redesign; then audit and
fix pass by pass: spacing → color → icons → copy → type → layout → details → visuals → motion.
