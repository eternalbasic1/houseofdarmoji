"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Fade and soften only at viewport edges; keep the reading area fully clear. */
export default function PortraitReveal({ children }: { children: ReactNode }) {
  const frame = useRef<HTMLDivElement>(null);
  const image = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = frame.current;
    const target = image.current;
    if (!container || !target) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let request = 0;
    let visible = false;

    function update() {
      request = 0;
      if (!container || !target) return;
      if (reduced.matches) {
        target.style.removeProperty("opacity");
        target.style.removeProperty("filter");
        target.style.removeProperty("transform");
        return;
      }
      const viewport = window.innerHeight;
      const bounds = container.getBoundingClientRect();
      const clamp = (value: number) => Math.max(0, Math.min(1, value));
      // A broad, sharp plateau between entry and exit. Account for the sticky nav.
      const header = document.querySelector("header")?.getBoundingClientRect().height ?? 80;
      const enter = clamp((viewport - bounds.top) / Math.min(bounds.height * 0.6, viewport * 0.2));
      const exit = clamp((bounds.bottom - header) / Math.min(bounds.height * 0.45, viewport * 0.16));
      const clarity = Math.min(enter, exit);
      const eased = clarity * clarity * (3 - 2 * clarity);
      target.style.opacity = String(0.15 + eased * 0.85);
      target.style.filter = eased === 1 ? "none" : `blur(${(1 - eased) * 4}px)`;
    }

    function schedule() {
      if (!request && (visible || reduced.matches))
        request = window.requestAnimationFrame(update);
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      // Also settle images immediately after fast scrolling or anchor jumps.
      update();
    });
    observer.observe(container);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    reduced.addEventListener("change", update);
    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(request);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reduced.removeEventListener("change", update);
    };
  }, []);

  return (
    <div className="founder-portrait" ref={frame}>
      <div className="portrait-reveal-image" ref={image}>{children}</div>
    </div>
  );
}
