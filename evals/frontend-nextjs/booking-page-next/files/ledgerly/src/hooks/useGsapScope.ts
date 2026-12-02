"use client";

import { useLayoutEffect, useRef, type DependencyList } from "react";
import gsap from "gsap";
import { prefersReducedMotion } from "@/lib/motion";

type Setup<T extends HTMLElement> = (root: T, reduced: boolean) => void | (() => void);

/**
 * Component-owned animation (house rule: each component runs its own behaviour, no global loader).
 * Everything created inside `setup` (tweens, timelines, ScrollTriggers, SplitText, matchMedia)
 * is scoped to the returned ref and reverted on unmount or when deps change.
 *
 *   const ref = useGsapScope<HTMLElement>((root, reduced) => {
 *     if (reduced) return;
 *     gsap.from(root.querySelectorAll(".step"), { y: 24, opacity: 0, stagger: 0.08 });
 *   });
 *   return <section ref={ref}>…</section>;
 */
export function useGsapScope<T extends HTMLElement = HTMLDivElement>(setup: Setup<T>, deps: DependencyList = []) {
  const ref = useRef<T>(null);

  useLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;
    const ctx = gsap.context(() => setup(root, prefersReducedMotion()), root);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return ref;
}
