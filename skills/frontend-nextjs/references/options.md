# Setup options: Bootstrap, icon set, always-latest packages (Next.js)

Ask at the start of a new project (or read from an existing one) and keep for every page.

## 1. Bootstrap or not

| | Bootstrap (house default) | No Bootstrap |
| --- | --- | --- |
| Install | `npm i bootstrap@latest react-bootstrap@latest` | nothing |
| CSS | `import "bootstrap/dist/css/bootstrap.min.css"` first in `src/app/layout.tsx` | delete that import; enable `@use "vendors/bootstrap-lite" as *;` in `src/sass/style.scss` |
| Markup | identical class names (`container`, `row`, `col-*`, `d-*`, `ratio`, `visually-hidden`, `breadcrumb`, `form-control` …) | identical (bootstrap-lite re-implements them) |
| Components | react-bootstrap `Accordion`, `Tab`, `Nav`, `Offcanvas`, `Collapse` | `<details>` FAQ, small client components for tabs |
| Modal | starter `VideoModal` is a native `<dialog>` either way | same |

Default: Bootstrap. Never load both.

## 2. Icon set (content icons)

Starter chrome icons are components in `src/icons/` (Menu, Close, ChevronDown, Plus, Minus,
Phone, Mail, Instagram, Facebook, X, ArrowRight), so they work with any choice. Pick ONE set
for section icons:

| Set | Install | Use | Notes |
| --- | --- | --- | --- |
| Font Awesome Free (default) | `npm i @fortawesome/fontawesome-free@latest` | `import "@fortawesome/fontawesome-free/css/all.min.css"` in layout.tsx; `<i className="fa-solid fa-calendar-days" aria-hidden="true" />` | Free styles only (`fa-solid`, `fa-regular` subset, `fa-brands`) — no Pro `fa-light/thin/sharp/duotone/chisel` |
| Remix Icon | `npm i remixicon@latest` | `import "remixicon/fonts/remixicon.css"` in layout.tsx; `<i className="ri-calendar-line" aria-hidden="true" />` | `-line` / `-fill` variants |
| Lucide | `npm i lucide-react@latest` | `import { CalendarDays } from "lucide-react"; <CalendarDays size={20} strokeWidth={1.75} aria-hidden />` | tree-shaken components, no CSS; no brand logos (keep `src/icons` socials) |

Store icon *names* in content files (`icon: "calendar-days"`) only for the font sets; for
Lucide store the component (`icon: CalendarDays`) and type it as `LucideIcon`.

## 3. Always the latest packages

The user's rule: newest versions every time a skill runs; nothing old.

- **Next.js core comes only from Next's own installer:** `npx create-next-app@latest`
  installs `next`, `react`, `react-dom`, `typescript`, `eslint`, `eslint-config-next`,
  `@types/*` at the versions the current Next release supports. Don't override them with
  manual `@latest` installs.
- **Existing project, Next core:** upgrade with Next's official command
  `npx @next/codemod@canary upgrade latest` (it bumps next/react/eslint-config-next and runs
  the codemods), then lint/build.
- **Everything we add on top** (bootstrap, react-bootstrap, gsap, lenis, swiper,
  react-hook-form, react-hot-toast, icons, sass, …): at the start of every task run
  ```bash
  node <frontend-nextjs-starter>/scripts/ensure-latest.mjs --next
  ```
  It skips the Next core packages and upgrades the rest to their newest versions allowed by
  installed peer ranges (prints why when something is held back).
- Then verify: `npm run lint`, `npx tsc --noEmit -p .`, `npm run build`.
- Check APIs of the installed Next version in `node_modules/next/dist/docs/` (create-next-app's
  AGENTS.md says the same) instead of relying on memory.
- package.json only changes through npm/next commands. bun/yarn/pnpm: `--use-bun` etc. on
  create-next-app and the matching add/outdated commands.
