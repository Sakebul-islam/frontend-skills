---
name: frontend-html-starter
description: "Create a brand-new HTML + SCSS + JS template project (starter pack) in the house structure — asks Bootstrap or no Bootstrap and the icon set (Font Awesome Free, Remix Icon or Lucide), copies a verified starter (index.html with preloader, header, mobile menu, hero, footer, dialog video modal; full 7-1 Sass tree with tokens, breakpoint mixin, placeholders, button library and a no-Bootstrap lite grid; jQuery main.js with Lenis, GSAP reveals, SplitText, counters, Swiper, button effects, back-to-top), installs every library with npm at the newest version, copies vendor files into assets/ and wires plugins.css and the script tags. Also keeps existing projects on the latest packages (ensure-latest.mjs). Use this whenever the user wants to start, scaffold or set up a new HTML template, static site or landing page project, says \"new HTML project\", \"HTML starter\", \"start a template\", or asks to update a project's packages, even without naming the skill. After scaffolding, build with frontend-html."
---

# frontend-html-starter

Scaffolds a new HTML template project in the house structure from a starter that was
installed, compiled and browser-tested (jQuery 4, GSAP 3.15, Lenis, Swiper 14, Sass 1.108 at
the time of writing — the scripts always fetch whatever is newest). Afterwards every build
step follows **frontend-html** (read its `references/design-direction.md` and
`references/options.md` first).

## Contents of this skill

```
assets/starter/index.html                    skip link, preloader, back-to-top ring, hamburger drawer, header,
                                             asymmetric hero, footer, <dialog> video modal; inline-SVG chrome icons
assets/starter/sass-watch.txt
assets/starter/assets/sass/                  style.scss (numbered TOC) · abstracts (_variables, verbatim house
                                             _mixins/_extend/_container) · base (_typography, _common, _animation,
                                             _section-gap 128/64, _helpers) · layout (_header, _mobile-menu,
                                             _breadcrumb, _footer) · components (_button, _buttons-extra library,
                                             _section-header, _preloader, _backToTop, _video-dialog) · sections/_hero
                                             · vendors (_normalize, _bootstrap-lite for no-Bootstrap projects)
assets/starter/assets/js/main.js             [00]–[19]: Lenis, mobile menu, backgrounds, sticky header, hover-active,
                                             counters, marquee, year, back-to-top, video dialog, sliders, fade-anim,
                                             SplitText titles, image reveal, stacking cards, parallax, preloader →
                                             runPageAnimations, Lucide icons, button effects
assets/starter/assets/images/                placeholder logo, logo-light, preloader mark, favicon, hero slot (SVG)
scripts/scaffold.mjs                         one-command new project (copy, npm init, installs @latest, options, vendors, build)
scripts/copy-vendors.mjs                     node_modules → assets/js/vendor + assets/plugins, writes plugins.css,
                                             prints the <script> block in load order
scripts/ensure-latest.mjs                    upgrades every dependency to the newest version the stack allows
```

## Rules

- **Newest packages only.** Install with `@latest`; on any existing project run
  `ensure-latest.mjs` before working. Never copy vendor files from older templates or CDNs.
- `package.json` is created by `npm init -y` and changed only by `npm i` / `npm pkg set`.
  If the user prefers bun, yarn or pnpm, use that tool's equivalent commands.
- npm 11 may list packages with install scripts "not yet covered" (sass's optional
  `@parcel/watcher`). `sass --watch` works without it; tell the user, don't approve it for them.
- Never copy `.vscode/` or anything else from older reference repos.

## Steps

Replace `<skill>` with this skill's folder and `<project>` with the new folder.

1. **Ask** (one message; defaults in brackets): template name + tagline, niche, author /
   developer, **Bootstrap? [yes]**, **icon set: Font Awesome Free / Remix Icon / Lucide
   [Font Awesome Free]**, optional libraries (lightbox `magnific-popup`, filter grid
   `isotope-layout imagesloaded`, charts `apexcharts`, image parallax `simple-parallax-js`).
   Custom dropdowns, date pickers and form validation are built into the starter — no plugin.

2. **Run the scaffold script — this does steps 2–5 and 7 in one deterministic run** (copy,
   `npm init -y`, every package `@latest`, bootstrap-lite, copy-vendors, paste the script
   block, npm scripts, `.gitignore`, build) and prints the placeholders still to fill:
   ```bash
   node <skill>/scripts/scaffold.mjs <project> [--no-bootstrap] [--icons fontawesome|remix|lucide] [--with magnific-popup,isotope,apexcharts,parallax]
   ```
   Then continue at step 6. Use the manual steps below only if the script cannot run
   (for example a package manager other than npm).

   **Manual fallback — copy the starter**
   ```bash
   mkdir -p <project> && cp -r <skill>/assets/starter/. <project>/
   ```
   PowerShell: `New-Item -ItemType Directory -Force <project>; Copy-Item -Recurse -Force <skill>\assets\starter\* <project>\`

3. **Create package.json and install the newest versions** (inside `<project>`)
   ```bash
   npm init -y
   npm i -D sass@latest
   npm i jquery@latest gsap@latest lenis@latest swiper@latest szmigiel-meanmenu@latest jquery.marquee@latest
   ```
   Then the options:
   - Bootstrap: `npm i bootstrap@latest` — no Bootstrap: skip it and uncomment
     `@use "vendors/bootstrap-lite" as *;` in `assets/sass/style.scss`.
   - Icons: `npm i @fortawesome/fontawesome-free@latest` **or** `npm i remixicon@latest`
     **or** `npm i lucide@latest`.
   - Optional libraries chosen in step 1, each `@latest`.

4. **Copy vendors and generate plugins.css**
   ```bash
   node <skill>/scripts/copy-vendors.mjs
   ```
   Paste the printed `<script>` block over `<!-- __VENDOR_SCRIPTS__ -->` in index.html
   (main.js stays last).

5. **Scripts and ignore file**
   ```bash
   npm pkg set scripts.watch="sass --watch assets/sass/style.scss:assets/css/style.css"
   npm pkg set scripts.build="sass --no-source-map --style=expanded assets/sass/style.scss:assets/css/style.css"
   ```
   Create `.gitignore` containing `node_modules/`.

6. **Fill placeholders.** Replace every `__NAME__` token in `index.html`,
   `assets/sass/style.scss` (header block) and `assets/js/main.js` (header). Write the
   options and the five direction lines at the top of `_variables.scss`
   (frontend-html → design-direction.md), then set ramp, accent and fonts there and in
   `fonts/_fonts.scss`. Leftovers: `grep -rn "__[A-Z_]*__" --include=*.html --include=*.scss --include=*.js .`

7. **Compile and check**
   ```bash
   npm run build
   ```
   Zero errors and warnings. Serve (`npx serve .` or `npx http-server .`) and check in a
   browser: no console errors, no 404s, preloader leaves, hero reveals, menu opens at mobile
   width and closes on Esc, back-to-top appears after scrolling.

8. **Hand over** to frontend-html for variants, sections, buttons and inner pages.

## Keeping an existing project current

```bash
node <skill>/scripts/ensure-latest.mjs        # --dry to only report
node <skill>/scripts/copy-vendors.mjs
npm run build
```
Then re-check the pages in a browser (major versions can change plugin APIs; read the
package's changelog when a major version jumps).
