"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { Plus } from "lucide-react";
import type { Category } from "@/core/domain/entities/category";

const SLIDE_MS = 4000;

/**
 * Cover photos with the background removed, stored in public/categories/cutouts and named after the cover file.
 * A cover without a cut-out (a freshly uploaded photo) is shown as it is, never with an older photo's cut-out.
 */
const CUTOUTS = new Set([
  "accessories",
  "anarkali",
  "gifts",
  "kids-wear",
  "kurtas",
  "saree",
]);
/** Cut-outs that are a standing person; the rest are products and sit smaller above the floor. */
const PEOPLE = new Set(["anarkali", "kurtas", "saree"]);

const fileName = (url: string) =>
  url
    .split("?")[0]
    .split("/")
    .pop()
    ?.replace(/\.\w+$/, "") ?? "";
const categoryHref = (name: string) =>
  `/collections?category=${encodeURIComponent(name)}`;
const pad = (n: number) => String(n).padStart(2, "0");

/** Cut-out when one exists for the cover file, otherwise the cover photo itself. */
function figureFor(c: Category) {
  const file = c.imageUrl ? fileName(c.imageUrl) : "";
  return {
    src: CUTOUTS.has(file) ? `/categories/cutouts/${file}.webp` : c.imageUrl,
    person: PEOPLE.has(file),
  };
}

/**
 * Row of category figures: the chosen one stands large and sharp in the middle,
 * the others fade out to each side, soft and small. Name and count sit bottom-left,
 * thumbnails in the middle, and a round button opens the collection.
 */
export function CategoryStage({
  categories = [],
}: {
  categories?: Category[];
}) {
  const [index, setIndex] = React.useState(0);

  const mainCategories = React.useMemo(
    () => categories.filter((c) => !c.parentId),
    [categories],
  );
  const total = mainCategories.length;

  React.useEffect(() => {
    if (total < 2) return;
    const timer = window.setTimeout(
      () => setIndex((index + 1) % total),
      SLIDE_MS,
    );
    return () => window.clearTimeout(timer);
  }, [index, total]);

  if (total === 0) return null;

  const current = Math.min(index, total - 1);
  const category = mainCategories[current];
  const half = Math.floor(total / 2);

  return (
    <section
      aria-label="Shop by category"
      aria-roledescription="carousel"
      className="relative w-full overflow-hidden select-none bg-black border-y border-[#F7D174]/45 h-[560px] md:h-[clamp(520px,48vw,700px)] [--step:36vw] md:[--step:23vw] [--fig:60vw] md:[--fig:21vw]"
    >
      {/* soft gold glow behind the chosen figure and a faint floor */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_45%_55%_at_50%_45%,rgba(247,209,116,0.16),transparent_70%)]"
      />

      {/* figures */}
      <div className="absolute inset-x-0 top-0 bottom-[120px] md:bottom-[110px]">
        {mainCategories.map((c, i) => {
          // signed distance from the chosen one, wrapping around the row
          const d = ((i - current + total + half) % total) - half;
          const abs = Math.abs(d);
          const visible = abs <= 2;
          const { src, person } = figureFor(c);
          const isActive = d === 0;
          const scale = isActive ? 1 : abs === 1 ? 0.78 : 0.6;
          const blur = isActive ? 0 : abs === 1 ? 5 : 9;
          return (
            <Link
              key={c.id}
              href={categoryHref(c.name)}
              aria-label={isActive ? `Shop ${c.name}` : `Show ${c.name}`}
              aria-hidden={!visible}
              tabIndex={visible ? 0 : -1}
              onClick={(e) => {
                if (!isActive) {
                  e.preventDefault();
                  setIndex(i);
                }
              }}
              className={`absolute bottom-0 left-1/2 block w-[var(--fig)] transition-[transform,filter,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                person ? "h-full" : "h-[78%]"
              } ${!visible ? "pointer-events-none" : ""}`}
              style={{
                transform: `translateX(calc(-50% + ${d} * var(--step))) scale(${scale})`,
                transformOrigin: "50% 100%",
                filter: blur ? `blur(${blur}px)` : "none",
                opacity: !visible ? 0 : isActive ? 1 : abs === 1 ? 0.8 : 0.5,
                zIndex: 10 - abs,
              }}
            >
              {src && (
                <Image
                  src={src}
                  alt={isActive ? c.name : ""}
                  fill
                  unoptimized
                  draggable={false}
                  sizes="(min-width: 768px) 21vw, 60vw"
                  className="object-contain object-bottom drop-shadow-[0_18px_30px_rgba(0,0,0,0.6)]"
                />
              )}
              <span
                aria-hidden="true"
                className="absolute -bottom-1 left-1/2 h-4 w-[70%] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(ellipse,rgba(247,209,116,0.28),transparent_70%)]"
              />
            </Link>
          );
        })}
      </div>

      {/* bottom bar: name and count, thumbnails, open button */}
      <div className="absolute inset-x-0 bottom-0 z-20 grid grid-cols-[1fr_auto] md:grid-cols-[1fr_auto_1fr] items-center gap-x-4 gap-y-3 px-5 sm:px-8 lg:px-10 pb-5 md:pb-6 pt-4">
        <div className="col-span-2 row-start-2 md:col-span-1 md:row-start-1 md:col-start-1">
          <p className="font-sans text-xs tracking-[0.18em] text-[#F5E9CC]/75 tabular-nums">
            {pad(current + 1)} / {pad(total)}
          </p>
          <h2
            key={category.id}
            className="praha-set-copy font-bodoni italic text-2xl sm:text-3xl text-[#F7D174] mt-0.5 leading-tight"
          >
            {category.name}
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Categories"
          className="row-start-1 col-span-2 md:col-span-1 md:col-start-2 flex items-center justify-center gap-2 sm:gap-3"
        >
          {mainCategories.map((c, i) => {
            const { src } = figureFor(c);
            return (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={i === current}
                aria-label={c.name}
                onClick={() => setIndex(i)}
                className={`relative h-12 w-12 sm:h-[60px] sm:w-[60px] shrink-0 overflow-hidden rounded-full border bg-[#14100a] transition-all ${
                  i === current
                    ? "border-[#F7D174] ring-1 ring-[#F7D174]/70 scale-105"
                    : "border-[#F7D174]/30 opacity-70 hover:opacity-100"
                }`}
              >
                {src && (
                  <Image
                    src={src}
                    alt=""
                    fill
                    unoptimized
                    draggable={false}
                    sizes="60px"
                    className="object-contain p-1.5"
                  />
                )}
              </button>
            );
          })}
        </div>

        <Link
          href={categoryHref(category.name)}
          aria-label={`Shop ${category.name}`}
          className="row-start-2 md:row-start-1 col-start-2 md:col-start-3 justify-self-end flex h-14 w-14 md:h-[68px] md:w-[68px] items-center justify-center rounded-full border border-[#F7D174] bg-black text-[#F7D174] shadow-[0_0_24px_rgba(247,209,116,0.25)] transition-all hover:bg-[#F7D174] hover:text-black hover:scale-105"
        >
          <Plus className="h-6 w-6" />
        </Link>
      </div>
    </section>
  );
}
