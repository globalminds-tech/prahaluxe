import { connection } from "next/server";
import type { Metadata } from "next";
import { container } from "@/infrastructure/di/container";
import { productSlug } from "@/core/domain/entities/product";
import { Money } from "@/core/domain/value-objects/money";
import type { StoreProductData } from "@/components/store/product-card";
import { MobileSearchView } from "@/components/store/mobile-search-view";

export const instant = false;

export const metadata: Metadata = {
  title: "Search Handcrafted Sarees — Praha Luxe",
  description: "Search authentic handloom silk, cotton, and bridal sarees on Praha Luxe.",
};

export default async function SearchPage() {
  await connection();

  let products: StoreProductData[] = [];
  try {
    const list = await container.listProducts().execute({ status: "active" });
    products = list.map((p) => ({
      id: p.id,
      sku: p.sku,
      name: p.name,
      slug: productSlug(p),
      priceMinor: p.price.minor,
      primaryImageUrl: p.primaryImageUrl,
      category: p.category ?? null,
      tags: p.tags,
      stock: p.stock,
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
  } catch {
    products = [];
  }

  return <MobileSearchView products={products} />;
}
