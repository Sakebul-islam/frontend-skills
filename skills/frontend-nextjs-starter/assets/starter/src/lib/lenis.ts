import type Lenis from "lenis";

/** Module store for the single Lenis instance (created once in AnimationProvider). */
let lenisInstance: Lenis | null = null;

export const setLenis = (instance: Lenis | null) => {
  lenisInstance = instance;
};

export const getLenis = () => lenisInstance;

/** Scroll to an element or position with Lenis when it runs, natively otherwise. */
export const scrollToTarget = (target: HTMLElement | number, offset = -88) => {
  const lenis = lenisInstance;
  if (lenis) {
    lenis.scrollTo(target, { offset: typeof target === "number" ? 0 : offset });
    return;
  }
  if (typeof target === "number") {
    window.scrollTo({ top: target, behavior: "smooth" });
  } else {
    window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY + offset, behavior: "smooth" });
  }
};
