"use client";

import dynamic from "next/dynamic";
import { useEffect, useState, type ComponentProps } from "react";
import type Silk from "./Silk";

const LazySilk = dynamic(() => import("./Silk"), { ssr: false });

/**
 * The moving silk, started only once the page has loaded (and the opening curtain has gone), so
 * its shader never competes with the content. The black header or footer shows until then.
 */
export function DeferredSilk(props: ComponentProps<typeof Silk>) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    let timer = 0;
    let watcher: MutationObserver | undefined;
    const start = () => {
      timer = window.setTimeout(() => setReady(true), 1200);
    };
    const whenCurtainGone = () => {
      if (root.hasAttribute("data-intro-done")) return start();
      watcher = new MutationObserver(() => {
        if (!root.hasAttribute("data-intro-done")) return;
        watcher?.disconnect();
        start();
      });
      watcher.observe(root, { attributeFilter: ["data-intro-done"] });
    };
    if (document.readyState === "complete") whenCurtainGone();
    else window.addEventListener("load", whenCurtainGone, { once: true });

    return () => {
      window.removeEventListener("load", whenCurtainGone);
      window.clearTimeout(timer);
      watcher?.disconnect();
    };
  }, []);

  // one pixel per CSS pixel is plenty for soft folds, and a quarter of the work on a phone
  return ready ? <LazySilk {...props} dpr={1} /> : null;
}
