---
name: frontend-nextjs-starter
description: "Create a brand-new Next.js (App Router, TypeScript, src/) template project in the house structure — runs the official npx create-next-app@latest (Next core versions come from Next itself), asks Bootstrap or not and the icon set (Font Awesome Free, Remix Icon, Lucide), installs GSAP, Lenis, Swiper, react-hook-form, react-hot-toast and Sass at the newest versions, then copies a tested starter: next/font layout, leak-free AnimationProvider, Preloader, Header, mobile menu, Footer, Hero, Breadcrumb, dialog VideoModal, button components, formKit, content/types/icons, house Sass tree, demo route and 404. Also keeps existing Next projects current (Next codemod + ensure-latest). Use whenever the user wants to start or scaffold a new Next.js / React template or landing project, says \"new Next project\", \"Next.js starter\", \"create-next-app\", or asks to update a Next project's packages, even without naming the skill. Then build with frontend-nextjs."
---

# frontend-nextjs-starter

Scaffolds a new Next.js template in the house structure from a starter that was built,
linted, type-checked and browser-tested (Next 16.4 / React 19.3 at the time of writing —
the installer always fetches the newest). Afterwards every build step follows
**frontend-nextjs** (read its `references/design-direction.md` and `references/options.md` first).

## What the starter adds (`assets/starter/`)

```
next.config.ts                     "/" → default demo redirect
src/app/layout.tsx                 next/font CSS vars, global CSS in order (Bootstrap option, icon-set option,
                                   swiper, lenis, house Sass), AppProviders, BackToTop, VideoModal, Toaster
src/app/not-found.tsx
src/app/home-one/                  demo route: layout.tsx (theme wrapper, skip link, Preloader, Header, Footer,
                                   title.template) · page.tsx · about/page.tsx · [...slug]/page.tsx → notFound · not-found.tsx
src/context/                       AppProviders · AnimationProvider (house hook contract) · MobileMenuContext · VideoModalContext
src/hooks/useGsapScope.ts          component-owned GSAP, reverted on unmount
src/lib/                           motion · lenis (single instance) · preloader · formKit (RHF + toast) · format
src/components/common/             Preloader · BackToTop · VideoModal (<dialog>) · Breadcrumb · MobileMenu ·
                                   CircleButton · MagneticWrap
src/components/home-one/           Header (sticky/transformed) · Footer · Hero
src/content/ + src/types/          navigation (one source for nav, mobile menu, footer) · home-one/home.ts
src/icons/                         chrome icons as components (Menu, Close, ChevronDown, Plus, Minus, Phone,
                                   Mail, Instagram, Facebook, X, ArrowRight) — independent of the icon-set option
src/assets/images/                 placeholder logo, preloader mark, hero slot (SVG, static imports)
src/sass/                          house Sass tree (same as the HTML templates) + _buttons-extra library,
                                   _video-dialog, _bootstrap-lite (no-Bootstrap option), layout/_next-mobile-menu
scripts/scaffold.mjs               one-command new project (create-next-app, installs, starter, options, slug rename, lint+build)
scripts/ensure-latest.mjs          `--next`: upgrades every non-core package to the newest allowed version
```

## Rules

- **Next.js core comes from Next's installer only:** `npx create-next-app@latest` decides
  the versions of next, react, react-dom, typescript, eslint, eslint-config-next and @types.
  Don't override them by hand; on existing projects upgrade them with
  `npx @next/codemod@canary upgrade latest`.
- **Everything added on top is installed `@latest`**, and on every later task
  `ensure-latest.mjs --next` keeps it newest (held back only when a peer range forbids the
  newest major — it prints why).
- Never write `package.json` by hand (create-next-app writes it; `npm i` / `npm pkg set`
  change it). bun/yarn/pnpm users: `--use-bun|--use-yarn|--use-pnpm` and their add commands.
- `--no-cache-components` and `--no-react-compiler`: the house code is not written for them.
- npm 11 may report install scripts "not yet covered" (`@parcel/watcher` from sass). The
  build works without it; tell the user, never approve on their behalf.
- Never copy `.vscode/` or anything else from older reference repos.

## Steps

Replace `<skill>` with this skill's folder and `<name>` with the project folder.

