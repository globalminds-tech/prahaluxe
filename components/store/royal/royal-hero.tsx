import { Sparkles } from "./sparkles";
import { Hotspots } from "./hotspot";
import type { HeroBannerConfig } from "@/core/domain/entities/hero-banner";

/** Full-width hero picture (velvet curtains, gold garlands, paisley panel) with a live Shop Sarees button, gold dust and a velvet drape that lifts on load. */
export function RoyalHero({ banner }: { banner?: HeroBannerConfig | null }) {
  const custom = banner?.imageUrl?.trim();
  if (custom && banner) {
    return (
      <section
        aria-label={banner.title || "Praha Luxe banner"}
        className="royal-band royal-hero royal-hero-banner"
      >
        <h1 className="sr-only">{banner.title || "Praha Luxe"}</h1>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={custom}
          alt={banner.title || "Praha Luxe banner"}
          className="royal-band-img"
          style={{ objectPosition: banner.objectPosition || "50% 50%" }}
          fetchPriority="high"
        />
      </section>
    );
  }
  return (
    <section
      aria-label="Exclusive saree collection"
      className="royal-band royal-hero"
    >
      <h1 className="sr-only">Exclusive Saree Collection</h1>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/royal/hero.webp"
        alt="Exclusive saree collection: a curated range of timeless sarees for every special occasion"
        className="royal-band-img"
        width={1774}
        height={887}
        fetchPriority="high"
      />
      <i className="royal-glow" style={{ left: "23.6%" }} />
      <i
        className="royal-glow"
        style={{ left: "50%", animationDelay: "0.7s" }}
      />
      <i
        className="royal-glow"
        style={{ left: "76%", animationDelay: "1.4s" }}
      />
      <Sparkles />
      <Hotspots
        items={[
          {
            label: "Shop Sarees",
            href: "/collections?category=Saree",
            x: 40.4,
            y: 48,
            w: 19.4,
            h: 9,
          },
        ]}
      />
    </section>
  );
}
