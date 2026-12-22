import { RoyalHero } from "@/components/store/royal/royal-hero";
import { RoyalCategories } from "@/components/store/royal/royal-categories";
import { LiveProducts, hasTag } from "@/components/store/royal/live-products";
import { VideoBackdrop } from "@/components/store/video-backdrop";
import { SectionDivider } from "@/components/store/royal/section-divider";
import { RoyalFooter } from "@/components/store/royal/royal-footer";
import { Header } from "@/components/store/header";
import type { StoreProductData } from "@/components/store/product-card";
import { connection } from "next/server";
import { productSlug } from "@/core/domain/entities/product";
import { Money } from "@/core/domain/value-objects/money";
import { CategoryRepository } from "@/infrastructure/categories/category-repository";
import { container } from "@/infrastructure/di/container";
import { TestimonialVideosSection } from "@/components/store/testimonial-videos-section";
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

  const pick = (word: string) => {
    const tagged = storeProducts.filter((p) => hasTag(p, word));
    return tagged.length > 0 ? tagged : storeProducts;
  };
  const bridalProducts = storeProducts.filter((p) => hasTag(p, "bridal"));

  return (
    <div className="home-video isolate min-h-screen flex flex-col bg-black text-[#F5E9CC] selection:bg-[#C6A778]/25 selection:text-[#1C1712]">
      {/* 1. STORE HEADER */}
      <Header products={storeProducts} categories={categories} />

      <VideoBackdrop
        src="/home-theme.mp4"
        poster="/home-theme-poster.jpg"
        dim="bg-black/40"
      />
      <main className="flex-1">
        {/* Royal black-and-gold stage: a centred column, as in the reference video */}
        <div className="royal-stage">
          {/* 2. HERO: velvet curtains, gold garlands, headline and button */}
          <RoyalHero banner={heroBanner} />

          <SectionDivider />

          <div className="royal-sides">
            {/* 3. SHOP BY CATEGORY */}
            <RoyalCategories categories={categories} />
          </div>

          <SectionDivider />

          {/* 4. FEATURED COLLECTIONS */}
          <LiveProducts
            label="Featured collections"
            title="Featured Collections"
            subtitle="Explore our handpicked collections for every special occasion."
            products={pick("featured")}
            href="/collections"
            cta="View All Collections"
          />

          <SectionDivider />

          {/* 5. NEW ARRIVALS */}
          <LiveProducts
            label="New arrivals"
            title="New Arrivals"
            subtitle="Fresh additions to our exclusive collection."
            products={pick("newarrival")}
            href="/collections?tag=new_arrival"
            cta="View All New Arrivals"
          />

          <SectionDivider />

          {/* 6. SEASONAL HIGHLIGHTS (bridal campaign) */}
          <LiveProducts
            label="Bridal collection"
            title="Bridal Collection"
            subtitle="Exquisite ensembles for your most special day."
            products={bridalProducts}
            href="/collections?tag=bridal"
            cta="Explore Bridal Collection"
          />

          <SectionDivider />

          {/* 8. CLIENT STORIES: video testimonials */}
          <div id="client-stories">
            <TestimonialVideosSection testimonials={testimonials} />
          </div>

          <SectionDivider />

          {/* 9. FOOTER */}
          <RoyalFooter />
        </div>
      </main>
    </div>
  );
}
