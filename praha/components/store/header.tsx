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

  // Clean navigation items without duplicates or tags
  const navItems = [
    { label: "Collections", href: "/collections" },
    { label: "Find Your Match", href: "/quiz" },
    { label: "Offers", href: "/offers" },
    { label: "About", href: "/about" },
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
        className="sticky top-0 z-40 border-b border-[#D5CCBB]/80 shadow-[0_2px_12px_rgba(7,60,53,0.04)] backdrop-blur-md"
        style={{
          background: "linear-gradient(180deg, rgba(255, 252, 245, 0.98) 0%, rgba(249, 244, 235, 0.96) 60%, rgba(228, 221, 205, 0.94) 100%)",
        }}
      >
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 h-20 sm:h-22 lg:h-24 flex items-center justify-between gap-3 lg:gap-8">
          {/* MOBILE & TABLET (< 1024px): Hamburger Menu & Full Brand Logo */}
          <div className="flex lg:hidden items-center gap-2.5">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open Navigation Menu"
              className="h-10 w-10 flex items-center justify-center text-[#073C35] hover:text-[#073C35] hover:bg-[#073C35]/10 active:bg-[#073C35]/15 rounded-xl -ml-1 transition-colors cursor-pointer select-none touch-manipulation"
            >
              <Menu className="h-6 w-6 stroke-[2.2px]" />
            </button>

            <Link href="/" className="flex items-center gap-2.5 shrink-0 py-1">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/nivi-logo-transparent.png"
                alt="NiVi"
                className="h-14 sm:h-16 w-auto object-contain select-none pointer-events-none drop-shadow-sm"
              />
              <div className="flex flex-col text-left justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/nivi-wordmark.png"
                  alt="NiVi"
                  className="h-8 sm:h-9 w-auto object-contain select-none pointer-events-none drop-shadow-sm"
                />
                <span className="gold-quote text-[0.82rem] sm:text-[0.92rem] leading-tight select-none mt-0.5">
                  Woven with Tradition, Styled for Today.
                </span>
              </div>
            </Link>
          </div>

          {/* DESKTOP (>= 1024px): Logo & Navigation Links */}
          <div className="hidden lg:flex items-center gap-6 xl:gap-10 min-w-0">
            <Link href="/" className="flex items-center gap-3.5 shrink-0 py-1 group">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/nivi-logo-transparent.png"
                alt="NiVi"
                className="h-16 lg:h-18 xl:h-20 w-auto object-contain select-none pointer-events-none drop-shadow-sm transition-transform group-hover:scale-[1.02]"
              />
              <div className="flex flex-col text-left justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/nivi-wordmark.png"
                  alt="NiVi"
                  className="h-8.5 xl:h-10 w-auto object-contain select-none pointer-events-none drop-shadow-sm"
                />
                <div className="block">
                  <span className="gold-quote text-[0.92rem] xl:text-[1.05rem] leading-tight select-none mt-0.5">
                    Woven with Tradition, Styled for Today.
                  </span>
                </div>
              </div>
            </Link>

            {/* Center Navigation */}
            <nav className="flex items-center gap-5 xl:gap-8 shrink-0">
              {navItems.map((item) => {
                const isActive = item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={`text-[13.5px] xl:text-[15px] font-medium tracking-wide transition-all duration-200 relative py-1.5 shrink-0 whitespace-nowrap ${isActive
                      ? "text-[#073C35] font-semibold"
                      : "text-[#30251F]/80 hover:text-[#073C35]"
                      }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#073C35] rounded-full" />
                    )}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* RIGHT ACTIONS: Search Dropdown + Wishlist + Cart Bag */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Search Dropdown / Trigger (Hidden on checkout to prevent distractions & autofill collisions) */}
            {!isCheckout && <SearchDropdown products={products} />}

            {/* Wishlist and Cart Bag (Desktop >= 1024px) */}
            <div className="hidden lg:flex items-center gap-2 lg:gap-2.5">
              <Link
                href="/wishlist"
                aria-label="Wishlist"
                className={buttonVariants({
                  variant: "ghost",
                  size: "icon-sm",
                  className:
                    "relative text-[#073C35] hover:text-[#073C35] hover:bg-[#073C35]/8 rounded-full h-9 w-9 lg:h-10 lg:w-10",
                })}
              >
                <Heart className="h-4.5 w-4.5 lg:h-5 lg:w-5" />
                {wishlistCount > 0 && (
                  <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-[#DCAEB6] text-[#30251F] font-mono text-[9px] flex items-center justify-center font-bold shadow-xs">
                    {wishlistCount}
                  </span>
                )}
              </Link>

              <Button
                variant="ghost"
                size="icon-sm"
                onClick={() => setCartOpen(true)}
                aria-label="Shopping Cart"
                className="relative text-[#073C35] hover:text-[#073C35] hover:bg-[#073C35]/8 rounded-full h-9 w-9 lg:h-10 lg:w-10"
              >
                <ShoppingBag className="h-4.5 w-4.5 lg:h-5 lg:w-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-[#073C35] text-white font-mono text-[9px] flex items-center justify-center font-bold shadow-xs">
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
          <div className="relative w-4/5 max-w-xs bg-[#faf8f2] text-neutral-900 h-full shadow-2xl flex flex-col z-10 border-r border-[#d2c8b5]">
            {/* Drawer Header */}
            <div
              className="p-4 border-b border-[#023036]/10 flex items-center justify-between"
              style={{ background: "linear-gradient(180deg, #FAF8F5 0%, #EFEAE1 100%)" }}
            >
              <div className="flex items-center gap-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/nivi-logo-transparent.png"
                  alt="NiVi"
                  className="h-9 w-auto object-contain select-none pointer-events-none drop-shadow-sm"
                />
                <span className="font-serif text-lg font-bold text-[#023036]">NiVi</span>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="p-1 rounded-md text-[#023036] hover:bg-[#023036]/10"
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
                className="flex items-center gap-3 p-3 rounded-xl hover:bg-[#023036]/5 transition-colors"
              >
                <LayoutGrid className="h-4.5 w-4.5 text-[#056677]" />
                <div>
                  <span className="text-sm font-medium text-[#023036]">Collections</span>
                  <p className="text-[10px] text-[#3d5a5e] mt-0.5">Explore our complete curated catalog</p>
                </div>
              </Link>

              <Link
                href="/collections?sort=newest"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 p-3 rounded-xl hover:bg-[#023036]/5 transition-colors"
              >
                <Clock className="h-4 w-4 text-[#B87333]" />
                <span className="text-sm font-medium text-[#023036]">New Arrivals</span>
              </Link>

              <Link
                href="/collections?tag=featured"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 p-3 rounded-xl hover:bg-[#023036]/5 transition-colors"
              >
                <Tag className="h-4 w-4 text-[#208280]" />
                <span className="text-sm font-medium text-[#023036]">Featured</span>
              </Link>

              <Link
                href="/collections?tag=bestseller"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 p-3 rounded-xl hover:bg-[#023036]/5 transition-colors"
              >
                <Heart className="h-4 w-4 text-[#4B9488]" />
                <span className="text-sm font-medium text-[#023036]">Best Sellers</span>
              </Link>

              {/* Saree Matchmaker */}
              <Link
                href="/quiz"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 p-3 rounded-xl hover:bg-[#023036]/5 transition-colors"
              >
                <Compass className="h-4 w-4 text-[#8C6D37]" />
                <span className="text-sm font-medium text-[#023036]">Find Your Match</span>
              </Link>

              {/* Offers */}
              <Link
                href="/offers"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 p-3 rounded-xl hover:bg-[#023036]/5 transition-colors"
              >
                <Percent className="h-4 w-4 text-[#B87333]" />
                <span className="text-sm font-medium text-[#023036]">Special Offers</span>
              </Link>
            </div>

            {/* Drawer Footer */}
            <div className="p-4 border-t border-[#023036]/15 space-y-2 bg-[#FAF8F5]">
              <a
                href="https://wa.me/919150992863?text=Hello%20NiVi%2C%20I%20have%20an%20inquiry%20about%20your%20handcrafted%20sarees."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#023036] hover:bg-[#035354] text-white text-xs font-semibold shadow-xs transition-colors"
              >
                <Headphones className="h-4 w-4" />
                <span>WhatsApp: +91 91509 92863</span>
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
        className="md:hidden fixed bottom-0 left-0 right-0 z-50 backdrop-blur-md border-t border-[#D5CCBB] shadow-[0_-4px_20px_rgba(7,60,53,0.06)] pb-[max(env(safe-area-inset-bottom),0.5rem)] pt-1.5 transition-all"
        style={{
          background: "linear-gradient(180deg, rgba(255, 252, 245, 0.98) 0%, rgba(244, 238, 227, 0.98) 100%)",
        }}
      >
        <div className="grid grid-cols-4 items-center max-w-md mx-auto px-1">
          {/* 1. Home */}
          <Link
            href="/"
            className={`flex flex-col items-center justify-center py-1 transition-colors ${pathname === "/"
              ? "text-[#073C35] font-bold"
              : "text-[#6B5A4A] hover:text-[#073C35]"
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
              ? "text-[#073C35] font-bold"
              : "text-[#6B5A4A] hover:text-[#073C35]"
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
            className={`flex flex-col items-center justify-center py-1 transition-colors relative ${cartOpen ? "text-[#073C35] font-bold" : "text-[#6B5A4A] hover:text-[#073C35]"
              }`}
          >
            <div className="relative">
              <ShoppingBag className="h-5 w-5 stroke-[1.8px]" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-2.5 h-4 min-w-4 px-1 rounded-full bg-[#073C35] text-white font-mono text-[9px] flex items-center justify-center font-bold shadow-xs">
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
              ? "text-[#073C35] font-bold"
              : "text-[#6B5A4A] hover:text-[#073C35]"
              }`}
          >
            <div className="relative">
              <Heart
                className={`h-5 w-5 ${pathname === "/wishlist" ? "fill-[#DCAEB6] text-[#073C35] stroke-[2px]" : "stroke-[1.8px]"
                  }`}
              />
              {wishlistCount > 0 && (
                <span className="absolute -top-1.5 -right-2.5 h-4 min-w-4 px-1 rounded-full bg-[#DCAEB6] text-[#30251F] font-mono text-[9px] flex items-center justify-center font-bold shadow-xs">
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
