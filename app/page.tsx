import { RoyalIntro } from "@/components/store/royal/royal-intro";
import { hasTag } from "@/components/store/royal/live-products";
import { ScrollEffects } from "@/components/effects/scroll-effects";
import { Header } from "@/components/store/header";
import { HomeHero } from "@/components/store/home/home-hero";
import { HomeExperiences } from "@/components/store/home/home-experiences";
import {
  CategoryGrid,
  HomeFooter,
  NewArrivals,
  OurStory,
  TrustBar,
  TagSection,
} from "@/components/store/home/home-sections";
import type { StoreProductData } from "@/components/store/product-card";
import { connection } from "next/server";
import { productSlug } from "@/core/domain/entities/product";
import { Money } from "@/core/domain/value-objects/money";
import { CategoryRepository } from "@/infrastructure/categories/category-repository";
import { container } from "@/infrastructure/di/container";
import { heroBannerRepository } from "@/infrastructure/hero-banner/hero-banner-repository";
import { testimonialRepository } from "@/infrastructure/testimonials/testimonial-repository";

/** The preset tags' order on the homepage; tags typed in admin follow, by name. */
const TAG_ORDER = [
  "featured",
  "bestseller",
  "bridal",
  "handcrafted",
  "limitededition",
];

/** A homepage section for every tag in use. New arrivals have their own band above. */
function sectionsByTag(products: StoreProductData[]) {
  const byTag = new Map<
    string,
    { tag: string; title: string; products: StoreProductData[] }
  >();
  for (const product of products) {
    for (const tag of product.tags) {
      const key = tag.replace(/[^a-z0-9]/gi, "").toLowerCase();
      if (!key || key.startsWith("newarrival")) continue;
      const section = byTag.get(key) ?? {
        tag,
        title: tag
          .replace(/[_-]+/g, " ")
          .trim()
          .replace(/\b\w/g, (c) => c.toUpperCase()),
        products: [],
      };
      if (!section.products.includes(product)) section.products.push(product);
      byTag.set(key, section);
    }
  }
  const rank = (key: string) =>
    TAG_ORDER.includes(key) ? TAG_ORDER.indexOf(key) : TAG_ORDER.length;
  return [...byTag]
    .sort(([a], [b]) => rank(a) - rank(b) || a.localeCompare(b))
    .map(([, section]) => section);
}

export const instant = false;

export const metadata = {
  title: "Praha Luxe — Woven with Tradition, Styled for Today.",
  description:
    "Curated collection of handcrafted Indian sarees, bespoke festive ensembles and heritage textiles. Delivered across India.",
};

export default async function HomePage() {
  await connection();
  let storeProducts: StoreProductData[] = [];
  const categoryRepo = new CategoryRepository();
  const categories = await categoryRepo.list();
  const heroBanner = await heroBannerRepository.get().catch(() => null);
  const testimonials = await testimonialRepository.listActive().catch(() => []);

  try {
    const listUseCase = container.listProducts();
    const domainProducts = await listUseCase.execute({ status: "active" });

    storeProducts = domainProducts.map((p) => ({
      id: p.id,
      sku: p.sku,
      name: p.name,
      slug: productSlug(p),
      priceMinor: p.price.minor,
      stock: p.stock,
      primaryImageUrl: p.primaryImageUrl,
      tags: p.tags,
      category: p.category ?? null,
      offer: p.offer
        ? {
            active: p.offer.active,
            type: p.offer.type,
            value:
              p.offer.type === "percent"
                ? p.offer.percent
                : Money.toMajor(p.offer.amount),
            label: p.offer.label,
          }
        : null,
    }));
  } catch (err: unknown) {
    console.error("Storefront error loading products:", err);
  }

  // the hero needs a catalogue photo only when admin has no banner
  const bannerSrc = heroBanner?.imageUrl?.trim();
  const sarees = storeProducts.filter(
    (p) =>
      p.primaryImageUrl && (p.category ?? "").toLowerCase().includes("saree"),
  );
  const heroPhoto = bannerSrc
    ? null
    : ((sarees.find((p) => hasTag(p, "featured")) ?? sarees[0])
        ?.primaryImageUrl ?? null);

  const fresh = storeProducts.filter((p) => hasTag(p, "newarrival"));
  const tagSections = sectionsByTag(storeProducts);

  return (
    <div className="lux min-h-screen flex flex-col">
      <ScrollEffects />

      {/* Opening curtains */}
      <RoyalIntro />

      <Header products={storeProducts} categories={categories} />

      <main className="flex-1">
        <HomeHero
          photo={heroPhoto}
          banner={
            bannerSrc
              ? {
                  src: bannerSrc,
                  alt: heroBanner?.title || "Praha Luxe banner",
                  href: heroBanner?.primaryCtaLink || "/collections",
                }
              : null
          }
        />
        <div className="lux-ivory lux-trust-row">
          <div className="lux-wrap">
            <TrustBar />
          </div>
        </div>
        <CategoryGrid categories={categories} />
        <NewArrivals products={fresh.length > 0 ? fresh : storeProducts} />
        {/* rows take turns: photo cards after product cards */}
        {tagSections.map((section, i) => (
          <TagSection key={section.tag} {...section} dark={i % 2 === 1} />
        ))}
        <OurStory />
        <HomeExperiences stories={testimonials} />
        <HomeFooter />
      </main>
    </div>
  );
}
