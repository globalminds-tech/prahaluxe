"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Heart, Package, ShoppingBag } from "lucide-react";
import { toast } from "sonner";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/hooks/use-cart";
import { useWishlist } from "@/hooks/use-wishlist";

export interface StoreProductData {
  id: string;
  sku: string;
  name: string;
  slug: string;
  priceMinor: number;
  stock: number;
  primaryImageUrl: string | null;
  tags: readonly string[];
  category?: string | null;
  offer: {
    active: boolean;
    type: "percent" | "flat";
    value: number;
    label?: string;
  } | null;
}

interface ProductCardProps {
  product: StoreProductData;
  priority?: boolean;
  darkSurface?: boolean;
}

export function ProductCard({ product, darkSurface = false }: ProductCardProps) {
  const [mounted, setMounted] = useState(false);
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { addItem } = useCart();

  useEffect(() => {
    setMounted(true);
  }, []);

  const isFavorited = mounted && isInWishlist(product.sku);
  const isOutOfStock = product.stock <= 0;

  const originalPrice = product.priceMinor / 100;
  let effectivePrice = originalPrice;
  if (product.offer?.active) {
    if (product.offer.type === "percent") {
      const discount = (originalPrice * product.offer.value) / 100;
      effectivePrice = Math.max(0, originalPrice - discount);
    } else {
      effectivePrice = Math.max(0, originalPrice - product.offer.value);
    }
  }
  const hasDiscount = product.offer?.active && effectivePrice < originalPrice;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isOutOfStock) return;
    const added = addItem(product.sku, 1, product.stock);
    if (!added) {
      toast.error(`Cannot add more. You have reached the available stock limit (${product.stock}).`);
      return;
    }
    toast.success(`Added "${product.name}" to cart`);
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product.sku);
    if (!isFavorited) {
      toast.success(`Saved "${product.name}" to your wishlist`);
    }
  };

  return (
    <div className="group relative flex flex-col h-full bg-transparent border-0 shadow-none p-0 text-center">
      {/* Media container - Portrait 3:4 aspect ratio matching reference */}
      <div className="relative overflow-hidden rounded-2xl bg-[#EFE9DC]/60 border border-[#F7D174]/70 shadow-xs" suppressHydrationWarning>
        <Link href={`/products/${product.slug}`} className="block relative w-full" suppressHydrationWarning>
          <AspectRatio ratio={3 / 4} className="bg-[#EFE9DC]/60" suppressHydrationWarning>
            {product.primaryImageUrl ? (
              mounted ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={product.primaryImageUrl}
                  alt={product.name}
                  className="absolute inset-0 h-full w-full object-cover object-center scale-[1.16] transition-transform duration-700 ease-out group-hover:scale-[1.22]"
                  loading="lazy"
                  suppressHydrationWarning
                />
              ) : (
                <div
                  className="h-full w-full bg-[#EFE9DC]/60 transition-transform duration-700 ease-out"
                  suppressHydrationWarning
                />
              )
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-[#EFE9DC] text-[#9E7D45]">
                <Package className="h-8 w-8" />
              </div>
            )}
          </AspectRatio>
        </Link>

        {/* Top Badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-1 items-start z-10 pointer-events-none">
          {product.tags.includes("new_arrival") && (
            <span className="bg-[#C6A778] text-[#1C1712] font-semibold text-[9px] sm:text-[10px] px-2 py-0.5 rounded-full shadow-xs">
              New
            </span>
          )}

          {product.offer?.active && (
            <Badge className="bg-[#C6A778]/95 text-[#1C1712] font-medium text-[8px] sm:text-[9px] px-1.5 py-0.5 shadow-xs backdrop-blur-xs border-0">
              {product.offer.label || `${product.offer.value}% OFF`}
            </Badge>
          )}

          {isOutOfStock && (
            <Badge variant="destructive" className="text-[8px] sm:text-[9px] px-1.5 py-0.5 uppercase font-mono shadow-xs">
              Sold Out
            </Badge>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          type="button"
          onClick={handleToggleWishlist}
          aria-label={isFavorited ? "Remove from wishlist" : "Add to wishlist"}
          className={`wish-heart absolute top-2 right-2 z-10 h-7 w-7 sm:h-8 sm:w-8 rounded-full flex items-center justify-center transition-all ${
            isFavorited
              ? "bg-[#FFFDF8]/95 text-red-500 shadow-sm border border-[#D8CEBE]"
              : "bg-[#FFFDF8]/90 text-[#9E7D45] hover:bg-[#FFFDF8] hover:text-[#1C1712] border border-[#D8CEBE]/80 shadow-xs backdrop-blur-xs"
          }`}
        >
          <Heart className={`h-3.5 w-3.5 sm:h-4 sm:w-4 ${isFavorited ? "fill-red-500" : ""}`} />
        </button>
      </div>

      {/* Product Details - Left-aligned title, price with INR symbol and cart icon on right */}
      <div className="px-1 pt-2 sm:pt-2.5 space-y-1 text-left flex flex-col justify-between flex-1">
        <Link
          href={`/products/${product.slug}`}
          className={`text-[11px] sm:text-[13px] md:text-sm font-medium transition-colors line-clamp-2 leading-tight h-7.5 sm:h-9 overflow-hidden text-ellipsis text-left ${
            darkSurface
              ? "text-[#F7D174] hover:text-[#FFF0C2]"
              : "text-[#1C1712] hover:text-[#9E7D45]"
          }`}
          title={product.name}
        >
          {product.name}
        </Link>

        <div className="flex items-center justify-between gap-1 pt-0.5 mt-auto">
          <div className="flex items-baseline gap-1.5 flex-wrap">
            <span
              className={`text-[11.5px] sm:text-[13.5px] font-semibold ${
                darkSurface ? "text-[#F7D174]" : "text-[#1C1712]"
              }`}
            >
              ₹{Math.round(effectivePrice).toLocaleString("en-IN")}
            </span>
            {hasDiscount && (
              <span
                className={`text-[9.5px] sm:text-xs line-through ${
                  darkSurface ? "text-[#E2B85C]" : "text-[#9E7D45]"
                }`}
              >
                ₹{Math.round(originalPrice).toLocaleString("en-IN")}
              </span>
            )}
          </div>

          {!isOutOfStock && (
            <button
              type="button"
              onClick={handleAddToCart}
              aria-label={`Add ${product.name} to cart`}
              className={`h-7 w-7 sm:h-7.5 sm:w-7.5 rounded-full flex items-center justify-center active:scale-90 transition-all shrink-0 ${
                darkSurface
                  ? "text-[#F7D174] hover:text-[#FFF0C2] hover:bg-[#F7D174]/15"
                  : "text-[#1C1712] hover:text-[#9E7D45] hover:bg-[#EFE9DC]"
              }`}
              title="Add to cart"
            >
              <ShoppingBag className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
