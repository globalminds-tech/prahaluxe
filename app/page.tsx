import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StoryVideoCard } from "@/components/store/story-video-card";
import { CircularCategoryBar } from "@/components/store/circular-category-bar";
import { FeaturedCarousel } from "@/components/store/featured-carousel";
import { Footer } from "@/components/store/footer";
import { Header } from "@/components/store/header";
import type { StoreProductData } from "@/components/store/product-card";
import { connection } from "next/server";
import { productSlug } from "@/core/domain/entities/product";
import { Money } from "@/core/domain/value-objects/money";
import { CategoryRepository } from "@/infrastructure/categories/category-repository";
import { container } from "@/infrastructure/di/container";
import { HeroCarousel } from "@/components/store/hero-carousel";
import { TestimonialVideosSection } from "@/components/store/testimonial-videos-section";
import { heroBannerRepository } from "@/infrastructure/hero-banner/hero-banner-repository";
import { offerCampaignRepository } from "@/infrastructure/offers/offer-campaign-repository";
import { testimonialRepository } from "@/infrastructure/testimonials/testimonial-repository";

export const instant = false;

export const metadata = {
  title: "Praha Luxe — Woven with Tradition, Styled for Today.",
  description:
    "Curated collection of handcrafted Indian sarees, bespoke festive ensembles and heritage textiles. Delivered across India.",
};

/**
 * Normalizes tag strings for consistent multi-tag matching
 * e.g. "New Arrival", "new_arrival", "new-arrival" => "new_arrival"
 * "bestseller", "Best Seller", "best_seller" => "bestseller"
 */
function normalizeTagKey(tag: string): string {
  const compact = tag.toLowerCase().trim().replace(/[\s-_]+/g, "");
  if (compact === "bestseller") return "bestseller";
  if (compact === "newarrival") return "new_arrival";
  if (compact === "limitededition") return "limited_edition";
  return tag.toLowerCase().trim().replace(/[\s-]+/g, "_");
}

function productMatchesTag(productTags: readonly string[], targetKey: string): boolean {
  const targetNorm = normalizeTagKey(targetKey);
  return productTags.some((t) => normalizeTagKey(t) === targetNorm);
}