1. **Ask** (one message; defaults in brackets): project name, template name + tagline,
   first demo concept and its slug (e.g. `cloud-kitchen`), author, **Bootstrap? [yes]**,
   **icon set: Font Awesome Free / Remix Icon / Lucide [Font Awesome Free]**, optional
   libraries (lightbox `yet-another-react-lightbox`,
   marquee `react-fast-marquee`, parallax `simple-parallax-js`).

   If the user gives no demo slug, derive it from the concept in kebab-case
   (`cloud-kitchen`, `bookkeeping`, `yoga-studio`) and say which one you picked.

2. **Run the scaffold script — this does steps 2–6 and the lint/build check in one run**
   (official `npx create-next-app@latest` with the house flags, house packages `@latest`,
   boilerplate removed, starter copied, Bootstrap and icon options applied, `home-one`
   renamed to the slug everywhere incl. the redirect) and prints the placeholders to fill:
   ```bash
   node <skill>/scripts/scaffold.mjs <name> --slug <demo-slug> [--no-bootstrap] [--icons fontawesome|remix|lucide] [--with lightbox,dates,marquee,parallax]
   ```
   Then continue at step 7. Use the manual steps below only if the script cannot run
   (for example the user wants bun/yarn/pnpm).

   **Manual fallback — create the app with the official installer**
   ```bash
   npx create-next-app@latest <name> --ts --eslint --app --src-dir --no-tailwind --no-react-compiler --no-cache-components --import-alias "@/*" --use-npm --disable-git
   cd <name>
   ```

3. **Install the house packages at latest**
   ```bash
   npm i gsap@latest lenis@latest swiper@latest react-hook-form@latest react-hot-toast@latest
   npm i -D sass@latest
   ```
   Options:
   - Bootstrap: `npm i bootstrap@latest react-bootstrap@latest` — no Bootstrap: skip, and in
     step 5 delete the bootstrap import in `layout.tsx` and uncomment
     `@use "vendors/bootstrap-lite" as *;` in `src/sass/style.scss`.
   - Icons: `npm i @fortawesome/fontawesome-free@latest` **or** `npm i remixicon@latest`
     **or** `npm i lucide-react@latest`; keep the matching import line in `layout.tsx`
     (Font Awesome is the active one by default; Lucide needs no CSS import).
   - Optional libraries from step 1, each `@latest`.

4. **Remove the boilerplate and copy the starter**
   ```bash
   rm -f src/app/page.tsx src/app/page.module.css src/app/globals.css
   cp -r <skill>/assets/starter/. .
   rm -rf .next
   ```
   PowerShell: `Remove-Item src\app\page.tsx, src\app\page.module.css, src\app\globals.css -ErrorAction SilentlyContinue; Copy-Item -Recurse -Force <skill>\assets\starter\* .; Remove-Item -Recurse -Force .next -ErrorAction SilentlyContinue`
   Keep create-next-app's `AGENTS.md` (it points agents to `node_modules/next/dist/docs/`).

5. **Apply the options** in `src/app/layout.tsx` and `src/sass/style.scss` (see step 3).

6. **Rename the demo.** Rename `src/app/home-one`, `src/components/home-one`,
   `src/content/home-one`, `src/types/home-one` to the concept slug; update the wrapper
   class, hrefs in `content/common/navigation.ts`, Header/Footer links and the redirect in
   `next.config.ts`. Check: `grep -rn "home-one" src next.config.ts`.

7. **Fill placeholders**: every `__NAME__` token in `src/`. Write the options and the
   direction (frontend-nextjs → design-direction.md) as a comment at the top of
   `src/sass/abstracts/_variables.scss`; set ramp, accent and fonts (change the `next/font`
   imports in `layout.tsx`, keep `--ff-<fontname>` names in sync with the role aliases).
   Check: `grep -rn "__[A-Z_]*__" src`.

8. **Verify**
   ```bash
   node <skill>/scripts/ensure-latest.mjs --next
   npm run lint
   npx tsc --noEmit -p .
   npm run build
   ```
   All clean. Then `npm run dev` (or `npm run start`) and check in a browser: `/`
   redirects, preloader leaves, hero headline rises, footer reveals on scroll, back-to-top
   appears, header hides on scroll down and returns on scroll up, mobile menu opens /
   expands / closes on Esc, client navigation resets scroll and replays reveals, unknown URL
   shows the demo 404, no console errors.

9. **Hand over** to frontend-nextjs for sections, inner pages and more demos.

## Keeping an existing Next project current

```bash
npx @next/codemod@canary upgrade latest          # next, react, eslint-config-next (+ codemods)
node <skill>/scripts/ensure-latest.mjs --next    # everything else, newest allowed
npm run lint && npx tsc --noEmit -p . && npm run build
```
