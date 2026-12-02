"use client";

import type { ReactNode } from "react";
import gsap from "gsap";
import { useGsapScope } from "@/hooks/useGsapScope";
import { EASE } from "@/lib/motion";

type Props = {
  children: ReactNode;
  /** share of the wrapper size the item may travel (house range 0.15–0.4) */
  strength?: number;
  className?: string;
};

/**
 * Magnetic pull (house: feux .btn-move / boostly tw-hover-btn): the child follows the pointer
 * and springs back. Fine pointers only; disabled under reduced motion.
 *   <MagneticWrap><CircleButton href="/contact">Let's talk</CircleButton></MagneticWrap>
 */
const MagneticWrap = ({ children, strength = 0.25, className }: Props) => {
  const ref = useGsapScope<HTMLDivElement>((root, reduced) => {
    if (reduced || !window.matchMedia("(pointer: fine)").matches) return;
    const item = root.firstElementChild as HTMLElement | null;
    if (!item) return;
    const s = Math.min(strength, 0.4);
    const xTo = gsap.quickTo(item, "x", { duration: 0.4, ease: EASE });
    const yTo = gsap.quickTo(item, "y", { duration: 0.4, ease: EASE });
    const move = (event: PointerEvent) => {
      const rect = root.getBoundingClientRect();
      xTo((event.clientX - rect.left - rect.width / 2) * s);
      yTo((event.clientY - rect.top - rect.height / 2) * s);
    };
    const leave = () => {
      xTo(0);
      yTo(0);
    };
    root.addEventListener("pointermove", move);
    root.addEventListener("pointerleave", leave);
    return () => {
      root.removeEventListener("pointermove", move);
      root.removeEventListener("pointerleave", leave);
    };
  }, [strength]);

  return (
    <div ref={ref} className={["d-inline-block", className].filter(Boolean).join(" ")} data-magnetic="">
      {children}
    </div>
  );
};

export default MagneticWrap;
