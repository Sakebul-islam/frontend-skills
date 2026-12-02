"use client";

import { useEffect, useRef } from "react";
import { scrollToTarget } from "@/lib/lenis";

/** House .progress-wrap: the ring fills with scroll progress; Enter/Space work too. */
const BackToTop = () => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const path = pathRef.current;
    if (!wrap || !path) return;

    const length = path.getTotalLength();
    path.style.strokeDasharray = `${length} ${length}`;
    path.style.strokeDashoffset = `${length}`;

    const update = () => {
      const scroll = window.scrollY;
      const height = document.documentElement.scrollHeight - window.innerHeight;
      path.style.strokeDashoffset = `${height > 0 ? length - (scroll * length) / height : length}`;
      wrap.classList.toggle("active-progress", scroll > 120);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <div
      className="progress-wrap"
      ref={wrapRef}
      role="button"
      tabIndex={0}
      aria-label="Back to top"
      onClick={() => scrollToTarget(0)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          scrollToTarget(0);
        }
      }}
    >
      <svg className="progress-circle svg-content" width="100%" height="100%" viewBox="-1 -1 102 102" aria-hidden="true">
        <path ref={pathRef} d="M50,1 a49,49 0 0,1 0,98 a49,49 0 0,1 0,-98" />
      </svg>
    </div>
  );
};

export default BackToTop;
