import { Reveal } from "./reveal";
import { Hotspots, type Hot } from "./hotspot";

const card = (label: string, category: string, x: number): Hot => ({
  label,
  href: `/collections?category=${encodeURIComponent(category)}`,
  x,
  y: 33.5,
  w: 16.6,
  h: 52,
});

/** "Our Story" picture band: five new-arrival cards, each opening its category. */
export function RoyalStoryBand() {
  return (
    <div className="royal-hscroll">
      <section aria-label="Our story and new arrivals" className="royal-band">
        <Reveal className="royal-band-reveal">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/royal/story.webp"
            alt="Our Story: a blend of tradition, craftsmanship and contemporary style across clothing, jewellery and accessories"
            className="royal-band-img"
            width={1774}
            height={887}
            loading="lazy"
          />
          <Hotspots
            items={[
              card("Silk Saree", "Saree", 5.7),
              card("Anarkali Suit", "Kurtas", 23.9),
              card("Gold Necklace", "Accessories", 41.9),
              card("Gold Earrings", "Accessories", 59.9),
              card("Accessories", "Accessories", 77.8),
            ]}
          />
        </Reveal>
      </section>
    </div>
  );
}
