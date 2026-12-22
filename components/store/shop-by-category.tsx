import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Category } from "@/core/domain/entities/category";
import { SectionHeading } from "./section-heading";

const categoryHref = (name: string) =>
  `/collections?category=${encodeURIComponent(name)}`;

/** Cream section with one arched, gold-framed card per main category; name and photo come from the catalog. */
export function ShopByCategory({ categories = [] }: { categories?: Category[] }) {
  const main = categories.filter((c) => !c.parentId);
  if (main.length === 0) return null;

  return (
    <section
      aria-label="Shop by category"
      className="relative w-full overflow-hidden bg-[#f6ecd9] bg-[radial-gradient(ellipse_80%_70%_at_50%_0%,#fbf4e6,transparent)] py-6 sm:py-8"
    >
      {/* eslint-disable @next/next/no-img-element */}
      <img
        src="/home/leaf-left.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-1/3 hidden h-40 w-auto mix-blend-multiply opacity-80 [mask-image:radial-gradient(ellipse_at_left,black_35%,transparent_80%)] lg:block"
      />
      <img
        src="/home/leaf-right.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-8 hidden h-40 w-auto mix-blend-multiply opacity-80 [mask-image:radial-gradient(ellipse_at_right,black_35%,transparent_80%)] lg:block"
      />
      {/* eslint-enable @next/next/no-img-element */}

      <SectionHeading title="Shop by Category" />

      <ul className="mx-auto mt-5 flex max-w-[1100px] snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 sm:gap-4 sm:px-6 md:grid md:grid-cols-5 md:overflow-visible [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {main.map((c) => (
          <li key={c.id} className="w-[38%] shrink-0 snap-center sm:w-[26%] md:w-auto">
            <Link
              href={categoryHref(c.name)}
              className="group relative block aspect-[3/4] overflow-hidden rounded-t-[999px] rounded-b-2xl border-[3px] border-[#C6A24E] bg-[#4a0b1c] shadow-[0_8px_20px_rgba(74,11,28,0.25)] transition-transform duration-300 hover:-translate-y-1"
            >
              {c.imageUrl && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={c.imageUrl}
                  alt={c.name}
                  draggable={false}
                  className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              )}
              <span className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-1.5 bg-gradient-to-b from-[#5c0f24] to-[#3d0816] px-2 py-2.5 font-serif text-sm text-[#F5E9CC] sm:text-[15px]">
                {c.name}
                <ArrowRight className="h-3.5 w-3.5 text-[#F7D174]" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
