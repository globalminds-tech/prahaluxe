import { PictureBand } from "./picture-band";
import { px } from "./hotspot";

const cat = (c: string) => `/collections?category=${encodeURIComponent(c)}`;
const tag = (t: string) => `/collections?tag=${encodeURIComponent(t)}`;

/** Featured Collections: five collection cards and a View All button. */
export function FeaturedBand() {
  const y = 243;
  const h = 470;
  return (
    <PictureBand
      src="/royal/featured.webp"
      title="Featured Collections"
      subtitle="Explore our handpicked collections for every special occasion."
      titleY={6}
      label="Featured collections"
      alt="Featured collections: Wedding, Festive, Jewellery, Accessories and Kids collections"
      hot={[
        px("Wedding Collection", tag("bridal"), 92, y, 305, h),
        px("Festive Collection", tag("festive"), 418, y, 300, h),
        px("Jewellery Collection", cat("Accessories"), 739, y, 301, h),
        px("Accessories Collection", cat("Accessories"), 1062, y, 298, h),
        px("Kids Collection", cat("Kids wear"), 1383, y, 305, h),
        px("View All Collections", "/collections", 656, 755, 457, 80),
      ]}
    />
  );
}

/** New Arrivals: five new pieces and a View All button. */
export function ArrivalsBand() {
  const y = 250;
  const h = 428;
  return (
    <PictureBand
      src="/royal/arrivals.webp"
      title="New Arrivals"
      subtitle="Fresh additions to our exclusive collection."
      titleY={6}
      label="New arrivals"
      alt="New arrivals: silk saree, Anarkali suit, gold necklace, gold earrings and designer clutch"
      hot={[
        px("Silk Saree", cat("Saree"), 113, y, 289, h),
        px("Anarkali Suit", cat("Kurtas"), 430, y, 285, h),
        px("Gold Necklace", cat("Accessories"), 744, y, 288, h),
        px("Gold Earrings", cat("Accessories"), 1062, y, 286, h),
        px("Designer Clutch", cat("Accessories"), 1376, y, 287, h),
        px("View All New Arrivals", tag("new_arrival"), 637, 723, 496, 83),
      ]}
    />
  );
}

/** Bridal Collection: four bridal categories and an Explore button. */
export function BridalBand() {
  const y = 268;
  const h = 392;
  return (
    <PictureBand
      src="/royal/bridal.webp"
      title="Bridal Collection"
      subtitle="Exquisite ensembles for your most special day."
      titleX={59.2}
      titleY={6}
      label="Bridal collection"
      alt="Bridal collection: bridal sarees, lehengas, jewellery and accessories"
      hot={[
        px("Bridal Sarees", cat("Saree"), 571, y, 269, h),
        px("Bridal Lehengas", tag("bridal"), 861, y, 275, h),
        px("Bridal Jewellery", cat("Accessories"), 1160, y, 274, h),
        px("Bridal Accessories", cat("Accessories"), 1456, y, 274, h),
        px("Explore Bridal Collection", tag("bridal"), 812, 713, 476, 87),
      ]}
    />
  );
}

/** Behind Praha Luxe: craft, materials and people, with a Discover Our Story button. */
export function BehindBand() {
  return (
    <PictureBand
      src="/royal/behind.webp"
      title="Behind Praha Luxe"
      subtitle="The Craft, The People, The Passion"
      titleY={6}
      label="Behind Praha Luxe"
      alt="Behind Praha Luxe: heritage craftsmanship, premium materials and our people"
      hot={[px("Discover Our Story", "/about", 660, 713, 455, 85)]}
    />
  );
}
