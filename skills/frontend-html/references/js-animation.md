# main.js and the animation system

Every house template is animated. The animation is declared in the markup (classes and
`data-*` attributes) and run by one `main.js`. The starter `frontend-html-starter/assets/starter/assets/js/main.js`
implements the whole contract below — extend it; don't start a new file.

## Contents
1. main.js structure
2. The hook contract (zero-JS animation in markup)
3. Load sequence: preloader → runPageAnimations
4. Smooth scroll (Lenis + ScrollTrigger)
5. Adding a new feature
6. Sliders (Swiper)
7. Pinned / scrubbed patterns
8. Reduced motion
9. Gotchas learned in the source projects
10. What not to animate

---

## 1. main.js structure

```js
(function ($) {
  "use strict";
  // =========================================================================
  // Function Table of Contents
  // =========================================================================
  //  [01] initSmoothScroll
  //  [02] initMobileMenu
  //  …
  // =========================================================================

  // =============================================
  //  [01] initSmoothScroll
  // =============================================
  const initSmoothScroll = () => { … };
  initSmoothScroll();
  …
})(jQuery);
```
- One IIFE, flat list of `const initX = () => {}` blocks, each with a boxed `[NN]` banner
  and a matching TOC line. Keep the TOC accurate.
- Each block null-guards its element (`if (!el) return;`) so pages without that section
  don't throw.
- Blocks that need final layout (reveals, pins, counters) are **not** self-invoked; they
  are called from `runPageAnimations()`.
- 2-space indent, double quotes, semicolons, trailing commas.

## 2. Hook contract

| Markup | Effect | Notes |
| --- | --- | --- |
| `class="fade-anim"` | fade + move in once on scroll | `data-direction` bottom\|top\|left\|right (default bottom), `data-offset` px (40), `data-duration` s (0.9), `data-delay` s (0), `data-ease` (power3.out), `data-on-scroll` 1\|0 (0 = play right after the preloader) |
| `class="title-animation"` | heading lines rise from a mask | needs SplitText; `data-on-scroll="0"` for the hero h1; `data-delay` |
| `class="title-animation-words"` | words rise with short stagger | sub-headlines, quotes |
| `class="img-frame img-reveal"` | clip-path wipe + image settles from 1.1 | once |
| `class="counter-item"` | count up once | text must start with the number (`18`, `2.4k`, `1,250`); units in a sibling element |
| `class="slide-track"` | jQuery marquee | `data-speed` (40), `data-gap` (48), `data-direction` left\|right\|up\|down; pauses on hover |
| `data-background="path.jpg"` | sets background-image + `.background-image` | any element |
| `class="stack-cards" > .stack-item` | cards pin + scale while the next arrives | ≥992px only |
| `class="parallax" data-speed="0.08"` | image drifts ≤10% inside its frame | images in `.img-frame` only |
| `data-video-id="YOUTUBE_ID"` | opens `#globalVideoModal` | modal markup once per page |
| `.current-year` | filled with the current year | |
| `setHoverActiveClass(listen, target)` | hovered card gets `.active` | call once per selector pair |

Stagger a group with `data-delay` steps of 0.06–0.1 (cap ~6 items, then restart).
Reveal only content blocks (cards, headers, images) — not every paragraph or wrapper.

Older hook names seen in the sources and their replacements: `text-anim`, `text-anime`,
`tp-text-revel-anim`, `char-anim`, `title-animation-wave/jelly/stretch` → `title-animation`
(no elastic or per-character bounce); `fade_up_anim`, `fade_bottom`, `wow fadeInUp` →
`fade-anim`; `t-counter`, odometer → `counter-item`; `data-bg-src`, `data-bg` →
`data-background`.

## 3. Load sequence

```
DOM ready → [01]–[11] wire up (scroll, menu, backgrounds, header, marquee, sliders …)
window load → preloader fades (0.5s, delay 0.2) → removed → runPageAnimations():
    initFadeAnim(); runSplitAnimations(); counterUp(); initImageReveal();
    initStackingCards(); initParallax(); ScrollTrigger.refresh();
```
- Because reveals start after the preloader, hero elements use `data-on-scroll="0"` with
  small delays (0–0.5s) instead of the old 1.5–1.7s delay hacks.
- `runSplitAnimations()` waits for `document.fonts.ready` so lines are measured with the
  real font.
- Under reduced motion the preloader is removed immediately.

## 4. Smooth scroll

```js
lenis = new Lenis();
lenis.on("scroll", ScrollTrigger.update);
gsap.ticker.add((time) => { lenis.raf(time * 1000); });
gsap.ticker.lagSmoothing(0);
ScrollTrigger.addEventListener("refresh", () => requestAnimationFrame(() => lenis.resize()));
// debounced resize → ScrollTrigger.refresh()
```
- Lenis replaces ScrollSmoother (`#smooth-wrapper/#smooth-content`) — don't add those
  wrappers.
- Scrollable overlays (drawer, modals, long dropdowns) get `data-lenis-prevent`.
- The drawer stops Lenis while open (`lenis.stop()` / `lenis.start()`).
- In-page anchors use `lenis.scrollTo(target, { offset: -88 })` (header height).

