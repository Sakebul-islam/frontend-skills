"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";
import Link from "next/link";

type Props = {
  href: string;
  children: ReactNode;
  className?: string;
};

/** .btn-circle (sass/components/_buttons-extra.scss): the fill grows from where the pointer enters. */
const CircleButton = ({ href, children, className }: Props) => {
  const dotRef = useRef<HTMLSpanElement>(null);

  const place = (event: PointerEvent<HTMLAnchorElement>) => {
    const dot = dotRef.current;
    if (!dot) return;
    const rect = event.currentTarget.getBoundingClientRect();
    dot.style.left = `${event.clientX - rect.left}px`;
    dot.style.top = `${event.clientY - rect.top}px`;
  };

  return (
    <Link
      href={href}
      className={["btn-circle", "magnetic-item", className].filter(Boolean).join(" ")}
      onPointerEnter={place}
      onPointerLeave={place}
    >
      {children}
      <span className="btn-dot" ref={dotRef} aria-hidden="true" />
    </Link>
  );
};

export default CircleButton;
