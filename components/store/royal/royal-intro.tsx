"use client";

import { useEffect, useRef, useState } from "react";

/** When the logo leaves the centre, and how long it takes to reach the header (ms). */
const FLY_AT = 1500;
const FLY_FOR = 1100;

/**
 * Opening screen: two black velvet curtains close over the logo. As they part, the logo travels
 * into its place in the header. The `data-intro-done` flag (set in app/layout.tsx) hides it on repeat visits.
 */
export function RoyalIntro() {
  const logo = useRef<HTMLImageElement>(null);
  const tagline = useRef<HTMLSpanElement>(null);
  const [landed, setLanded] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const img = logo.current;
    if (!img || root.hasAttribute("data-intro-done")) return;

    // the header has one logo for phones and one for desktop: take the one on screen
    const target = () =>
      Array.from(
        document.querySelectorAll<HTMLElement>("[data-brand-logo]"),
      ).find((el) => el.getBoundingClientRect().width > 0);
    if (!target()) return;
    root.setAttribute("data-logo-flying", "");

    let flight: Animation | undefined;
    // keep in step with the CSS curtains, which may have started before this code ran
    const elapsed = Number(
      img.parentElement?.getAnimations()[0]?.currentTime ?? 0,
    );
    const timer = window.setTimeout(
      () => {
        const to = target()?.getBoundingClientRect();
        const from = img.getBoundingClientRect();
        if (!to) return;
        const scale = to.height / from.height;
        const x = to.left + to.width / 2 - (from.left + from.width / 2);
        const y = to.top + to.height / 2 - (from.top + from.height / 2);
        tagline.current?.animate([{ opacity: 1 }, { opacity: 0 }], {
          duration: 250,
          fill: "forwards",
        });
        flight = img.animate(
          [
            { transform: "translate(0, 0) scale(1)" },
            { transform: `translate(${x}px, ${y}px) scale(${scale})` },
          ],
          {
            duration: FLY_FOR,
            easing: "cubic-bezier(0.7, 0, 0.2, 1)",
            fill: "forwards",
          },
        );
        flight.onfinish = () => {
          root.removeAttribute("data-logo-flying");
          setLanded(true);
        };
      },
      Math.max(0, FLY_AT - elapsed),
    );

    return () => {
      window.clearTimeout(timer);
      flight?.cancel();
      root.removeAttribute("data-logo-flying");
    };
  }, []);

  return (
    <div className="praha-hero-playing fixed inset-0 z-[100] overflow-hidden pointer-events-none">
      <div className="praha-curtain-panel praha-curtain-left" />
      <div className="praha-curtain-panel praha-curtain-right" />
      <div className="praha-intro-logo absolute inset-0 flex flex-col items-center justify-center gap-3.5 opacity-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          ref={logo}
          src="/praha-luxe-logo.png"
          alt="PRAHA LUXE"
          className={`w-[210px] sm:w-[270px] md:w-[320px] h-auto select-none pointer-events-none ${landed ? "invisible" : ""}`}
        />
        <span
          ref={tagline}
          className="font-script text-xl sm:text-2xl md:text-3xl text-[#f3d999] tracking-wide drop-shadow-[0_2px_18px_rgba(0,0,0,0.9)]"
        >
          Woven with Tradition, Styled for Today
        </span>
      </div>
    </div>
  );
}
