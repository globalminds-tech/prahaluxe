import { RoyalIntro } from "@/components/store/royal/royal-intro";
import { hasTag } from "@/components/store/royal/live-products";
import { ScrollEffects } from "@/components/effects/scroll-effects";
import { Header } from "@/components/store/header";
import { HomeHero } from "@/components/store/home/home-hero";
import { HomeExperiences } from "@/components/store/home/home-experiences";
import {
  CategoryGrid,
  CollectionGrid,
  HomeFooter,
  NewArrivals,
  OurStory,
  TrustBar,
  type Collection,
} from "@/components/store/home/home-sections";
import type { StoreProductData } from "@/components/store/product-card";
import { connection } from "next/server";
import { productSlug } from "@/core/domain/entities/product";
import { Money } from "@/core/domain/value-objects/money";
import { CategoryRepository } from "@/infrastructure/categories/category-repository";
import { container } from "@/infrastructure/di/container";
import { heroBannerRepository } from "@/infrastructure/hero-banner/hero-banner-repository";
import { testimonialRepository } from "@/infrastructure/testimonials/testimonial-repository";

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

  // Photographs for the hero and the collection cards come from the catalogue itself
  const used = new Set<string>();
  const photo = (...tests: ((p: StoreProductData) => boolean)[]) => {
    for (const test of tests) {
      const hit = storeProducts.find(
        (p) => p.primaryImageUrl && !used.has(p.id) && test(p),
      );
      if (hit) {
        used.add(hit.id);
        return hit.primaryImageUrl;
      }
    }
    return null;
  };
  const inCategory = (name: string) => (p: StoreProductData) =>
    (p.category ?? "").toLowerCase().includes(name);
  const tagged = (word: string) => (p: StoreProductData) => hasTag(p, word);

  // the hero needs a catalogue photo only when admin has no banner
  const bannerSrc = heroBanner?.imageUrl?.trim();
  const heroPhoto = bannerSrc
    ? null
    : photo(
        (p) => inCategory("saree")(p) && hasTag(p, "featured"),
        inCategory("saree"),
      );
  // Four fixed cards. Tagging a product with the card's name in admin puts its photo on the
  // card and lists it on the page the card opens.
  const collection = (
    title: string,
    cta: string,
    tag: string,
    focus: Collection["focus"],
    ...fallback: ((p: StoreProductData) => boolean)[]
  ): Collection => {
    const hasTagged = storeProducts.some(tagged(tag));
    const image = photo(tagged(tag), ...fallback);
    // with nothing tagged yet, open the category of the product in the picture
    const category = storeProducts.find((p) => p.primaryImageUrl === image)?.category;
    return {
      title,
      cta,
      href: hasTagged
        ? `/collections?tag=${tag}`
        : category
          ? `/collections?category=${encodeURIComponent(category)}`
          : "/collections",
      image,
      focus: hasTagged && tag !== "bridal" ? undefined : focus,
    };
  };
  const named = (word: RegExp) => (p: StoreProductData) => word.test(p.name);
  const collections: Collection[] = [
    collection("Bridal", "Collection", "bridal", { at: "50% 8%", zoom: 1.2 }),
    collection(
      "Festive",
      "Collection",
      "festive",
      { at: "50% 6%", zoom: 1.15 },
      named(/lehang/i),
    ),
    collection(
      "Traditional",
      "Collection",
      "traditional",
      { at: "72% 6%", zoom: 1.25 },
      named(/silk/i),
      inCategory("saree"),
    ),
    collection(
      "Everyday",
      "Elegance",
      "everyday",
      { at: "58% 22%", zoom: 1.2 },
      named(/anarkali/i),
      inCategory("kurta"),
    ),
  ];

  const fresh = storeProducts.filter((p) => hasTag(p, "newarrival"));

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
        <CollectionGrid items={collections} />
        <NewArrivals products={fresh.length > 0 ? fresh : storeProducts} />
        <OurStory />
        <HomeExperiences stories={testimonials} />
        <HomeFooter />
      </main>
    </div>
  );
}
