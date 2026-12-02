# Setup options: Bootstrap, icon set, always-latest packages

Ask these at the start of a new project (or read them from an existing project) and keep
them for every page.

## 1. Bootstrap or not

| | Bootstrap (house default) | No Bootstrap |
| --- | --- | --- |
| Install | `npm i bootstrap@latest` | nothing |
| CSS | `bootstrap.min.css` in `plugins.css` (copy-vendors does it) | enable `@use "vendors/bootstrap-lite" as *;` in `style.scss` |
| Markup | identical — same `container/row/col-*`, `d-*`, `justify-content-*`, `ratio`, `visually-hidden`, `breadcrumb`, `form-control` classes | identical (bootstrap-lite re-implements exactly those) |
| JS components | Bootstrap JS available (`bootstrap.bundle.min.js`): accordion, collapse, tabs, offcanvas | not available — FAQ uses `<details><summary>`, tabs need a small `[NN]` block |
| Modal | native `<dialog>` either way (starter `#globalVideoModal`) | same |
| Pick when | many pages, forms, accordions/tabs, buyer expects Bootstrap | lean landing pages, minimal CSS, the user asks |

Default to Bootstrap when the user has no preference (every house template ships it).
Never load both Bootstrap and bootstrap-lite.

FAQ without Bootstrap:
```html
<div class="faq__list">
  <details class="faq__item fade-anim" name="faq">
    <summary class="item-question">Can I change a booking?</summary>
    <div class="item-answer"><p>Yes, up to two hours before …</p></div>
  </details>
</div>
```
(`name="faq"` makes the group exclusive in current browsers; style the marker with
`summary::-webkit-details-marker { display: none }` and a CSS plus/minus.)

## 2. Icon set (content icons)

Chrome icons in the starter (menu, close, chevrons, arrows, contact, socials, back-to-top,
mobile-menu plus/minus) are inline SVG / CSS, so they work with any choice. Pick ONE set for
section icons:

| Set | Install | Markup | Notes |
| --- | --- | --- | --- |
| Font Awesome Free (house default) | `npm i @fortawesome/fontawesome-free@latest` | `<i class="fa-solid fa-calendar-days" aria-hidden="true"></i>` | Free styles only: `fa-solid`, `fa-regular` (subset), `fa-brands`. The source templates used FA Pro (`fa-light`, `fa-thin`, `fa-sharp`, `fa-duotone`, `fa-chisel`) — not available. Check a name: `grep -c "\.fa-NAME:" node_modules/@fortawesome/fontawesome-free/css/all.css` |
| Remix Icon | `npm i remixicon@latest` | `<i class="ri-calendar-line" aria-hidden="true"></i>` (`-line` / `-fill`) | copy-vendors copies `remixicon.css` + fonts to `assets/plugins/remixicon/`. Check: `grep -c "\.ri-NAME:" node_modules/remixicon/fonts/remixicon.css` |
| Lucide | `npm i lucide@latest` | `<i data-lucide="calendar-days" aria-hidden="true"></i>` | main.js `[18] initIcons` turns them into SVG (`lucide.createIcons()`); stroke icons match the starter chrome best. No brand logos — keep the starter's social SVGs. Names: lucide.dev/icons |

Use the same size per context (16–20px in UI, 24–32px in feature cards) and the text role
color. Never emoji.

## 3. Always the latest packages

The user's rule: every package is the newest version, every time a skill runs — never old
packages, old vendor files or old scripts copied from reference repos.

- New project: install with `@latest` (starter steps).
- **Every time the skill is used on a project** (new or existing), first run:
  ```bash
  node <frontend-html-starter>/scripts/ensure-latest.mjs
  node <frontend-html-starter>/scripts/copy-vendors.mjs
  npm run build
  ```
  `ensure-latest` upgrades every dependency to its newest published version with
  `npm i <pkg>@<version>`; if another installed package's peer range forbids the newest
  major it installs the newest allowed version and prints why. `copy-vendors` then replaces
  the files in `assets/js/vendor` and `assets/plugins` with the fresh builds.
- Never download vendor files from CDNs or copy them from older templates; never pin an old
  version from memory. Check current versions with `npm view <pkg> version`.
- package.json is only ever changed by npm commands. bun/yarn/pnpm users: same flow with
  their commands (`bun add pkg@latest`, `yarn add pkg@latest`, `pnpm add pkg@latest`;
  `bun outdated` / `yarn outdated` / `pnpm outdated` to check).
