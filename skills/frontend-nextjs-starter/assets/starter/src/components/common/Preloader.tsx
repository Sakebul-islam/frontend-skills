"use client";

import { useEffect, useState } from "react";
import Image, { type StaticImageData } from "next/image";
import { markPreloaderDone } from "@/lib/preloader";
import { prefersReducedMotion } from "@/lib/motion";

type Props = {
  logo: StaticImageData;
};

/**
 * Quiet preloader: page background, logo mark, one thin ring (components/_preloader.scss).
 * Fades ≤ 1s after `load`, tells AnimationProvider to start the reveals, then unmounts.
 */
const Preloader = ({ logo }: Props) => {
  const [fadeOut, setFadeOut] = useState(false);
  const [removed, setRemoved] = useState(false);

  useEffect(() => {
    let timer: number | undefined;
    let removeTimer: number | undefined;
    const start = () => {
      timer = window.setTimeout(
        () => {
          markPreloaderDone();
          setFadeOut(true);
          if (prefersReducedMotion()) setRemoved(true);
          // fallback: transitionend never fires in background tabs or when transitions are disabled
          else removeTimer = window.setTimeout(() => setRemoved(true), 800);
        },
        prefersReducedMotion() ? 0 : 200,
      );
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      window.removeEventListener("load", start);
      window.clearTimeout(timer);
      window.clearTimeout(removeTimer);
    };
  }, []);

  if (removed) return null;

  return (
    <div
      className="preloader"
      aria-hidden="true"
      style={{ opacity: fadeOut ? 0 : 1, transition: "opacity 0.5s ease", pointerEvents: fadeOut ? "none" : "auto" }}
      onTransitionEnd={() => {
        if (fadeOut) setRemoved(true);
      }}
    >
      <div className="spinner-wrap">
        <div className="preloader-logo">
          <Image src={logo} alt="" priority />
        </div>
        <div className="spinner" />
      </div>
    </div>
  );
};

export default Preloader;
