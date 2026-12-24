"use client";

import { useEffect, useRef } from "react";

/** The curtains hang closed, then open and leave the screen in one movement (seconds). */
export const TIE_AT = 1.2;
const OPEN_FOR = 2.6;
export const CURTAIN_FOR = TIE_AT + OPEN_FOR;
/** Height of the tie-back, as a share of the screen. */
const TIE_Y = 0.68;

const smooth = (t: number) => {
  const x = Math.min(1, Math.max(0, t));
  return x * x * (3 - 2 * x);
};
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** Not at all while the curtains are closed, fully once they are opening. */
const floating = (time: number) => smooth((time - TIE_AT) / 0.5);

/** Distance of a curtain's inner edge from its side of the screen, as a share of the width. */
function edgeAt(v: number, side: number, time: number) {
  const open = smooth((time - TIE_AT) / OPEN_FOR);
  const swept =
    v < TIE_Y
      ? 0.12 + 0.265 * (1 - Math.pow(Math.max(0, v) / TIE_Y, 1.9))
      : 0.12 + (v - TIE_Y) * 0.25;
  // a curve from closed to gone that leans through the swept shape, so it never stops there
  return (
    (1 - open) * (1 - open) * 0.5 +
    2 * open * (1 - open) * swept -
    open * open * 0.12
  );
}

type Art = {
  velvet: HTMLImageElement;
  trim: HTMLImageElement;
  tie: HTMLImageElement;
};

/** One curtain, drawn as the left one; the right one is this mirrored. */
function drawCurtain(
  ctx: CanvasRenderingContext2D,
  art: Art,
  width: number,
  height: number,
  time: number,
  side: number,
  layer: "cloth" | "trim",
) {
  const x = (y: number) => edgeAt(y / height, side, time) * width;
  // the design keeps a readable size on narrow screens too
  const scale = Math.min(1.5, Math.max(0.95, width / 900));

  if (layer === "cloth") {
    const shape = new Path2D();
    shape.moveTo(-60, -20);
    for (let y = -20; y <= height + 24; y += 8) shape.lineTo(x(y), y);
    shape.lineTo(-60, height + 24);
    shape.closePath();

    // no drop shadow: the curtain drawn second would cast it over the other one's design
    ctx.fillStyle = "#050505";
    ctx.fill(shape);

    // the velvet, row by row, so that its folds crowd together as it is gathered
    ctx.save();
    ctx.clip(shape);
    const { velvet } = art;
    const half = velvet.width / 2;
    const row = 4;
    // each row always holds the same cloth, so its folds are gathered and bend with the edge
    const cloth = Math.min(half - 52, width * 0.95 + 60);
    for (let y = 0; y < height; y += row) {
      const e = x(y);
      if (e <= 0) continue;
      ctx.drawImage(
        velvet,
        (side ? half : 0) + 26,
        (y / height) * velvet.height,
        cloth,
        (row / height) * velvet.height,
        0,
        y,
        e + 2,
        row + 1,
      );
    }
    ctx.fillStyle = "rgba(0,0,0,0.52)";
    ctx.fillRect(-60, 0, width, height);
    ctx.restore();
    return;
  }

  // the design is the same still picture, in the same place, as the one the page arrives with
  // (.praha-curtain-panel in globals.css). It goes off the side together with the curtain, keeping its shape
  const tileW = 104 * 0.85 * scale;
  const tileH = (tileW * art.trim.height) / art.trim.width;
  // as on the live site: it stays put until the cloth reaches it, then leaves at the same speed
  const reach = x(height * 0.4) - tileW * 0.84;
  const shift = Math.max(-tileW, Math.min(0, reach));
  ctx.fillStyle = "#030303";
  ctx.fillRect(shift - 2, 0, tileW * 0.84 + 2, height);
  for (let y = 0; y < height; y += tileH)
    ctx.drawImage(art.trim, shift, y, tileW, tileH);

  // a thread of light along the edge, so it stands clear of the dark parts of the page
  ctx.save();
  ctx.globalAlpha = floating(time);
  ctx.strokeStyle = "#e2bd72";
  ctx.lineWidth = 2;
  ctx.shadowColor = "rgba(226,189,114,0.9)";
  ctx.shadowBlur = 12;
  ctx.beginPath();
  for (let y = -20; y <= height + 24; y += 8) ctx.lineTo(x(y) + 4 * scale, y);
  ctx.stroke();
  ctx.restore();

  // the tassel tie that holds it back
  const tied = smooth((time - TIE_AT - 0.4) / 0.6);
  if (tied > 0) {
    const y = TIE_Y * height;
    const h = Math.min(height * 0.3, 300 * scale);
    const w = (h * art.tie.width) / art.tie.height;
    ctx.save();
    ctx.globalAlpha = tied;
    ctx.translate(x(y), y - h * 0.06);
    ctx.rotate(0.05 * floating(time) * Math.sin(time * 2.4 + side));
    ctx.drawImage(art.tie, -w * 0.08, 0, w, h);
    ctx.restore();
  }
}

/**
 * The opening curtains: black velvet with a still gold border down each side of the screen. The
 * cloth is gathered and drawn off in one movement. `onStart` fires with the first picture.
 */
export function VelvetCurtain({ onStart }: { onStart: () => void }) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx || document.documentElement.hasAttribute("data-intro-done"))
      return;

    let frame = 0;
    let gone = false;
    const load = (src: string) => {
      const image = new Image();
      image.src = src;
      return image.decode().then(() => image);
    };

    Promise.all([
      load("/curtain-black.webp"),
      load("/intro/trim.png?v=2"),
      load("/intro/tie.png"),
    ]).then(([velvet, trim, tie]) => {
      if (gone) return;
      const art = { velvet, trim, tie };
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      let start = 0;

      const draw = (now: number) => {
        if (!start) {
          start = now;
          onStart();
        }
        const time = (now - start) / 1000;
        const width = el.clientWidth;
        const height = el.clientHeight;
        if (
          el.width !== Math.round(width * ratio) ||
          el.height !== Math.round(height * ratio)
        ) {
          el.width = Math.round(width * ratio);
          el.height = Math.round(height * ratio);
        }
        ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
        ctx.clearRect(0, 0, width, height);
        // both cloths first, so neither curtain can cover the other one's design
        for (const layer of ["cloth", "trim"] as const) {
          drawCurtain(ctx, art, width, height, time, 0, layer);
          ctx.save();
          ctx.translate(width, 0);
          ctx.scale(-1, 1);
          drawCurtain(ctx, art, width, height, time, 2.4, layer);
          ctx.restore();
        }
        if (time < CURTAIN_FOR) frame = requestAnimationFrame(draw);
        else ctx.clearRect(0, 0, width, height);
      };
      frame = requestAnimationFrame(draw);
    });

    return () => {
      gone = true;
      cancelAnimationFrame(frame);
    };
  }, [onStart]);

  return (
    <canvas
      ref={canvas}
      aria-hidden="true"
      className="absolute inset-0 h-full w-full"
    />
  );
}
