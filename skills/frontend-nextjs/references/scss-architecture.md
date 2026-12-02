# SCSS architecture

Next.js: the same house Sass tree as the HTML templates lives in `src/sass/` and is imported once, last, in `src/app/layout.tsx` (`import "@/sass/style.scss"`). No CSS Modules, no Tailwind. Partials ported from an HTML template are copied byte-for-byte; Next-only additions go in `_next-*.scss` partials (e.g. `layout/_next-mobile-menu.scss`). Fonts come from next/font, so `fonts/_fonts.scss` imports nothing and `--ff-<fontname>` variables are NOT redeclared in `:root` (they would override next/font).

Dart Sass with the module system (`@use … as *`), 7-1 style folders, CSS custom
properties for every token. The starter in `frontend-nextjs-starter/assets/starter/src/sass/` already
implements all of this — extend it, do not rewrite it.

## Contents
1. style.scss — registration order
2. Partial header
3. Tokens (`_variables.scss`)
4. Breakpoints (`breakpoint()` mixin) and other mixins
5. Utility placeholders (`_extend.scss`)
6. Spacing classes (`_section-gap.scss`) and containers
7. Naming: blocks, elements, items, variants, modifiers
8. Section partial shape
9. Per-variant theming by body class
10. Rules that keep it clean

---

## 1. style.scss — registration order

Numbered TOC, one `@use` per line, in this order:
```
1.Fonts → 2.Normalize → 3.Configuration (variables, mixins, container, extend)
→ 4.Base (typography, common, animation, section-gap) → 5.Layout (mobile-menu, header,
breadcrumb, footer) → 6.Components (preloader, button, backToTop, section-header …)
→ 7.Sections (one per section, in page order) → 8.Pages → 9.Helpers (last, so they win)
```
To add a section: create `sections/_<name>.scss`, add `@use "sections/<name>" as *;`
under `// 7.Sections Scss` in page order.

