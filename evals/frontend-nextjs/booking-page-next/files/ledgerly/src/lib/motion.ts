/** One easing family for the whole template (frontend design-direction §8). */
export const EASE = "power3.out";
export const EASE_IN_OUT = "power2.inOut";

/** true when the visitor asked for reduced motion (always false on the server). */
export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
