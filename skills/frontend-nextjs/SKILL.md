---
name: frontend-nextjs
description: "House rules for building Next.js website templates (App Router, TypeScript, src/, one folder per demo) — theme-wrapper layouts, server-component sections fed by typed content/ + types/ files, next/image, icon components, the house Sass tree (no CSS Modules, no Tailwind), Bootstrap or a lite grid, Font Awesome / Remix / Lucide, GSAP + SplitText + Lenis via .fade-anim / .title-animation hooks and useGsapScope, Swiper with ref controls, a 10-variant button library, react-hook-form + react-hot-toast forms, dynamic [slug] pages, always-latest packages, and a no-AI-look design pass (no purple gradients, glows, gradient text, emoji, floating loops). Use whenever the user builds or edits Next.js/React template work — a demo, section, inner page, header, slider, button, form, animation, SEO, or an HTML-to-Next port — even if they don't name the skill. New project → frontend-nextjs-starter; docs → frontend-nextjs-documentation; plain HTML → frontend-html."
---

# frontend-nextjs

How this developer builds Next.js templates, learned from their Next repos (dinevo-next —
newest and rule-bound —, saaslyn-next, ambrosia-next, arrox, orvio-next, unikon-next,
averto-next, feux-next, nicholls-next), keeping the conventions they wrote down
(react-hook-form for every form, toast-only feedback, components own their behaviour,
one SVG per file, dynamic details pages, verify before done) and fixing the bugs their own
notes list (Lenis ticker leak, double font loading, global DOM-scan hooks). Visual defaults
that read as AI-made are replaced by a designed direction (unslop method, Damir
Sokolovsky, @heydamir, CC BY 4.0).

**Code architecture comes from the house. The look comes from the direction. Animation is
always present, but every motion reveals or explains something.**

Part of the frontend-skills family:
`frontend-nextjs-starter` (new project) · `frontend-nextjs` (this — building) ·
`frontend-nextjs-documentation` (docs, preview landing, item description) ·
`frontend-html*` (plain HTML versions).

> Paths like `<frontend-html-starter>` or `<frontend-nextjs-starter>` mean that skill's folder — a
> sibling of this skill's folder (`../frontend-html-starter/` from here) when the family is installed together.

## Fast path — read only what the task needs

| Task | Read | Use from the project |
| --- | --- | --- |
| New project | (go to frontend-nextjs-starter → `scripts/scaffold.mjs`) | — |
| Add a section | components-and-data.md §2, §5 | types → content → server component → `sass/sections/_<name>.scss` |
| New page / route / details page | project-structure.md §3–5 | demo `layout.tsx`, `Breadcrumb`, `[slug]` + `generateStaticParams` |
| Any form (contact, booking, newsletter, login) | **forms.md** | `Select`, `DatePicker`, `BookingForm`, `formKit` — already in the project |
| Buttons | buttons.md | `CircleButton`, `MagneticWrap`, `_buttons-extra.scss` |
| Animation | animation.md §2–3 | hook classes, `useGsapScope` |
| Colors, fonts, look | design-direction.md §2–4 | `_variables.scss`, `next/font` in `layout.tsx` |

Before writing, look at what the starter already ships (`src/components/common/`, `src/lib/`,
`src/hooks/`) and reuse it instead of writing new code.

## References — read before writing the matching kind of code

| File | Read when |
| --- | --- |
| `references/design-direction.md` | **Always first** — colors, fonts, layout, copy, images, motion policy, slop audit |
| `references/forms.md` | **Any form**: react-hook-form pattern, custom Select, custom DatePicker, toasts |
| `references/options.md` | Bootstrap or not, icon set (Font Awesome / Remix / Lucide), always-latest rule (create-next-app, Next codemod, ensure-latest) |
| `references/buttons.md` | Any button: core `.common-btn` + library in JSX, CircleButton, MagneticWrap |
| `references/project-structure.md` | Stack/install rules, folder tree, demo routing, layouts, metadata, dynamic routes, config, code conventions |
| `references/components-and-data.md` | Any section/component: server vs client, content + types, images, icons, Swiper, forms, dropdowns, widgets, HTML→Next porting |
| `references/animation.md` | Any animation: provider contract, useGsapScope, Lenis, route changes, pins, reduced motion, past bugs |
| `references/scss-architecture.md` | Any SCSS: tokens, breakpoints, placeholders, naming, `_next-*` partials |

## Non-negotiables

1. **Latest packages, every time, never a hand-written package.json.** Next core
   (next, react, typescript, eslint, @types) comes from `npx create-next-app@latest` and is
   upgraded with `npx @next/codemod@canary upgrade latest`; everything else is `@latest` and,
   before any work on a project, `node <frontend-nextjs-starter>/scripts/ensure-latest.mjs --next`
   (options.md §3). bun/yarn/pnpm users get the equivalent commands. Check Next APIs in
   `node_modules/next/dist/docs/`, not from memory.
