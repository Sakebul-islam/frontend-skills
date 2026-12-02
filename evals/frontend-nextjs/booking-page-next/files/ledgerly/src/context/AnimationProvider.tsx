"use client";

/**
 * Global animation provider — the house hook contract, ported from the HTML templates' main.js.
 * Section components stay server components and only carry classes / data-* attributes:
 *   .fade-anim[data-direction|data-offset|data-duration|data-delay|data-ease|data-on-scroll]
 *   .title-animation / .title-animation-words   (SplitText, masked lines / words)
 *   .img-reveal                                  (clip-path wipe, image settles from 1.1)
 *   .counter-item                                (count up once; text starts with the number)
 *   .stack-cards > .stack-item                   (pin + scale, ≥992px)
 *   .parallax[data-speed]                        (image inside a frame, ≤10% travel)
 *   [data-background]                            (sets background-image)
 *
 * - Lenis is created ONCE (not per route), its ticker callback is named and removed on cleanup.
 * - Per route: gsap.context collects every tween/ScrollTrigger/SplitText and reverts them on leave.
 * - First visit: reveals start when the preloader starts fading (no 1.5s data-delay hacks).
 * - Reduced motion: no Lenis, no reveals, counters keep their final text.
 * Component-specific timelines live in the component itself (useGsapScope), not here.
 */

