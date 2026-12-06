"use client";

import { useEffect } from "react";

/** Progressive motion: content remains visible before hydration and without JS. */
export default function SectionMotion() {
  useEffect(() => {
    const root = document.getElementById("main");
    if (!root) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const animations = new Set<Animation>();
    const seen = new WeakSet<Element>();
    const selector =
      ".section-heading, .section .prose, .objective-panel, .pillar-card, .challenge-progress, .venture-card, .principle-card, .philosophy-quote, .contact-info, .contact-form-panel, .team-bottom, .category-grid, .process-explorer";
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          observer.unobserve(entry.target);
          if (seen.has(entry.target)) continue;
          seen.add(entry.target);
          if (reduced.matches) continue;
          const element = entry.target as HTMLElement;
          const parent = element.parentElement;
          const stagger = parent?.matches(
            ".pillar-list, .founder-grid, .principle-grid, .venture-list",
          )
            ? Math.min(Array.from(parent.children).indexOf(element), 2) * 55
            : 0;
          const animation = element.animate(
            [
              {
                opacity: 0.6,
                transform: "translateY(8px)",
              },
              { opacity: 1, transform: "translateY(0)" },
            ],
            {
              duration: 580,
              delay: stagger,
              easing: "cubic-bezier(.22,1,.36,1)",
            },
          );
          animations.add(animation);
          animation.onfinish = () => animations.delete(animation);
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -20px 0px" },
    );
    function discover() {
      root?.querySelectorAll(selector).forEach((element) => {
        if (!seen.has(element)) observer.observe(element);
      });
    }
    function stop() {
      if (reduced.matches)
        animations.forEach((animation) => animation.cancel());
    }
    discover();
    // Include rows mounted when a visitor changes a venture filter.
    const mutations = new MutationObserver(discover);
    mutations.observe(root, { childList: true, subtree: true });
    reduced.addEventListener("change", stop);
    return () => {
      observer.disconnect();
      mutations.disconnect();
      reduced.removeEventListener("change", stop);
      animations.forEach((animation) => animation.cancel());
      animations.clear();
    };
  }, []);
  return null;
}
