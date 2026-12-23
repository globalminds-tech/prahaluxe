"use client";

import { useEffect, useRef } from "react";

/*
 * Motion effects in the style of github.com/gireeshkumarreddy/greenportfolio, written for this site.
 * Self-contained: it attaches to elements already on the page. Remove <ScrollEffects /> to turn it all off.
 */

/** Section titles and cards that fly in from the sides when they are scrolled into view. */
const FLY_IN = [
  ".lux-title",
  ".lux-cat",
  ".lux-col",
  ".lux-card",
  ".cat-title",
  ".royal-ptitle-flow",
  "#client-stories .text-center",
  ".cat-card",
  ".royal-live-item",
  "#client-stories .grid > *",
].join(", ");
/** Cards that lean toward the mouse. */
const TILT = ".royal-live-item, #client-stories .grid > *";

export function ScrollEffects() {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cleanups: Array<() => void> = [];

    // 1. Fly in: from the left or right edge, turned and slightly small, then settle
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          observer.unobserve(el);
          const box = el.getBoundingClientRect();
          const side = box.left + box.width / 2 < innerWidth / 2 ? -1 : 1;
          // on first load, hold back until the opening curtains are parting
          const wait = document.documentElement.hasAttribute("data-intro-done")
            ? 0
            : Math.max(0, 2000 - performance.now());
          el.animate(
            [
              {
                opacity: 0,
                translate: `${side * 45}vw 14vh`,
                rotate: `${side * 16}deg`,
                scale: 0.82,
              },
              { opacity: 1, translate: "0 0", rotate: "0deg", scale: 1 },
            ],
            {
              duration: 1300,
              delay: wait,
              easing: "cubic-bezier(0.16, 0.83, 0.2, 1)",
              fill: "backwards",
            },
          );
        }
      },
      { threshold: 0.05 },
    );
    document.querySelectorAll(FLY_IN).forEach((el) => observer.observe(el));
    cleanups.push(() => observer.disconnect());

    // 2. 3D tilt that follows the mouse
    if (window.matchMedia("(pointer: fine)").matches) {
      document.querySelectorAll<HTMLElement>(TILT).forEach((card) => {
        const move = (e: PointerEvent) => {
          const r = card.getBoundingClientRect();
          const x = ((e.clientX - r.left) / r.width - 0.5) * 8;
          const y = ((e.clientY - r.top) / r.height - 0.5) * -8;
          card.style.transition = "transform 0.15s ease-out";
          card.style.transform = `perspective(900px) rotateX(${y}deg) rotateY(${x}deg) translateY(-5px)`;
        };
        const leave = () => {
          card.style.transition = "transform 0.4s ease";
          card.style.transform = "";
        };
        card.addEventListener("pointermove", move);
        card.addEventListener("pointerleave", leave);
        cleanups.push(() => {
          card.removeEventListener("pointermove", move);
          card.removeEventListener("pointerleave", leave);
        });
      });
    }

    // 3. Thin gold bar showing how far down the page you are
    const progress = () => {
      const total = document.documentElement.scrollHeight - innerHeight;
      if (bar.current) {
        bar.current.style.transform = `scaleX(${total > 0 ? Math.min(1, scrollY / total) : 0})`;
      }
    };
    progress();
    window.addEventListener("scroll", progress, { passive: true });
    cleanups.push(() => window.removeEventListener("scroll", progress));

    return () => cleanups.forEach((done) => done());
  }, []);

  return (
    <div
      ref={bar}
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[3px] origin-left bg-[#E2B85C]"
      style={{ transform: "scaleX(0)" }}
    />
  );
}