function formatTagLabel(tagKey: string, originalTag?: string): string {
  if (originalTag && originalTag.trim().length > 0) {
    // If the original tag was "Bridal Wear", preserve capital words
    return originalTag
      .replace(/[_-]+/g, " ")
      .trim()
      .replace(/\b\w/g, (c) => c.toUpperCase());
  }
  return tagKey
    .replace(/[_-]+/g, " ")
    .trim()
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

export default async function HomePage() {
  await connection();
  let storeProducts: StoreProductData[] = [];
  let campaigns: import("@/core/domain/entities/offer-campaign").OfferCampaign[] = [];
  let heroBanner: import("@/core/domain/entities/hero-banner").HeroBannerConfig | null = null;
  const categoryRepo = new CategoryRepository();
  const categories = await categoryRepo.list();
  const testimonials = await testimonialRepository.listActive().catch(() => []);

  try {
    campaigns = await offerCampaignRepository.list();
    heroBanner = await heroBannerRepository.get();
  } catch (err) {
    console.error("Storefront error loading campaigns or hero banner:", err);
  }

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

  // 1. Primary tag showcases (strict matching, no fallbacks)
  const newArrivals = storeProducts.filter((p) => productMatchesTag(p.tags, "new_arrival"));
  const featured = storeProducts.filter((p) => productMatchesTag(p.tags, "featured"));
  const bestSellers = storeProducts.filter((p) => productMatchesTag(p.tags, "bestseller"));

  // 2. Dynamic tag sections: Any other tags that active products have (e.g. bridal, handcrafted, limited_edition)
  const standardKeys = new Set(["new_arrival", "featured", "bestseller"]);
  const dynamicTagMap = new Map<string, { label: string; products: StoreProductData[] }>();

  for (const product of storeProducts) {
    for (const rawTag of product.tags) {
      const key = normalizeTagKey(rawTag);
      if (!standardKeys.has(key) && key.length > 0) {
        if (!dynamicTagMap.has(key)) {
          const matching = storeProducts.filter((p) => productMatchesTag(p.tags, key));
          if (matching.length > 0) {
            dynamicTagMap.set(key, {
              label: formatTagLabel(key, rawTag),
              products: matching,
            });
          }
        }
      }
    }
  }

  const dynamicTagSections = Array.from(dynamicTagMap.entries()).map(([key, data]) => ({
    key,
    label: data.label,
    products: data.products,
  }));

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6EE] text-[#1C1712] selection:bg-[#C6A778]/25 selection:text-[#1C1712]">
      {/* 1. STORE HEADER */}
      <Header products={storeProducts} categories={categories} />

      <main className="flex-1">
        {/* 2. HERO BANNER */}
        <section className="w-full bg-[#FAF6EE]">
          <HeroCarousel campaigns={campaigns} heroBanner={heroBanner} />
        </section>

        {/* 5. PRODUCT SHOWCASE SECTIONS */}
        <div className="space-y-5 sm:space-y-8 py-6 sm:py-8">
            {/* NEW ARRIVALS */}
            {newArrivals.length > 0 && (
              <section className="container mx-auto px-4 sm:px-6">
                <FeaturedCarousel
                  products={newArrivals}
                  title="New Arrivals"
                  viewAllHref="/collections?tag=new_arrival"
                  compact
                />
              </section>
            )}

        {/* 3.5. THE STORY BEHIND PRAHA LUXE (Compact Full-Width Borderless Section) */}
        <section className="w-full bg-[linear-gradient(135deg,#1C1408_0%,#3D2D0E_35%,#6B4E16_55%,#3D2D0E_75%,#1C1408_100%)] mt-3 sm:mt-5 border-y border-[#F7D174]/25">
          <div className="max-w-[1360px] mx-auto px-6 sm:px-10 md:px-14 py-6 sm:py-8">
            <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] gap-6 lg:gap-10 items-center">
              {/* Left Editorial Copy */}
              <div className="flex flex-col items-start text-left">
                <h2 className="font-bodoni italic text-xl sm:text-2xl lg:text-3xl font-semibold tracking-wide text-[#F5E9CC] leading-tight">
                  The Story Behind{" "}
                  <span className="not-italic uppercase tracking-[0.06em] text-[#F7D174]">
                    PRAHA LUXE
                  </span>
                </h2>

                {/* Gold Line & Lotus Divider */}
                <div className="flex items-center gap-3 w-full max-w-xs my-2.5">
                  <div className="h-px flex-1 bg-gradient-to-r from-[#B5945B]/70 to-[#B5945B]/20" />
                  <svg
                    viewBox="0 0 32 20"
                    className="w-6 h-4 text-[#B5945B] shrink-0"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    aria-hidden="true"
                  >
                    <path d="M16 2c-2.5 4-2.5 9 0 13 2.5-4 2.5-9 0-13Z" />
                    <path d="M16 15c-4-1.5-7-5-7-9 3.5 1 5.5 3.5 7 9Z" />
                    <path d="M16 15c4-1.5 7-5 7-9-3.5 1-5.5 3.5-7 9Z" />
                    <path d="M16 15c-5.5 0-9.5-2-11-5 3.5 0 7 1.5 11 5Z" />
                    <path d="M16 15c5.5 0 9.5-2 11-5-3.5 0-7 1.5-11 5Z" />
                  </svg>
                  <div className="h-px flex-1 bg-gradient-to-l from-[#B5945B]/70 to-[#B5945B]/20" />
                </div>

                <p className="font-serif text-sm sm:text-base text-[#F5E9CC] leading-relaxed">
                  PRAHA LUXE was founded by friends Smitha Rajesh and Sridevi Sriram, united by a passion for fashion, confidence and individuality. Combining experience in logistics, boutique management, marketing and education, they curate collections that celebrate style, culture and personal expression.
                </p>

                <p className="font-serif text-sm sm:text-base text-[#F5E9CC]/80 leading-relaxed mt-2.5">
                  Discover thoughtfully selected ethnic wear, western wear, kids&apos; collections, fashion jewellery, accessories and customised return gifts for special moments.
                </p>

                <Link
                  href="/about"
                  className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#B5945B]/70 bg-[#C6A778] hover:bg-[#B5945B] px-5 py-2 text-xs font-semibold text-[#1C1712] transition-all duration-300"
                >
                  <span>Discover Our Story</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              {/* Right Framed Video */}
              <StoryVideoCard />
            </div>
          </div>
        </section>

            {/* FEATURED */}
            {featured.length > 0 && (
              <section className="container mx-auto px-4 sm:px-6">
                <FeaturedCarousel
                  products={featured}
                  title="Featured"
                  viewAllHref="/collections?tag=featured"
                />
              </section>
            )}

            {/* BEST SELLERS */}
            {bestSellers.length > 0 && (
              <section className="container mx-auto px-4 sm:px-6">
                <FeaturedCarousel
                  products={bestSellers}
                  title="Best Sellers"
                  viewAllHref="/collections?tag=bestseller"
                />
              </section>
            )}

            {/* ACCESSORIES BANNER */}
            <section className="w-full">
              <Link
                href="/collections?category=Accessories"
                className="group block w-full overflow-hidden"
              >
                <img
                  src="/accessories-banner.jpg"
                  alt="Explore Our Accessories - The perfect finishing touch for your traditional and contemporary look"
                  className="w-full h-auto block transition-transform duration-500 group-hover:scale-[1.01]"
                />
              </Link>
            </section>

            {/* DYNAMIC TAG SECTIONS */}
            {dynamicTagSections.map((section) => (
              <section key={section.key} className="container mx-auto px-4 sm:px-6">
                <FeaturedCarousel
                  products={section.products}
                  title={section.label}
                  viewAllHref={`/collections?tag=${encodeURIComponent(section.key)}`}
                />
              </section>
            ))}
          </div>

        {/* 6. CLIENT VIDEO TESTIMONIALS */}
        <TestimonialVideosSection testimonials={testimonials} />
      </main>

      {/* FOOTER */}
      <Footer />
    </div>
  );
}