## 5. Adding a new feature

```js
  // =============================================
  //  [18] initPricingToggle
  // =============================================
  const initPricingToggle = () => {
    const group = document.querySelector(".pricing__toggle");
    if (!group) return;
    group.querySelectorAll("[data-period]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const yearly = btn.dataset.period === "year";
        group.querySelectorAll("[data-period]").forEach((b) => {
          b.classList.toggle("is-active", b === btn);
          b.setAttribute("aria-pressed", String(b === btn));
        });
        document.querySelectorAll("[data-price-month]").forEach((el) => (el.hidden = yearly));
        document.querySelectorAll("[data-price-year]").forEach((el) => (el.hidden = !yearly));
      });
    });
  };
  initPricingToggle();
```
1. Prefer an existing hook (section 2) before writing JS.
2. New block: next `[NN]`, add the TOC line, null-guard, self-invoke — or call it from
   `runPageAnimations()` if it measures layout or animates on scroll.
3. Check `reduceMotion` before any GSAP tween; jump to the end state instead.
4. Scope queries to the section (`section.querySelector`) when the same component can
   appear twice on a page.

## 6. Sliders (Swiper)

Two house configs, both in `initSliders()`:
- **Nav-clicked** (`.testimonial__slider`, `.blog__slider`): `slidesPerView` per breakpoint,
  `speed: 700`, `loop`, prev/next/pagination found inside the same `<section>`, `a11y` on.
- **Continuous strip** (`.common-slider`): `slidesPerView: "auto"`, `speed: 6000`,
  `autoplay: { delay: 1, disableOnInteraction: false, pauseOnMouseEnter: true }`,
  `allowTouchMove: false`, wrapper gets class `linear` (`transition-timing-function: linear`).
  Autoplay is `false` under reduced motion.

Add new slider configs as separate `document.querySelectorAll(".x__slider").forEach(...)`
blocks inside `initSliders()`.

## 7. Pinned / scrubbed patterns

Use only when the content has steps (process, timeline, horizontal showcase):
```js
const mm = gsap.matchMedia();
mm.add("(min-width: 992px) and (prefers-reduced-motion: no-preference)", () => {
  ScrollTrigger.create({
    trigger: ".process__pin",
    start: "center center",        // "top top" when the pinned block is taller than the viewport
    end: `+=${steps.length * 500}`,
    pin: true,
    anticipatePin: 1,
    scrub: 0.5,
    invalidateOnRefresh: true,
    onUpdate: (self) => {
      const active = Math.min(Math.floor(self.progress * steps.length), steps.length - 1);
      steps.forEach((s, i) => s.classList.toggle("active", i <= active));
    },
  });
});
```
Call it from `runPageAnimations()` (after images settle).

## 8. Reduced motion

- `const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches` at the top.
- Reduced: no Lenis, no reveals (content simply visible), counters show final values,
  marquee and slider autoplay off, pins skipped, preloader removed at once.
- CSS: `base/_animation.scss` collapses all keyframes/transitions under
  `prefers-reduced-motion: reduce`.
- `.js-motion` is added to `<html>` only when motion runs; CSS that pre-hides elements for a
  reveal must be scoped under it (`.js-motion .title-animation { opacity: 0 }`).

## 9. Gotchas learned in the source projects

- **Pins and Lenis:** anything that changes page height after Lenis starts needs
  `lenis.resize()` — the starter does it on every ScrollTrigger refresh.
- **Pin a block element**, not a flex/grid child inside a fixed-height parent.
- An ancestor with only `overflow-x` set gets `overflow-y: auto` → it traps the
  pin-spacer. Clip a sibling, or use `overflow: clip` on both axes.
- A CSS animation's `transform` replaces a static centering transform. Center with
  `inset: 0; margin: auto` instead of `translate(-50%,-50%)` on animated elements.
- `counter-item` text must start with a digit; literal text inside breaks the regex.
- `gsap.from(..., { opacity: 0 })` on an element already hidden with CSS animates 0 → 0:
  never pre-hide `.fade-anim` in CSS.
- ApexCharts measures width once: watch its container with `ResizeObserver` and dispatch a
  `resize` event; grid items holding charts need `min-width: 0`.
- Swiper selector-string navigation collides when two sliders share class names — resolve
  nav elements inside the slider's own section.
- `matchMedia` breakpoints in JS must equal the SCSS breakpoint they mirror (991.98 / 992).

## 10. What not to animate

No infinite floating/bobbing shapes, pulsing glows, decorative spinning rings, orbiting
icons, shimmer on headings, cursor-follower blobs, typing effects that loop forever,
elastic/back/bounce easing on UI, parallax on decoration, `filter: blur()` transitions,
or `transition: all`. Old keyframes to drop: `randomFloat`, `pulseRipple`, `floatCircle*`,
`morphOrb*`, `glowPulse`, `up-down`, `bounce-y`, `moving`, `rotateme`, `spin` (except the
preloader ring), `moveLine`, `shimmer`. If a niche truly needs a loop (a live status dot,
a "now cooking" indicator), it must mean something and stop under reduced motion.