The header comment block at the top of style.scss carries Template Name, Url, Author,
Author URI, Developer, Description, Version, Text Domain, Tags — fill it for the new
template (never leave another template's name there).

## 2. Partial header

Every partial (except abstracts) starts with:
```scss
@use "../abstracts/variables" as *;
@use "../abstracts/extend" as *;
@use "../abstracts/mixins" as *;
```

## 3. Tokens

All colors are CSS custom properties on `:root`, **each with an `-rgb` twin** for alpha:
`rgba(var(--text-color-rgb), 0.08)`. Names (house style, starter values in
`_variables.scss`):

| Group | Variables |
| --- | --- |
| Fonts | `--ff-<fontname>` set by next/font on `<html>` + role aliases in `:root` `--ff-body`, `--ff-heading`, `--ff-display` |
| Neutrals | `--background-color`, `--surface-color`, `--surface-color2` |
| Text | `--text-color`, `--text-color2`, `--text-color3` (three roles only) |
| Lines | `--line-color` (8%), `--line-color-strong` (14%) |
| Accent | `--accent-color`, `--accent-ink-color`, `--on-accent-color` |
| Fixed | `--color-white`, `--color-black` |
| Semantic | `--positive-color`, `--negative-color` |
| Radius | `--radius-xs` 6, `--radius-sm` 10, `--radius-md` 16, `--radius-lg` 24, `--btn-radius` |
| Depth | `--shadow-sm`, `--shadow-md` |
| Motion | `--ease-out` `cubic-bezier(0.22,1,0.36,1)`, `--dur-fast/base/slow` |
| Layout | `--container` 1296, `--container-small`, `--medium-container`, `--large-container`, `--extra-large-container`, `--container-gutters` 24 |
| Type | `--fs-base`, `--fs-h1…h6`, `--fs-lead`, `--fs-small`, `--fs-meta`, `--lh-body`, `--lh-heading` — h-sizes step down inside `@include breakpoint(max-xl|max-lg|max-md|max-sm)` blocks in `:root` |

Sass transition variables keep the house names but list properties explicitly:
`$transition`, `$transition-2`, `$transition-3`, `$transition-5` → "color, background-color,
border-color, opacity, transform" with the house ease. Never `transition: all`.

The five direction lines (design-direction.md §2) are written as a comment at the top of
`_variables.scss`.

## 4. Breakpoints and mixins (`_mixins.scss`, copied verbatim from the house)

`@include breakpoint(<name>) { … }` — names:

| min-width | max-width |
| --- | --- |
| `sm` 576 | `max-sm` 575.98 |
| `md` 768 | `max-md` 767.98 |
| `lg` 992 | `max-lg` 991.98 |
| `mlg` 1024 | `max-mlg` 1023.98 |
| `xl` 1200 | `max-xl` 1199.98 |
| `xxl` 1400 | `max-xxl` 1439.98 |
| `xxxl` 1600 | `max-xxxl` 1599.98 |
| `xxxxl` 1700 | `max-xxxxl` 1699.98 |
| `5xl` 1800 | `max-5xl` 1999.98 |
| — | `max-xsm` 320.98 |

There is no `min-xl` (a known bug in one source repo — it silently emits nothing).
Default cascade inside a rule, largest to smallest: `max-xl → max-lg → max-md → max-sm`.
Nest breakpoints inside the rule they change.

Other mixins: `hover { … }` (wraps `&:hover` in `@media not all and (pointer: coarse)` —
use it for every hover so touch devices don't get sticky hovers), `transform($v)`,
`transition($v)`, `border-radius($v)`, `line-clamp($n)`, `add-prefix($prop,$value)`,
`display/align-items/justify-content/flex-direction/flex-grow` (prefixing helpers),
`background-image(...)`. The house `gradient-text` mixin is deliberately removed from the
starter (design-direction.md bans gradient text) — do not re-add it.

## 5. Utility placeholders (`_extend.scss`, copied verbatim)

Use `@extend` with comma lists instead of writing raw layout CSS:
```scss
&__wrapper {
  @extend %d-flex, %item-center, %justify-between;
}
```
Available (N = 0…50 px):
- display: `%d-flex %d-inline-flex %d-block %d-inline-block %d-grid %d-inline-grid %d-none %d-inline`
- flex: `%flex-col %flex-col-reverse %flex-row %flex-row-reverse %flex-wrap %no-wrap %flex-grow-N %flex-N %shrink-N`
- position: `%p-relative %p-absolute %p-fixed %p-center`
- justify: `%justify-between %justify-center %justify-start %justify-end %justify-around %justify-evenly %justify-left`
- align: `%item-center %item-start %item-end %item-baseline %items-start %items-end %content-center %place-center`
- text: `%text-regular %text-medium %text-semi-bold %text-bold %text-center %text-left %text-right %text-capitalize %text-lowercase %text-clamp-N` (avoid `%text-uppercase` for labels)
- spacing: `%m-N %mt-N %mb-N %ml-N %mr-N %mx-N %my-N %p-N %pt-N %pb-N %pl-N %pr-N %px-N %py-N %mp-N`
- misc: `%w-N %h-N %w-content %of-hidden %c-pointer %list-none %border-radius-N`

`@extend` cannot be used inside `@media` — inside a breakpoint write plain properties.

## 6. Spacing and containers

`base/_section-gap.scss` (house class names, values on the 4px grid):
- `.section-padding` 128/128 → 64/64 below `max-lg`; `-top`, `-bottom` variants
- `.section-margin` (+ `-top`, `-bottom`) same values
- `.row-padding` / `.row-margin` (+ `-top`, `-bottom`) 64 → 40 below `max-lg` — space
  between the section header row and the content row

Markup: `<section class="about section section-padding">`; header row then
`<div class="row row-padding-top">`. The bare `.section` class is a hook only.

Containers: Bootstrap `.container` capped at `--container` from `xxl` up; wider variants
`.container.container-small | .medium-container | .large-container | .extra-large-container`.

All other spacing values: multiples of 4 (2 allowed inside small controls). No 13px, 7px,
31px, 130px.

## 7. Naming

- **Block = section class**, kebab-case, named after what it is: `hero`, `about`,
  `menu-list`, `reservation`, `course-grid`.
- **Elements** BEM double underscore: `hero__wrapper`, `hero__content`, `hero__visual`.
- **Items inside an element** use unprefixed `item-*` names: `.item-thumb`,
  `.item-content`, `.item-title`, `.item-link`, `.item-meta`.
- **Variants across home pages** get a word suffix: `hero`, `hero-two`, `hero-three`
  (`testimonial-two`, `pricing-three`). A new home variant creates new suffixed blocks
  rather than overriding another page's block.
- **Modifiers** are bare classes `.v2`, `.v3` (not `--mod`): `.common-btn.v2`,
  `.section__header.v2`.
- **Hooks for JS** are classes or `data-*` attributes (`fade-anim`, `counter-item`,
  `data-background`), never ids. Ids only when referenced (label `for`, aria, anchors, modals).
- Spell class names correctly; a typo becomes load-bearing forever (`cloud-ktchen`,
  `tricker`, `verticle-line` in the sources).

## 8. Section partial shape

```scss
@use "../abstracts/variables" as *;
@use "../abstracts/extend" as *;
@use "../abstracts/mixins" as *;

.about {
  &.section {
    // section-level background or padding overrides only
  }

  &__wrapper {
    @extend %d-grid;
    grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
    gap: 64px;

    @include breakpoint(max-lg) {
      grid-template-columns: minmax(0, 1fr);
      gap: 40px;
    }
  }

  &__item {
    @extend %d-flex, %flex-col;
    gap: 16px;
    padding: 32px;
    background-color: var(--surface-color);
    border: 1px solid var(--line-color);
    border-radius: var(--radius-md);

    @include breakpoint(max-md) {
      padding: 24px;
    }

    .item-title {
      font-size: var(--fs-h5);
    }
    .item-text {
      color: var(--text-color2);
    }
  }
}
```
Bootstrap provides the outer frame (`container > row > col-12 > .<block>__wrapper`);
inside the wrapper, layout is CSS grid/flex through placeholders. Grid children that hold
charts, sliders or long words get `min-width: 0`.

## 9. Per-variant theming

Each demo layout renders a theme wrapper div (`<div className="home-one">`, `.restaurant-page` …) — the Next equivalent of the HTML body class. Palette and typography
overrides for that variant are scoped to it:
```scss
// _variables.scss
.home-two {
  --background-color: #161513;  --background-color-rgb: 22, 21, 19;
  --text-color: #efe9de;        --text-color-rgb: 239, 233, 222;
  --accent-color: #d98b3a;      --accent-color-rgb: 217, 139, 58;
}
// _typography.scss
.home-two {
  h1, h2, h3 { font-family: var(--ff-display); font-weight: 400; }
}
```
Variants share the code system; each gets its own direction (palette, type pairing,
signature).

## 10. Rules that keep it clean

- Use tokens; a raw hex outside `_variables.scss` is a smell (exceptions: one-off image
  overlays, a chart series palette defined once).
- No `filter: blur()` blobs, no hue-to-hue gradients, no `background-clip: text`, no
  coloured `box-shadow`, no `backdrop-filter` glass by default (design-direction.md).
- Animate only `transform` and `opacity` in CSS transitions/keyframes.
- New `@keyframes` go in `base/_animation.scss`; check the name is not taken.
- Build with zero Sass warnings (`npm run build`). Dart Sass 2 deprecates global functions:
  use `sass:list`, `sass:math`, `sass:color` module functions (`list.append`, `math.div`).
