# Next.js project structure, routing and config

Learned from the house Next.js templates (dinevo-next Nov 2026 = newest and rule-bound,
saaslyn-next, ambrosia-next, arrox, orvio-next, unikon-next, averto-next, feux-next,
nicholls-next). When they disagree, dinevo-next's conventions win; its written rules are
quoted where they apply. Starter files: `frontend-nextjs-starter/assets/starter/`.

## Contents
1. Stack and install rules
2. Folder tree
3. Routing: one folder per demo
4. Layouts (root and demo)
5. Pages, metadata, dynamic routes, 404
6. Config files
7. Code conventions
8. Never copy

---

## 1. Stack and install rules

Next.js, React, TypeScript (versions from create-next-app@latest) · `src/` dir · alias `@/*`
→ `./src/*` · Bootstrap 5 CSS + react-bootstrap (Accordion, Offcanvas, Tabs; no Bootstrap JS
bundle) — or no Bootstrap with the bootstrap-lite partial (options.md) · Sass (global house stylesheet, **no CSS Modules, no Tailwind**) ·
GSAP (+ ScrollTrigger, SplitText, ScrollToPlugin — all free in the `gsap` package) · Lenis ·
Swiper (`swiper/react`) · react-hook-form · react-hot-toast · icon set chosen at setup
(Font Awesome Free, Remix Icon or lucide-react).

Optional when a page needs it: `yet-another-react-lightbox` (gallery/video lightbox),
`react-fast-marquee`, `simple-parallax-js`
(v8: `import SimpleParallax from "simple-parallax-js/vanilla"`), `isotope-layout` +
`imagesloaded` (filter grids), `apexcharts` / `chart.js`.

Rules:
- Scaffold with `npx create-next-app@latest` (flags in frontend-nextjs-starter) — it owns the
  Next core versions. Add other packages only with `npm i <pkg>@latest` (`-D` for tools) and
  keep them current with `ensure-latest.mjs --next`; upgrade Next core with
  `npx @next/codemod@canary upgrade latest`. Never type `package.json`; scripts via
  `npm pkg set`. bun/yarn/pnpm users: same idea with their commands.
- Check versions with `npm view <pkg> version`; check APIs of the installed Next version in
  `node_modules/next/dist/docs/` (Next 16: `params`/`searchParams` are Promises, `proxy.ts`
  replaces `middleware.ts`, `next lint` is gone — use `eslint`, Turbopack is the default).
- Keep the `typescript`/`eslint` versions create-next-app/the codemod chose (typescript-eslint
  caps TypeScript; ensure-latest respects that cap automatically).
- Avoid the stack items the house dropped: jQuery + global vendor boot-loaders
  (instituteflow outlier), WOW.js / animate.css, GSAP bonus tarballs, ScrollSmoother
  wrappers (`#smooth-wrapper`), `react-modal-video`, MUI for marketing pages.

## 2. Folder tree

```
<project>/
├── next.config.ts            "/" → default demo redirect (+ legacy redirects)
├── eslint.config.mjs         create-next-app flat config (core-web-vitals + typescript)
├── AGENTS.md                 from create-next-app: read node_modules/next/dist/docs first
├── public/                   only files that need a fixed URL (og image, robots assets, videos if not imported)
└── src/
    ├── app/
    │   ├── layout.tsx  not-found.tsx  (robots.ts  sitemap.ts when SEO is requested)
    │   └── <demo>/           one folder per home concept (cloud-kitchen, restaurant, …)
    │       ├── layout.tsx    theme wrapper + Preloader + Header + Footer + metadata
    │       ├── page.tsx      home: <main> with sections
    │       ├── not-found.tsx [...slug]/page.tsx
    │       └── about/ contact/ faq/ menu/ blog/ blog-details/ blog-details/[slug]/ …
    ├── assets/images/<demo>/<section>/<name>.<ext>   (static imports → next/image)
    ├── components/
    │   ├── common/           cross-demo: Preloader BackToTop VideoModal Breadcrumb MobileMenu …
    │   └── <demo>/           Header Footer Hero About … + <page>/ sub-folders for inner pages
    ├── content/<demo>/<page>.ts       typed data for every section (copy, images, links)
    ├── content/common/navigation.ts   nav items, footer links, contact
    ├── types/<demo>/<page>.ts         types for the content files
    ├── context/              AppProviders + one provider per concern (AnimationProvider, MobileMenu, VideoModal, Cart…)
    ├── hooks/                useGsapScope and other client hooks
    ├── icons/                one SVG component per file
    ├── lib/                  motion.ts lenis.ts preloader.ts formKit.ts + small helpers / stores
    └── sass/                 the house Sass tree (see scss-architecture.md)
```

## 3. Routing: one folder per demo

- Each home concept is a top-level segment: `/cloud-kitchen`, `/restaurant`, `/sushi-bar`.
  Its inner pages live under it: `/restaurant/about`, `/restaurant/menu`,
  `/restaurant/blog-details/[slug]`. Wrapper class, header and footer come from the demo's
  `layout.tsx`, so inner pages automatically match their home.
- `/` redirects to the default demo in `next.config.ts` (`permanent: false`).
- Shared inner pages across demos (agency templates like arrox/orvio) may use a route group
  `src/app/<demo>/(inner)/…` with its own layout — only when the user wants inner pages
  shared.
