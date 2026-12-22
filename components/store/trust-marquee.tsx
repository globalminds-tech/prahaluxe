import { Check } from "lucide-react";

const POINTS = [
  "Exclusive Discounts",
  "Attractive Designs",
  "100000+ Satisfied Customers",
  "Made for Culture and Ethnicity",
  "Timeless Styles for Every Occasion",
];

/** Slow scrolling strip of store promises between the hero banner and the story section. */
export function TrustMarquee() {
  // Two identical halves; the track slides by exactly one half so the loop is seamless
  const half = (key: string) => (
    <div key={key} className="flex shrink-0 items-center" aria-hidden={key === "b"}>
      {POINTS.map((text) => (
        <span
          key={text}
          className="flex shrink-0 items-center gap-2 px-6 sm:px-9 font-serif text-sm sm:text-base text-[#F5E9CC] whitespace-nowrap"
        >
          <Check className="h-4 w-4 sm:h-[18px] sm:w-[18px] text-[#F7D174]" strokeWidth={2.4} />
          {text}
        </span>
      ))}
    </div>
  );

  return (
    <section aria-label="Why shop with us" className="w-full overflow-hidden bg-black border-y border-[#F7D174]/45 py-2.5 sm:py-3">
      <div className="praha-marquee flex w-max">
        {half("a")}
        {half("b")}
      </div>
    </section>
  );
}
