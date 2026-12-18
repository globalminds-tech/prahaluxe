"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  ChevronDown,
  Headphones,
  Heart,
  Home,
  Layers,
  LayoutGrid,
  Menu,
  Search,
  ShoppingBag,
  Clock,
  Compass,
  Percent,
  Tag,
  X,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import type { Category } from "@/core/domain/entities/category";
import { useCart } from "@/hooks/use-cart";
import { useWishlist } from "@/hooks/use-wishlist";
import { CartSheet } from "./cart-sheet";
import { SearchDropdown } from "./search-dropdown";
import type { StoreProductData } from "./product-card";
import "./gold-text.css";

interface HeaderProps {
  products?: StoreProductData[];
  categories?: Category[];
}

export function Header({ products = [], categories }: HeaderProps) {
  const pathname = usePathname();
  const isCheckout = pathname === "/checkout";
  const { totalCount: cartCount } = useCart();
  const { count: wishlistCount } = useWishlist();

  const [cartOpen, setCartOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  // Derive categories list (from prop or unique from products)
  const categoryList = useMemo(() => {
    if (categories && categories.length > 0) {
      return categories.map((c) => ({
        id: c.id,
        name: c.name,
        slug: c.slug || c.name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      }));
    }
    const uniqueNames = Array.from(
      new Set(products.map((p) => p.category).filter(Boolean)),
    ) as string[];

    return uniqueNames.map((name, idx) => ({
      id: `cat_${idx}`,
      name,
      slug: name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    }));
  }, [categories, products]);

  const navItems = [
    { label: "The Collections", href: "/collections", hasDropdown: true },
    { label: "Sarees", href: "/collections?category=Sarees", hasDropdown: true },
    { label: "Ethnic Wear", href: "/collections?category=Kurtas", hasDropdown: true },
    { label: "Accessories", href: "/collections?category=Accessories", hasDropdown: true },
    { label: "Gifts & Custom Orders", href: "/offers", hasDropdown: false },
    { label: "Our Story", href: "/about", hasDropdown: false },
  ];

  return (
    <>
      {/* ========================================================
          TOP HEADER
          - Warm ivory surface with subtle beige border
          - Desktop: Logo | Collections Sarees Offers About Contact | Search | Wishlist | Account | Cart
          - Mobile: Menu | Logo | Wishlist | Cart
         ======================================================== */}
      <header
        className="sticky top-0 z-40 overflow-hidden border-b border-[#332B23]/40 shadow-[0_4px_24px_rgba(0,0,0,0.55)] backdrop-blur-md"
        style={{
          background:
            "radial-gradient(ellipse at 5% 0%, rgba(184, 130, 54, 0.16), transparent 32%), radial-gradient(ellipse at 95% 0%, rgba(184, 130, 54, 0.16), transparent 32%), linear-gradient(180deg, #1A1007 0%, #120B05 100%)",
        }}
      >
        {/* Top-Left & Top-Right Subtle Floral Mandala Corner Filigree */}
        <svg
          viewBox="0 0 180 120"
          aria-hidden="true"
          className="pointer-events-none select-none absolute top-0 left-0 h-24 sm:h-28 w-auto text-[#C9963B]/20"
          style={{ maskImage: "radial-gradient(ellipse at 0% 0%, black 22%, transparent 76%)" }}
          fill="none"
          stroke="currentColor"
          strokeWidth="0.9"
        >
          {Array.from({ length: 14 }).map((_, i) => (
            <g key={i} transform={`rotate(${i * 13} 0 0)`}>
              <path d="M0 0 C22 8 34 22 46 8 C58 -6 46 -22 0 0 Z" />
              <path d="M38 0 C56 10 72 22 86 6 C98 -8 78 -22 38 0 Z" />
              <circle cx="62" cy="8" r="2" fill="currentColor" opacity="0.5" />
              <path d="M74 0 C96 14 114 24 130 6 C140 -6 118 -20 74 0 Z" />
              <circle cx="106" cy="10" r="1.6" fill="currentColor" opacity="0.4" />
            </g>
          ))}
          <circle cx="0" cy="0" r="36" strokeDasharray="3 3" opacity="0.55" />
          <circle cx="0" cy="0" r="72" strokeDasharray="2 4" opacity="0.4" />
          <circle cx="0" cy="0" r="112" strokeDasharray="3 5" opacity="0.3" />
        </svg>

        <svg
          viewBox="0 0 180 120"
          aria-hidden="true"
          className="pointer-events-none select-none absolute top-0 right-0 h-24 sm:h-28 w-auto text-[#C9963B]/20 -scale-x-100"
          style={{ maskImage: "radial-gradient(ellipse at 0% 0%, black 22%, transparent 76%)" }}
          fill="none"
          stroke="currentColor"
          strokeWidth="0.9"
        >
          {Array.from({ length: 14 }).map((_, i) => (
            <g key={i} transform={`rotate(${i * 13} 0 0)`}>
              <path d="M0 0 C22 8 34 22 46 8 C58 -6 46 -22 0 0 Z" />
              <path d="M38 0 C56 10 72 22 86 6 C98 -8 78 -22 38 0 Z" />
              <circle cx="62" cy="8" r="2" fill="currentColor" opacity="0.5" />
              <path d="M74 0 C96 14 114 24 130 6 C140 -6 118 -20 74 0 Z" />
              <circle cx="106" cy="10" r="1.6" fill="currentColor" opacity="0.4" />
            </g>
          ))}
          <circle cx="0" cy="0" r="36" strokeDasharray="3 3" opacity="0.55" />
          <circle cx="0" cy="0" r="72" strokeDasharray="2 4" opacity="0.4" />
          <circle cx="0" cy="0" r="112" strokeDasharray="3 5" opacity="0.3" />
        </svg>

        <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 xl:px-12 h-20 sm:h-22 lg:h-24 flex items-center justify-between gap-3 lg:gap-6">
          {/* MOBILE & TABLET (< 1024px): Hamburger Menu & Emblem Logo */}
          <div className="flex lg:hidden items-center gap-2.5">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open Navigation Menu"
              className="h-10 w-10 flex items-center justify-center text-[#E8C77B] hover:bg-[#C9A87C]/10 rounded-xl -ml-1 transition-colors cursor-pointer select-none touch-manipulation"
            >
              <Menu className="h-6 w-6 stroke-[2.2px]" />
            </button>

            <Link href="/" className="flex items-center shrink-0 py-1">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/praha-luxe-logo.png"
                alt="Praha Luxe"
                className="h-14 sm:h-16 w-auto object-contain select-none pointer-events-none"
              />
            </Link>
          </div>

          {/* DESKTOP (>= 1024px): Emblem Logo + Vertical Gold Divider + Navigation Links */}
          <div className="hidden lg:flex items-center gap-5 xl:gap-7 min-w-0">
            <Link href="/" className="flex items-center shrink-0 py-1 group">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/praha-luxe-logo.png"
                alt="Praha Luxe"
                className="h-16 lg:h-[72px] xl:h-[78px] w-auto object-contain select-none pointer-events-none transition-transform group-hover:scale-[1.02]"
              />
            </Link>

            <span className="h-10 w-px bg-[#C9A87C]/45 shrink-0" aria-hidden="true" />

            {/* Center Navigation */}
            <nav className="flex items-center gap-4 xl:gap-6 shrink-0">
              {navItems.map((item) => {
                const isActive = item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={`inline-flex items-center gap-1 font-serif text-[14px] xl:text-[15.5px] font-medium tracking-wide transition-all duration-200 relative py-1.5 shrink-0 whitespace-nowrap ${isActive
                      ? "text-[#E8C77B]"
                      : "text-[#F2E8D5] hover:text-[#E8C77B]"
                      }`}
                  >
                    <span>{item.label}</span>
                    {item.hasDropdown && (
                      <ChevronDown className="h-3.5 w-3.5 text-[#C9A87C]/80 mt-0.5" />
                    )}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* RIGHT ACTIONS: Search Dropdown + Wishlist + Cart Bag + Account */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Search Dropdown / Trigger */}
            {!isCheckout && <SearchDropdown products={products} />}

            {/* Wishlist, Cart Bag & Account (Desktop >= 1024px) */}
            <div className="hidden lg:flex items-center gap-1.5 xl:gap-2">
              <Link
                href="/wishlist"
                aria-label="Wishlist"
                className={buttonVariants({
                  variant: "ghost",
                  size: "icon-sm",
                  className:
                    "relative text-[#C9A87C] hover:text-[#E8C77B] hover:bg-[#C9A87C]/10 rounded-full h-9 w-9",
                })}
              >
                <Heart className="h-4.5 w-4.5" />
                {wishlistCount > 0 && (
                  <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-[#B8976F] text-[#0F0D0B] font-mono text-[9px] flex items-center justify-center font-bold shadow-xs">
                    {wishlistCount}
                  </span>
                )}
              </Link>

              <Button
                variant="ghost"
                size="icon-sm"
                onClick={() => setCartOpen(true)}
                aria-label="Shopping Cart"
                className="relative text-[#C9A87C] hover:text-[#E8C77B] hover:bg-[#C9A87C]/10 rounded-full h-9 w-9"
              >
                <ShoppingBag className="h-4.5 w-4.5" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-[#B8976F] text-[#0F0D0B] font-mono text-[9px] flex items-center justify-center font-bold shadow-xs">
                    {cartCount}
                  </span>
                )}
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* ========================================================
          MOBILE NAVIGATION DRAWER (Slide-over)
          Updated with teal/copper theme
         ======================================================== */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden animate-in fade-in-0 duration-200">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />

          {/* Slide-over Drawer Panel */}
          <div className="relative w-4/5 max-w-xs bg-[#161310] text-[#E8C77B] h-full shadow-2xl flex flex-col z-10 border-r border-[#332B23]">
            {/* Drawer Header */}
            <div
              className="p-4 border-b border-[#C9A87C]/10 flex items-center justify-between"
              style={{ background: "linear-gradient(180deg, #161310 0%, #221D17 100%)" }}
            >
              <div className="flex items-center gap-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/praha-luxe-logo.png"
                  alt="Praha Luxe"
                  className="h-9 w-auto object-contain select-none pointer-events-none"
                />
                <span className="font-serif text-lg font-bold text-[#C9A87C]">PRAHA LUXE</span>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="p-1 rounded-md text-[#C9A87C] hover:bg-[#C9A87C]/10"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Drawer Navigation Links */}
            <div className="flex-1 overflow-y-auto p-4 space-y-2">
              {/* Flat Navigation Links */}
              <Link
                href="/collections"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 p-3 rounded-xl hover:bg-[#C9A87C]/5 transition-colors"
              >
                <LayoutGrid className="h-4.5 w-4.5 text-[#056677]" />
                <div>
                  <span className="text-sm font-medium text-[#C9A87C]">Collections</span>
                  <p className="text-[10px] text-[#3d5a5e] mt-0.5">Explore our complete curated catalog</p>
                </div>
              </Link>

              <Link
                href="/collections?sort=newest"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 p-3 rounded-xl hover:bg-[#C9A87C]/5 transition-colors"
              >
                <Clock className="h-4 w-4 text-[#B87333]" />
                <span className="text-sm font-medium text-[#C9A87C]">New Arrivals</span>
              </Link>

              <Link
                href="/collections?tag=featured"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 p-3 rounded-xl hover:bg-[#C9A87C]/5 transition-colors"
              >
                <Tag className="h-4 w-4 text-[#208280]" />
                <span className="text-sm font-medium text-[#C9A87C]">Featured</span>
              </Link>

              <Link
                href="/collections?tag=bestseller"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 p-3 rounded-xl hover:bg-[#C9A87C]/5 transition-colors"
              >
                <Heart className="h-4 w-4 text-[#4B9488]" />
                <span className="text-sm font-medium text-[#C9A87C]">Best Sellers</span>
              </Link>

              {/* Offers */}
              <Link
                href="/offers"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 p-3 rounded-xl hover:bg-[#C9A87C]/5 transition-colors"
              >
                <Percent className="h-4 w-4 text-[#B87333]" />
                <span className="text-sm font-medium text-[#C9A87C]">Special Offers</span>
              </Link>
            </div>

            {/* Drawer Footer */}
            <div className="p-4 border-t border-[#C9A87C]/15 space-y-2 bg-[#161310]">
              <a
                href="https://wa.me/971545281812?text=Hello%20Praha%20Luxe%2C%20I%20have%20an%20inquiry%20about%20your%20handcrafted%20sarees."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#C9A87C] hover:bg-[#035354] text-white text-xs font-semibold shadow-xs transition-colors"
              >
                <Headphones className="h-4 w-4" />
                <span>WhatsApp: +971 54 528 1812</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================
          MOBILE BOTTOM NAVIGATION (md:hidden alone)
         ======================================================== */}
      <nav
        aria-label="Mobile Bottom Navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-50 backdrop-blur-md border-t border-[#332B23] shadow-[0_-4px_20px_rgba(201, 168, 124,0.06)] pb-[max(env(safe-area-inset-bottom),0.5rem)] pt-1.5 transition-all"
        style={{
          background: "linear-gradient(180deg, rgba(26, 22, 18, 0.98) 0%, rgba(244, 238, 227, 0.98) 100%)",
        }}
      >
        <div className="grid grid-cols-4 items-center max-w-md mx-auto px-1">
          {/* 1. Home */}
          <Link
            href="/"
            className={`flex flex-col items-center justify-center py-1 transition-colors ${pathname === "/"
              ? "text-[#C9A87C] font-bold"
              : "text-[#C4A25E] hover:text-[#C9A87C]"
              }`}
          >
            <div className="relative">
              <Home className={`h-5 w-5 ${pathname === "/" ? "stroke-[2.4px]" : "stroke-[1.8px]"}`} />
            </div>
            <span className="text-[10px] tracking-tight mt-1">Home</span>
          </Link>

          {/* 2. Collections */}
          <Link
            href="/collections"
            className={`flex flex-col items-center justify-center py-1 transition-colors ${pathname.startsWith("/collections")
              ? "text-[#C9A87C] font-bold"
              : "text-[#C4A25E] hover:text-[#C9A87C]"
              }`}
          >
            <div className="relative">
              <LayoutGrid className="h-5 w-5 stroke-[1.8px]" />
            </div>
            <span className="text-[10px] tracking-tight mt-1">Collections</span>
          </Link>

          {/* 3. Bag (Cart) */}
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            aria-label="Shopping Bag"
            className={`flex flex-col items-center justify-center py-1 transition-colors relative ${cartOpen ? "text-[#C9A87C] font-bold" : "text-[#C4A25E] hover:text-[#C9A87C]"
              }`}
          >
            <div className="relative">
              <ShoppingBag className="h-5 w-5 stroke-[1.8px]" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-2.5 h-4 min-w-4 px-1 rounded-full bg-[#B8976F] text-[#0F0D0B] font-mono text-[9px] flex items-center justify-center font-bold shadow-xs">
                  {cartCount}
                </span>
              )}
            </div>
            <span className="text-[10px] tracking-tight mt-1">Bag</span>
          </button>

          {/* 4. Wishlist */}
          <Link
            href="/wishlist"
            className={`flex flex-col items-center justify-center py-1 transition-colors ${pathname === "/wishlist"
              ? "text-[#C9A87C] font-bold"
              : "text-[#C4A25E] hover:text-[#C9A87C]"
              }`}
          >
            <div className="relative">
              <Heart
                className={`h-5 w-5 ${pathname === "/wishlist" ? "fill-[#B8976F] text-[#C9A87C] stroke-[2px]" : "stroke-[1.8px]"
                  }`}
              />
              {wishlistCount > 0 && (
                <span className="absolute -top-1.5 -right-2.5 h-4 min-w-4 px-1 rounded-full bg-[#B8976F] text-[#E8C77B] font-mono text-[9px] flex items-center justify-center font-bold shadow-xs">
                  {wishlistCount}
                </span>
              )}
            </div>
            <span className="text-[10px] tracking-tight mt-1">Wishlist</span>
          </Link>
        </div>
      </nav>

      {/* Cart Slideover Sheet */}
      <CartSheet products={products} open={cartOpen} onOpenChange={setCartOpen} />
    </>
  );
}