- Route folders: lowercase kebab-case, names match the HTML template's file names
  (`service-details.html` → `/service-details`).

## 4. Layouts

Root `src/app/layout.tsx` (starter):
- `next/font/google` (or `next/font/local`) with `variable: "--ff-<fontname>"`, classes on
  `<html>`. Never also `@import` Google Fonts in Sass (loads twice).
- Global CSS imported **only here**, in this order:
  `bootstrap/dist/css/bootstrap.min.css` (Bootstrap option) → icon-set CSS (Font Awesome or Remix; none for Lucide) →
  other vendor CSS (`flatpickr/dist/flatpickr.min.css`, `yet-another-react-lightbox/styles.css`)
  → `swiper/css/bundle` → `lenis/dist/lenis.css` → `@/sass/style.scss`.
  Never import Swiper or vendor CSS inside components.
- `<AppProviders>` wraps `{children}`, then global singletons: `<BackToTop />`,
  `<VideoModal />`, `<Toaster />`.
- `metadata` with `metadataBase`, `title: { default, template: "%s | Name" }`, description.

Demo `src/app/<demo>/layout.tsx`:
```tsx
export const metadata: Metadata = {
  title: { default: "Restaurant – Seasonal dining", template: "%s | Dinevo" },  // repeat template here
  description: "…",
};
export default function RestaurantLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="restaurant-page">          {/* theme wrapper: scopes palette + typography */}
      <a className="skip-link" href="#main">Skip to content</a>
      <Preloader logo={preloaderLogo} />
      <Header />
      {children}
      <Footer />
    </div>
  );
}
```
A nested layout with a plain-string `title` drops the root's `%s | Name` suffix for its
pages — always give demo layouts their own `title.template`.

## 5. Pages, metadata, dynamic routes, 404

- Pages are server components that only compose sections:
  `const RestaurantPage = () => (<main id="main"><Hero /><About /><Menu /></main>);`
- Inner pages start with `<Breadcrumb title activeLabel homeHref bg? />` (it holds the `<h1>`).
- `export const metadata` per page (title is the page name; template adds the brand).
- Details pages are dynamic (dinevo rule 5): every post/product has its own URL.
  ```tsx
  // src/app/<demo>/blog-details/[slug]/page.tsx
  type Props = { params: Promise<{ slug: string }> };
  export const dynamicParams = false;
  export const generateStaticParams = () => POSTS.map((p) => ({ slug: p.slug }));
  export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const post = findPost((await params).slug);
    return { title: post?.title ?? "Article" };
  }
  const BlogDetailsPage = async ({ params }: Props) => {
    const post = findPost((await params).slug);
    if (!post) notFound();
    return (<main id="main"><Breadcrumb … /><BlogDetails post={post} /></main>);
  };
  export default BlogDetailsPage;
  ```
  `/<demo>/blog-details` (no slug) renders the first post. Every card, "read more",
  related item and prev/next link points to its own slug. Data in
  `content/<demo>/posts.ts` with plausible, distinct content per item.
- 404: `src/app/<demo>/[...slug]/page.tsx` calls `notFound()` so unknown URLs render the
  demo's own `not-found.tsx` inside its layout; root `not-found.tsx` covers the rest.
- SEO when asked: `robots.ts`, `sitemap.ts` (base URL from `NEXT_PUBLIC_SITE_URL`), JSON-LD
  via `<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />`.

## 6. Config files

- `next.config.ts`: `redirects()` for `/` and legacy paths. Imported videos need
  `turbopack: { rules: { "*.{webm,mp4}": { type: "asset" } } }` (and the webpack
  `asset/resource` rule if webpack is used) — or put videos in `public/`.
- `tsconfig.json`: create-next-app default (strict, bundler resolution, `@/*` → `./src/*`).
  Don't hand-edit unless adding a path alias.
- `eslint.config.mjs`: create-next-app flat config (`eslint-config-next/core-web-vitals` +
  `/typescript`). Don't disable `@next/next/no-img-element` — use `next/image`.
- Scripts (create-next-app): `dev`, `build`, `start`, `lint` (= `eslint`). Optional:
  `npm pkg set scripts.typecheck="tsc --noEmit -p ."`.

## 7. Code conventions

- Components: PascalCase files, arrow-function components, `export default X;` at the
  bottom. Layouts and route files may use `export default function`. Hooks, helpers,
  content constants: named exports.
- `type Props = {…}` for props (newest house), typed refs (`useRef<HTMLDivElement>(null)`),
  `gsap.TweenVars`, `querySelectorAll<HTMLElement>`.
- 2-space indent, double quotes, semicolons, trailing commas.
- A short doc comment above any component with behaviour (what it ports, how it handles
  reduced motion).
- ids only when referenced (label `htmlFor`, aria, in-page anchors); repeated components
  derive ids with `useId()`. JS/style hooks are classes or `data-*` attributes.
- Class names and `data-*` attributes are identical to the HTML template's (the Next
  version is a port: JSX keeps every HTML class).

## 8. Never copy

`.vscode/` folders (one reference repo has an auto-run malware task), stale "copy" files,
leftover template names, debug `fetch` calls to localhost ingest endpoints (pixavation
login route), global jQuery boot-loaders, `useGSAPAnimations` mega-hooks that scan the
whole DOM with emergency cleanups (averto — they caused removeChild errors on navigation).
