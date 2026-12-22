import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "./section-heading";

/** Cream banner with the silk photo fading in from the left, a short story and a button to the About page. */
export function OurStory() {
  return (
    <section
      aria-label="Our story"
      className="relative w-full overflow-hidden bg-[#f6ecd9] border-y border-[#C6A24E]/40"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/home/fabric.png"
        alt=""
        aria-hidden="true"
        draggable={false}
        className="absolute inset-y-0 left-0 hidden h-full w-[48%] object-cover object-left [mask-image:linear-gradient(to_right,black_55%,transparent)] sm:block"
      />
      <div className="relative mx-auto grid max-w-[1200px] items-center px-5 py-7 sm:grid-cols-2 sm:px-8 sm:py-9">
        <div className="hidden sm:block" />
        <div className="flex flex-col items-center text-center sm:items-start sm:text-left">
          <div className="[&>div]:items-start sm:[&>div]:items-start">
            <SectionHeading title="Our Story" className="!items-center sm:!items-start" />
          </div>
          <p className="mt-3 max-w-md font-serif text-sm leading-relaxed text-[#2b1a14] sm:text-base">
            Praha Luxe brings together timeless traditional craft and modern
            elegance, curated for every special moment.
          </p>
          <Link
            href="/about"
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#5c0f24] px-5 py-2 text-xs font-semibold text-[#F5E9CC] shadow-md ring-1 ring-[#C6A24E]/70 transition-colors hover:bg-[#3d0816]"
          >
            Discover More
            <ArrowRight className="h-4 w-4 text-[#F7D174]" />
          </Link>
        </div>
      </div>
    </section>
  );
}
