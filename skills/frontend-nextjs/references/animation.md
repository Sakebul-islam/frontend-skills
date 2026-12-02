# Animation in Next.js

Every house template is animated. In Next the same markup contract as the HTML templates is
run by one client provider, and anything component-specific lives in the component.
Starter: `src/context/AnimationProvider.tsx`, `src/hooks/useGsapScope.ts`, `src/lib/{motion,lenis,preloader}.ts`.
Motion policy (what is allowed at all): design-direction.md §8.

## Contents
1. Architecture
2. The hook contract (markup only)
3. Component-owned animation (useGsapScope)
4. Lenis
5. Route changes and the preloader
6. Pinned / scrubbed sections
7. Reduced motion
8. Bugs the house hit before (don't repeat them)

---

## 1. Architecture

```
root layout → AppProviders → AnimationProvider ("use client")
  useEffect([])          Lenis once: new Lenis(), lenis.on("scroll", ScrollTrigger.update),
                         named gsap.ticker callback, refresh → lenis.resize(), debounced resize → refresh,
                         cleanup removes ticker + listeners + lenis.destroy()
  useLayoutEffect([pathname])
                         scroll to top (unless hash) → data-background → (reduced? stop)
                         → await preloader + fonts → ctx.add(fade, split, image reveal, stacking,
                           parallax, counters) → ScrollTrigger.refresh()
                         cleanup: ctx.revert() (kills tweens, triggers, SplitText; restores counter text)
section components     → server components with classes / data-* only
interactive components → "use client" + useGsapScope(ref) for their own timelines
```
`gsap.registerPlugin(...)` at module top level in each client file that uses a plugin.
`gsap.config({ nullTargetWarn: false })` once in the provider.

## 2. The hook contract

Identical to the HTML templates, so markup ports 1:1:

| Markup | Effect |
| --- | --- |
| `className="fade-anim"` + `data-direction` bottom\|top\|left\|right, `data-offset` (40), `data-duration` (0.9), `data-delay` (0), `data-ease` (power3.out), `data-on-scroll` 1\|0 | fade + move in once |
| `className="title-animation"` / `"title-animation-words"` (+ `data-on-scroll="0"`, `data-delay`) | SplitText lines / words rise from a mask |
| `className="img-frame img-reveal"` | clip-path wipe, image settles from 1.1 |
| `className="counter-item"` | count up once (text starts with the number) |
| `className="stack-cards"` > `.stack-item` | pin + scale (≥992px) |
| `className="parallax" data-speed="0.08"` | image drifts ≤10% inside its frame |
| `data-background={img.src}` | background-image |

JSX numbers are fine: `data-delay={0.1}` renders `"0.1"`. Stagger groups by
`data-delay={(index % 6) * 0.08}`.

## 3. Component-owned animation

For anything beyond the contract (hero timelines, hover galleries, horizontal scroll,
progress rings, magnetic buttons, tab transitions) write it in the component:
```tsx
"use client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGsapScope } from "@/hooks/useGsapScope";

gsap.registerPlugin(ScrollTrigger);

const ProcessSteps = ({ steps }: { steps: Step[] }) => {
  const ref = useGsapScope<HTMLElement>((root, reduced) => {
    if (reduced) return;
    const items = root.querySelectorAll<HTMLElement>(".process__item");
    const mm = gsap.matchMedia();
    mm.add("(min-width: 992px)", () => {
      ScrollTrigger.create({
        trigger: root.querySelector(".process__pin"),
        start: "center center",
        end: `+=${items.length * 500}`,
        pin: true,
        anticipatePin: 1,
        scrub: 0.5,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const active = Math.min(Math.floor(self.progress * items.length), items.length - 1);
          items.forEach((item, i) => item.classList.toggle("active", i <= active));
        },
      });
    });
  });
  return <section className="process section section-padding" ref={ref}>…</section>;
};
```
- Query inside `root` only (never `document`), so two instances don't fight and cleanup is
  complete.
- Event listeners added inside the setup: remove them in the returned cleanup function.
- Don't put a component's animation in AnimationProvider, and don't add a global script
  loader (house rule).

## 4. Lenis

- One instance for the app, stored in `lib/lenis.ts` (`getLenis()`), created by
  AnimationProvider. Never create Lenis per route or per demo layout.
- Scroll programmatically with `scrollToTarget(el | 0, offset)`.
- Overlays that scroll (drawer, modals, long dropdowns) get `data-lenis-prevent=""`; the
  mobile menu calls `getLenis()?.stop()` while open and `start()` on close.
- If a demo truly needs different Lenis options, change them in the provider for all, or
  read them from a data attribute on the theme wrapper — still one instance.

## 5. Route changes and the preloader

- The App Router scrolls the window, but Lenis keeps its own position: the provider calls
  `lenis.scrollTo(0, { immediate: true, force: true })` on every pathname change without
  a hash.
- First visit: reveals with `data-on-scroll="0"` wait for `whenPreloaderDone()` (the
  Preloader calls `markPreloaderDone()` as it starts fading). Client navigations resolve at
  once. So hero/breadcrumb items need only small delays (0–0.5s), never 1.5s hacks.
- SplitText waits for `document.fonts.ready` so lines break with the real font.
- `.js-motion` is on `<html>` only while motion runs; CSS that pre-hides reveal targets is
  scoped under it (`.js-motion .title-animation { opacity: 0 }`).

## 6. Pinned / scrubbed sections

Only when content has steps. Pin a plain block element (not a flex/grid child), use
`start: "center center"` for short blocks and `"top top"` for tall ones, `anticipatePin: 1`,
`invalidateOnRefresh: true`, and gate with `gsap.matchMedia("(min-width: 992px)")`. Images
above the pin must have intrinsic sizes (next/image gives them) or the pin measures wrong.
Avoid ancestors with only `overflow-x` set (they trap the pin spacer).

## 7. Reduced motion

`prefersReducedMotion()` (lib/motion.ts) in every client animation:
- provider: no Lenis, no reveals, counters keep their final text, preloader removed at once
- components: return early from `useGsapScope` setups; Swiper autoplay `false`; marquees
  static; video autoplay off
- CSS: `base/_animation.scss` collapses keyframes/transitions under the media query.

## 8. Bugs the house hit before

- **Lenis/ticker leak across navigations** (dinevo AnimationContext bug #12): anonymous
  ticker callbacks never removed, Lenis created per route. → named callback, removed in
  cleanup; Lenis created once.
- **removeChild errors on navigation** (averto 1.5k-line global hook): global DOM scans
  mutating React-owned nodes after unmount. → `gsap.context` + `ctx.revert()`, component
  scope, no "emergency cleanup".
- **Cleanup returned into a promise** (arrox `document.fonts.ready.then(() => { …; return cleanup })`):
  the cleanup never runs. → create the context synchronously, `ctx.add()` later, revert in
  the effect's own cleanup, guard with a `cancelled` flag.
- **Fonts loaded twice** (next/font + Sass `@import`) → next/font only.
- **ScrollSmoother wrappers** (`#smooth-wrapper/#smooth-content`) breaking fixed elements and
  pins → Lenis, no wrappers.
- **Effects only ≥768px** (`.fade-anim` skipped on phones) → run everywhere; only pins and
  stacking are desktop-gated.
- **Forms toasting empty "Please fill in:"** — read errors from `handleSubmit`'s `onError`
  argument, not render-time `formState.errors`.