1b. **Options once per project:** Bootstrap (default) or no Bootstrap; icon set (Font Awesome
   Free default, Remix Icon, Lucide). Record them at the top of `_variables.scss`.
2. **Structure:** `src/app/<demo>/` (layout with theme wrapper, Preloader, Header, Footer,
   `title.template`), pages compose server sections in `<main id="main">`, data in
   `content/` typed by `types/`, icons in `icons/`, shared state in `context/`, helpers
   in `lib/`. Global CSS only in the root layout. No CSS Modules, no Tailwind.
3. **Same classes as the HTML templates** — a Next template is a port; JSX keeps every
   house class and `data-*` attribute, Sass partials are shared byte-for-byte.
4. **Direction before code** (design-direction.md §2), one per demo. Banned: purple/blue
   gradients, glow blobs, gradient text, emoji, glassmorphism, uppercase tracked labels,
   700-900 heading weights, decorative infinite loops, hype copy.
5. **Animated, calmly:** hook classes in server markup; component timelines through
   `useGsapScope`; one Lenis; reduced motion respected everywhere.
6. **Forms:** react-hook-form (`mode: "onTouched"`, `noValidate`), toast-only feedback in a
   fixed slot, `fakeRequest()` until a backend exists. **Never a native `<select>` or
   `<input type="date">`**: use the starter's `Select` and `DatePicker` through `Controller`
   (forms.md); copy and options from content files.
7. **Images:** `next/image` with static imports and real `alt`. **Icons:** the chosen set
   (Font Awesome Free / Remix classes or `lucide-react`) plus `src/icons/*` components for
   custom SVG — no emoji, no inline SVG in sections. **Buttons:** from the library
   (buttons.md), one primary + one secondary + one link per demo.
8. **Never copy `.vscode/` or run files from reference repos.**

## Workflow for building

0. **Latest first:** codemod upgrade (existing projects) + `ensure-latest.mjs --next` + lint/build.
1. **Intake.** Niche, audience, template name, demos (concept + slug each), inner pages per
   demo, brand assets, the two options (Bootstrap, icon set), extras (SEO files, docs, landing). Ask only for what matters and is
   missing; otherwise choose and say so.
2. **Direction per demo** (design-direction.md) → ramp, accent (contrast-checked), type pair
   (next/font), hero composition, signature. Show before building unless told to just build.
   Comment it at the top of `src/sass/abstracts/_variables.scss`; per-demo palette under the
   wrapper class.
3. **No project yet?** Run frontend-nextjs-starter first.
4. **Demo shell:** `src/app/<demo>/layout.tsx`, Header/Footer in `components/<demo>/`, nav
   data in `content/common/navigation.ts` (real routes only), redirect in `next.config.ts`.
5. **Sections:** types → content → server component with house classes + hook attributes →
   client child only for interactivity → `sass/sections/_<name>.scss` registered in
   `style.scss`. Niche copy with plausible data.
6. **Inner pages:** Breadcrumb (holds the `<h1>`), sections, `metadata`. Details pages as
   `[slug]` with `generateStaticParams`, `dynamicParams = false`, `notFound()`.
7. **Porting from an HTML template:** components-and-data.md §10.
8. **Verify before saying done:**
   - `npm run lint` → 0 errors; `npx tsc --noEmit -p .` → clean; `npm run build` → passes
     with no Sass warnings.
   - Browser (dev or `npm run start`) at 1440×900 and 390×844: no console errors or 404s;
     redirect, preloader, reveals, sliders, menu (Esc), forms (empty → invalid → valid),
     modals, client navigation (scroll resets, reveals replay), unknown URL → demo 404.
   - Reduced motion: everything visible, nothing moving.
   - Slop audit (design-direction.md §9) — grep `src/sass` for `gradient(`, `blur(`,
     `background-clip: text`, `uppercase`, `transition: all`, `infinite`; justify each hit.
   - No duplicate ids; no unreferenced new ids.
   - Report what was built, the direction per demo, image slots awaiting real photos (with
     prompts), and anything not verified.

## Extending an existing house Next project

Read `src/app/layout.tsx`, `context/`, the animation provider/hook, `sass/style.scss` and
one demo's components first; follow what is there (older repos use `constant/` instead of
`content/`, ScrollSmoother instead of Lenis, `useGSAPAnimations` hooks). Apply the direction
and the bug fixes to new work; propose migrating old patterns (global DOM-scan hooks →
provider + useGsapScope, ScrollSmoother → Lenis) as a separate step.
