"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { preload } from "react-dom";
import { CURTAIN_FOR, TIE_AT, VelvetCurtain } from "./velvet-curtain";

/** How long the logo takes to reach the header (ms). */
const FLY_FOR = 1100;

/**
 * Opening screen: the logo waits on the closed curtains and goes to the header as they open. The
 * `data-intro-done` flag (set here, or in app/layout.tsx if this never runs) puts the screen away.
 */
export function RoyalIntro() {
  const logo = useRef<HTMLImageElement>(null);
  const tagline = useRef<HTMLSpanElement>(null);
  const [started, setStarted] = useState(false);
  const onStart = useCallback(() => setStarted(true), []);
  // fetch the curtain artwork with the page, so it is there to be seen first
  for (const art of [
    "/curtain-black.webp",
    "/intro/trim.png",
    "/intro/border.png",
    "/intro/tassel.png",
    "/intro/tie.png",
  ])
    preload(art, { as: "image", fetchPriority: "high" });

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
    if (!started) return;

    let flight: Animation | undefined;
    const finish = () => {
      root.removeAttribute("data-logo-flying");
      root.setAttribute("data-intro-done", "");
    };
    // the logo waits while the curtains are closed, and lands as they finish opening
    const leaveAt = (TIE_AT + 0.4) * 1000;
    const words = tagline.current?.animate([{ opacity: 1 }, { opacity: 0 }], {
      delay: leaveAt - 200,
      duration: 300,
      fill: "forwards",
    });
    const timer = window.setTimeout(() => {
      const to = target()?.getBoundingClientRect();
      const from = img.getBoundingClientRect();
      if (!to || !from.height) return finish();
      const scale = to.height / from.height;
      const x = to.left + to.width / 2 - (from.left + from.width / 2);
      const y = to.top + to.height / 2 - (from.top + from.height / 2);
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
    }, leaveAt);
    // it waits in its header place until the curtains have gone
    const end = window.setTimeout(finish, (CURTAIN_FOR + 0.1) * 1000);

    return () => {
      window.clearTimeout(timer);
      window.clearTimeout(end);
      words?.cancel();
      flight?.cancel();
      root.removeAttribute("data-logo-flying");
    };
  }, [started]);

  return (
    <div className="praha-hero-playing fixed inset-0 z-[100] overflow-hidden pointer-events-none">
      {/* the closed curtains, shown with the page until the moving ones take over */}
      {!started && (
        <>
          <div className="praha-curtain-panel praha-curtain-left" />
          <div className="praha-curtain-panel praha-curtain-right" />
        </>
      )}
      <VelvetCurtain onStart={onStart} />
      <div className="praha-intro-logo absolute inset-0 flex flex-col items-center justify-center gap-3.5 opacity-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          ref={logo}
          src="/praha-luxe-logo.png"
          alt="PRAHA LUXE"
          className="relative z-10 h-auto w-[170px] select-none drop-shadow-[0_0_28px_rgba(0,0,0,0.85)] pointer-events-none sm:w-[210px] md:w-[240px]"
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
