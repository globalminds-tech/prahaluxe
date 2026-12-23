import Link from "next/link";
import { ArrowRight } from "lucide-react";

/**
 * Hero: the banner uploaded in admin, shown whole (those banners carry their own lettering).
 * With no banner, an ivory silk layout with a saree photograph and live text takes its place.
 */
export function HomeHero({
  photo,
  banner,
}: {
  photo: string | null;
  banner: { src: string; alt: string; href: string } | null;
}) {
  if (banner) {
    return (
      <section aria-label={banner.alt} className="lux-hero">
        <h1 className="sr-only">{banner.alt}</h1>
        {/* carries the banner's own backdrop up to the header curve, hiding none of it */}
        <div
          className="lux-hero-reach"
          style={{ backgroundImage: `url("${banner.src}")` }}
          aria-hidden="true"
        />
        <Link href={banner.href} className="lux-hero-banner">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={banner.src} alt={banner.alt} fetchPriority="high" />
        </Link>
      </section>
    );
  }

  return (
    <section aria-label="Saree collection" className="lux-hero">
      <div className="lux-slide lux-slide-silk">
        <div className="lux-hero-copy">
          <p className="lux-eyebrow">Exclusive</p>
          <h1 className="font-serif">
            Saree
            <br />
            Collection
          </h1>
          <span className="lux-rule" aria-hidden="true">
            ❖
          </span>
          <p className="lux-hero-sub font-serif">
            Timeless Drapes for Every Occasion
          </p>
          <Link href="/collections?category=Saree" className="lux-btn">
            Shop Now <ArrowRight aria-hidden="true" />
          </Link>
        </div>
        {photo && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={photo}
            alt="A model wearing a silk saree"
            className="lux-hero-photo"
            fetchPriority="high"
          />
        )}
      </div>
    </section>
  );
}