import { useEffect, useLayoutEffect, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";
import { getLenis, setLenis } from "@/lib/lenis";
import { EASE, prefersReducedMotion } from "@/lib/motion";
import { whenPreloaderDone } from "@/lib/preloader";

gsap.registerPlugin(ScrollTrigger, SplitText);
gsap.config({ nullTargetWarn: false });

const num = (value: string | undefined, fallback: number) => {
  const n = parseFloat(value ?? "");
  return Number.isFinite(n) ? n : fallback;
};

const setBackgroundImages = () => {
  document.querySelectorAll<HTMLElement>("[data-background]").forEach((el) => {
    const src = el.dataset.background;
    if (!src) return;
    el.style.backgroundImage = `url(${src})`;
    el.classList.add("background-image");
  });
};

const initFadeAnim = () => {
  gsap.utils.toArray<HTMLElement>(".fade-anim").forEach((item) => {
    const direction = item.dataset.direction ?? "bottom";
    const offset = num(item.dataset.offset, 40);
    const settings: gsap.TweenVars = {
      opacity: 0,
      duration: num(item.dataset.duration, 0.9),
      delay: num(item.dataset.delay, 0),
      ease: item.dataset.ease ?? EASE,
      clearProps: "transform",
    };
    if (direction === "top") settings.y = -offset;
    if (direction === "bottom") settings.y = offset;
    if (direction === "left") settings.x = -offset;
    if (direction === "right") settings.x = offset;
    if ((item.dataset.onScroll ?? "1") === "1") {
      settings.scrollTrigger = { trigger: item, start: "top 88%", once: true };
    }
    gsap.from(item, settings);
  });
};

const initSplitAnimations = () => {
  document.querySelectorAll<HTMLElement>(".title-animation, .title-animation-words").forEach((el) => {
    const byWords = el.classList.contains("title-animation-words");
    const onScroll = el.dataset.onScroll !== "0";
    const delay = num(el.dataset.delay, 0);

    SplitText.create(el, {
      type: byWords ? "lines,words" : "lines",
      linesClass: "split-line",
      mask: "lines",
      autoSplit: true,
      onSplit(self) {
        gsap.set(el, { opacity: 1 });
        return gsap.from(byWords ? self.words : self.lines, {
          yPercent: 100,
          opacity: byWords ? 0 : 1,
          duration: 0.9,
          ease: EASE,
          stagger: byWords ? 0.04 : 0.08,
          delay,
          scrollTrigger: onScroll ? { trigger: el, start: "top 88%", once: true } : undefined,
        });
      },
    });
  });
};

const initImageReveal = () => {
  document.querySelectorAll<HTMLElement>(".img-reveal").forEach((frame) => {
    const img = frame.querySelector("img");
    const tl = gsap.timeline({ scrollTrigger: { trigger: frame, start: "top 85%", once: true } });
    tl.fromTo(frame, { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 1.1, ease: "power3.inOut" });
    if (img) tl.from(img, { scale: 1.1, duration: 1.4, ease: EASE, clearProps: "transform" }, 0);
  });
};

/** Returns a cleanup that restores the original text (the context reverts tweens, not text). */
const initCounters = () => {
  const restores: (() => void)[] = [];
  document.querySelectorAll<HTMLElement>(".counter-item").forEach((item) => {
    const original = item.textContent ?? "";
    const match = original.trim().match(/^([\d.,]+)(.*)$/);
    if (!match) return;
    const raw = match[1].replace(/,/g, "");
    const suffix = match[2] ?? "";
    const decimals = raw.includes(".") ? raw.split(".")[1].length : 0;
    const useComma = match[1].includes(",");
    const format = (v: number) =>
      useComma
        ? Number(v.toFixed(decimals)).toLocaleString("en-US", { minimumFractionDigits: decimals })
        : v.toFixed(decimals);
    const proxy = { val: 0 };

    item.textContent = format(0) + suffix;
    restores.push(() => {
      item.textContent = original;
    });
    gsap.to(proxy, {
      val: parseFloat(raw),
      duration: 1.6,
      ease: "power2.out",
      scrollTrigger: { trigger: item, start: "top 88%", once: true },
      onUpdate: () => {
        item.textContent = format(proxy.val) + suffix;
      },
    });
  });
  return () => restores.forEach((restore) => restore());
};

const initStackingCards = () => {
  const wrappers = document.querySelectorAll<HTMLElement>(".stack-cards");
  if (!wrappers.length) return;
  const mm = gsap.matchMedia();
  mm.add("(min-width: 992px)", () => {
    wrappers.forEach((wrap) => {
      const items = wrap.querySelectorAll<HTMLElement>(".stack-item");
      items.forEach((item, index) => {
        if (index === items.length - 1) return;
        gsap.to(item, {
          scale: 0.92,
          opacity: 0.6,
          ease: "none",
          scrollTrigger: { trigger: item, start: "top 15%", endTrigger: wrap, end: "bottom 85%", scrub: 1 },
        });
      });
    });
  });
};

const initParallax = () => {
  document.querySelectorAll<HTMLElement>(".parallax").forEach((el) => {
    const speed = Math.min(num(el.dataset.speed, 0.08), 0.1);
    gsap.fromTo(
      el,
      { yPercent: -100 * speed, scale: 1 + speed * 2 },
      {
        yPercent: 100 * speed,
        ease: "none",
        scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
      },
    );
  });
};

const AnimationProvider = ({ children }: { children: ReactNode }) => {
  const pathname = usePathname();

  // Lenis + GSAP ticker: once for the whole app
  useEffect(() => {
    if (prefersReducedMotion()) return;
    document.documentElement.classList.add("js-motion");

    const lenis = new Lenis();
    setLenis(lenis);
    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Lenis caches the page height: re-sync whenever ScrollTrigger recalculates (pins change height)
    const onRefresh = () => requestAnimationFrame(() => lenis.resize());
    ScrollTrigger.addEventListener("refresh", onRefresh);

    let resizeTimer: ReturnType<typeof setTimeout>;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => ScrollTrigger.refresh(), 200);
    };
    window.addEventListener("resize", onResize);

    return () => {
      gsap.ticker.remove(tick);
      ScrollTrigger.removeEventListener("refresh", onRefresh);
      window.removeEventListener("resize", onResize);
      clearTimeout(resizeTimer);
      lenis.destroy();
      setLenis(null);
      document.documentElement.classList.remove("js-motion");
    };
  }, []);

  // Per route: reset scroll, run the hook contract, revert everything on leave
  useLayoutEffect(() => {
    if (!window.location.hash) {
      const lenis = getLenis();
      if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
      else window.scrollTo(0, 0);
    }

    setBackgroundImages();
    if (prefersReducedMotion()) return;

    let cancelled = false;
    const ctx = gsap.context(() => {});

    whenPreloaderDone()
      .then(() => document.fonts.ready)
      .then(() => {
        if (cancelled) return;
        ctx.add(() => {
          initFadeAnim();
          initSplitAnimations();
          initImageReveal();
          initStackingCards();
          initParallax();
          return initCounters();
        });
        ScrollTrigger.refresh();
      });

    return () => {
      cancelled = true;
      ctx.revert();
    };
  }, [pathname]);

  return <>{children}</>;
};

export default AnimationProvider;
