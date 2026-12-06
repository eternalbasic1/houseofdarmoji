"use client";
import { useEffect, useRef } from "react";

/** A progressive, one-time Blur Text-style reveal; server text stays readable. */
export default function HeroTitle() {
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const pieces = ref.current?.querySelectorAll<HTMLElement>("[data-reveal]");
    const animations = Array.from(pieces ?? []).map((piece, index) =>
      piece.animate(
        [
          { opacity: 0.45, filter: "blur(5px)", transform: "translateY(8px)" },
          { opacity: 1, filter: "blur(0px)", transform: "translateY(0)" },
        ],
        {
          duration: 750,
          delay: index * 100,
          easing: "cubic-bezier(.22,1,.36,1)",
          fill: "backwards",
        },
      ),
    );
    return () => animations.forEach((animation) => animation.cancel());
  }, []);
  return (
    <h1 ref={ref}>
      <span className="hero-title-line" data-reveal>
        House of
      </span>
      <br />
      <span className="hero-name" data-reveal>
        Darmoji
      </span>
      <span className="hero-title-period">.</span>
    </h1>
  );
}
