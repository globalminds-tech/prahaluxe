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
}

export function ProductCard({ product }: ProductCardProps) {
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
      <div className="relative overflow-hidden rounded-2xl bg-[#221D17]/40 shadow-xs" suppressHydrationWarning>
        <Link href={`/products/${product.slug}`} className="block relative w-full" suppressHydrationWarning>
          <AspectRatio ratio={3 / 4} className="bg-[#221D17]/40" suppressHydrationWarning>
            {product.primaryImageUrl ? (
              mounted ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={product.primaryImageUrl}
                  alt={product.name}
                  className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                  suppressHydrationWarning
                />
              ) : (
                <div
                  className="h-full w-full bg-[#221D17]/40 transition-transform duration-700 ease-out"
                  suppressHydrationWarning
                />
              )
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-[#221D17] text-[#7AA79D]">
                <Package className="h-8 w-8" />
              </div>
            )}
          </AspectRatio>
        </Link>

        {/* Top Badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-1 items-start z-10 pointer-events-none">
          {product.tags.includes("new_arrival") && (
            <span className="bg-[#B8976F] text-[#E8C77B] font-semibold text-[9px] sm:text-[10px] px-2 py-0.5 rounded-full shadow-xs">
              New
            </span>
          )}

          {product.offer?.active && (
            <Badge className="bg-[#B8976F]/95 text-[#0F0D0B] font-medium text-[8px] sm:text-[9px] px-1.5 py-0.5 shadow-xs backdrop-blur-xs border-0">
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
          className={`absolute top-2 right-2 z-10 h-7 w-7 sm:h-8 sm:w-8 rounded-full flex items-center justify-center transition-all ${
            isFavorited
              ? "bg-[#1A1612]/95 text-red-500 shadow-sm"
              : "bg-[#1A1612]/80 text-[#C9A87C] hover:bg-[#1A1612] hover:text-[#C9A87C] shadow-xs backdrop-blur-xs"
          }`}
        >
          <Heart className={`h-3.5 w-3.5 sm:h-4 sm:w-4 ${isFavorited ? "fill-red-500" : ""}`} />
        </button>
      </div>

      {/* Product Details - Left-aligned title, price with INR symbol and cart icon on right */}
      <div className="pt-2 sm:pt-2.5 space-y-1 text-left flex flex-col justify-between flex-1">
        <Link
          href={`/products/${product.slug}`}
          className="text-[11px] sm:text-[13px] md:text-sm font-medium text-[#E8C77B] hover:text-[#C9A87C] transition-colors line-clamp-2 leading-tight h-7.5 sm:h-9 overflow-hidden text-ellipsis text-left"
          title={product.name}
        >
          {product.name}
        </Link>

        <div className="flex items-center justify-between gap-1 pt-0.5 mt-auto">
          <div className="flex items-baseline gap-1.5 flex-wrap">
            <span className="text-[11.5px] sm:text-[13.5px] font-semibold text-[#E8C77B]">
              ₹{Math.round(effectivePrice).toLocaleString("en-IN")}
            </span>
            {hasDiscount && (
              <span className="text-[9.5px] sm:text-xs text-[#C4A25E] line-through">
                ₹{Math.round(originalPrice).toLocaleString("en-IN")}
              </span>
            )}
          </div>

          {!isOutOfStock && (
            <button
              type="button"
              onClick={handleAddToCart}
              aria-label={`Add ${product.name} to cart`}
              className="h-7 w-7 sm:h-7.5 sm:w-7.5 rounded-full flex items-center justify-center text-[#E8C77B] hover:text-[#C9A87C] hover:bg-[#C9A87C]/10 active:scale-90 transition-all shrink-0"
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
