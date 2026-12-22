import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "./section-heading";

export interface FeaturedCollection {
  key: string;
  label: string;
  imageUrl?: string | null;
}

/** Maroon band with one card per product tag (Bridal, Festive...); the picture is the first product with that tag. */
export function FeaturedCollections({
  collections,
}: {
  collections: FeaturedCollection[];
}) {
  const shown = collections.slice(0, 4);
  if (shown.length === 0) return null;

  return (
    <section
      aria-label="Featured collections"
      className="relative w-full overflow-hidden bg-[linear-gradient(180deg,#5c0f24_0%,#470a1a_100%)] py-6 sm:py-8"
    >
      {/* eslint-disable @next/next/no-img-element */}
      <img
        src="/home/maroon-tr.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 hidden h-28 w-auto opacity-90 lg:block"
      />
      <img
        src="/home/maroon-bl.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 hidden h-28 w-auto opacity-90 lg:block"
      />
      {/* eslint-enable @next/next/no-img-element */}

      <SectionHeading title="Featured Collections" tone="light" />

      <ul className="relative mx-auto mt-5 flex max-w-[1100px] flex-wrap justify-center gap-3 px-4 sm:px-6 lg:gap-4">
        {shown.map((c) => (
          <li key={c.key} className="w-[calc(50%-0.375rem)] lg:w-[calc(25%-0.75rem)]">
            <Link
              href={`/collections?tag=${encodeURIComponent(c.key)}`}
              className="group relative flex h-28 overflow-hidden rounded-2xl border border-[#C6A24E]/80 bg-[linear-gradient(135deg,#4a0b1c,#2f0711)] transition-colors hover:border-[#F7D174] sm:h-32"
            >
              <span className="relative z-10 flex flex-1 flex-col justify-center pl-4 pr-1 text-[#F5E9CC]">
                <span className="font-bodoni text-lg leading-tight sm:text-xl">
                  {c.label}
                </span>
                <span className="mt-1 inline-flex items-center gap-1 text-[11px] text-[#F5E9CC]/80 sm:text-xs">
                  Collection <ArrowRight className="h-3 w-3" />
                </span>
              </span>
              {c.imageUrl && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={c.imageUrl}
                  alt=""
                  draggable={false}
                  className="absolute inset-y-0 right-0 h-full w-[55%] object-cover object-top [mask-image:linear-gradient(to_right,transparent,black_45%)] transition-transform duration-500 group-hover:scale-105"
                />
              )}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
