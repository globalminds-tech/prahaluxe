"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Silk from "./silk/Silk";
import { VideoBackdrop } from "./video-backdrop";

/**
 * The look of the header, on every store page: moving silk with gold corner pieces behind the see-through header. On the home page it also adds the saree video behind the page. It also trims the page
 * content at the header's lower edge, so nothing scrolls behind the menu.
 */
export function StoreBackdrop() {
  const backdrop = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const header = document.querySelector<HTMLElement>("[data-store-header]");
    const main = header?.parentElement?.querySelector<HTMLElement>("main");
    if (!header) return;

    const clip = () => {
      const bottom = header.getBoundingClientRect().bottom;
      if (backdrop.current) backdrop.current.style.height = `${bottom}px`;
      if (!main) return;
      const hidden = bottom - main.getBoundingClientRect().top;
      main.style.clipPath = hidden > 0 ? `inset(${hidden}px -100vw -100vw -100vw)` : "";
    };
    clip();
    window.addEventListener("scroll", clip, { passive: true });
    const resize = new ResizeObserver(clip);
    resize.observe(header);
    if (main) resize.observe(main);

    return () => {
      window.removeEventListener("scroll", clip);
      resize.disconnect();
      if (main) main.style.clipPath = "";
    };
  }, [pathname]);

  return (
    <>
      {/* the saree video belongs to the home page only */}
      {pathname === "/" && (
        <VideoBackdrop
          src="/home-saree.mp4"
          poster="/home-saree-poster.jpg"
          dim="bg-black/40"
          soft
        />
      )}
      <div
        ref={backdrop}
        data-store-backdrop
        aria-hidden="true"
        className="store-header-backdrop"
      >
        {/* taller than the header, so the folds keep the same soft shape as in the footer */}
        <div className="store-header-silk">
          {/* turned a little, so whole folds cross the short header as they do the footer */}
          <Silk color="#000000" intro={false} rotation={0.4} />
        </div>
        <i className="royal-foot-corner royal-foot-corner-l" />
        <i className="royal-foot-corner royal-foot-corner-r" />
      </div>
    </>
  );
}
