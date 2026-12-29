"use client";

import { useEffect, useRef } from "react";

const CLICKABLE =
  'a[href], button:not(:disabled), [role="button"], summary, select, label[for], input[type="submit"], input[type="checkbox"], input[type="radio"], .cursor-pointer';
// Where the normal cursor is the better one: typing, and pop-ups the drawn cursor cannot sit above
const NATIVE =
  'textarea, input:not([type="submit"], [type="button"], [type="checkbox"], [type="radio"], [type="range"]), dialog[open], iframe';
// The point of the image that does the clicking
const HOT_X = 3;
const HOT_Y = 4;

/**
 * The store cursor. A plain CSS cursor cannot move, so on mouse devices the portrait is drawn
 * as an element that follows the pointer, and its pearl drop swings over anything clickable.
 */
export function GoldCursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const root = document.documentElement;
    const hide = () => {
      el.removeAttribute("data-on");
      root.removeAttribute("data-gold-cursor");
    };
    const move = (e: PointerEvent) => {
      const target = e.target instanceof Element ? e.target : null;
      if (e.pointerType !== "mouse" || location.pathname.startsWith("/admin") || target?.closest(NATIVE)) {
        hide();
        return;
      }
      el.style.transform = `translate3d(${e.clientX - HOT_X}px, ${e.clientY - HOT_Y}px, 0)`;
      el.setAttribute("data-on", "");
      el.toggleAttribute("data-hover", !!target?.closest(CLICKABLE));
      root.setAttribute("data-gold-cursor", "");
    };
    const leave = (e: PointerEvent) => {
      if (!e.relatedTarget) hide();
    };
    document.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerout", leave, { passive: true });
    return () => {
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerout", leave);
      hide();
    };
  }, []);

  return (
    <div ref={ref} className="gold-cursor" aria-hidden="true">
      {/* eslint-disable @next/next/no-img-element */}
      <img src="/cursor-head.png" alt="" width={28} height={46} />
      <img src="/cursor-drop.png" alt="" width={28} height={46} className="gold-cursor-drop" />
      <span className="gold-cursor-spark" />
    </div>
  );
}
