"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { DeferredSilk } from "./silk/DeferredSilk";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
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
  const [selectedMegaCategoryId, setSelectedMegaCategoryId] = useState<
    string | null
  >(null);
  const headerRef = useRef<HTMLElement>(null);

  const mainCategories = useMemo(
    () => (categories || []).filter((c) => !c.parentId),
    [categories],
  );

  const subCategoriesByParent = useMemo(() => {
    const map = new Map<string, Category[]>();
    for (const c of categories || []) {
      if (c.parentId) {
        const list = map.get(c.parentId) || [];
        list.push(c);
        map.set(c.parentId, list);
      }
    }
    return map;
  }, [categories]);

  useEffect(() => {
    if (!selectedMegaCategoryId) return;
    const handleOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setSelectedMegaCategoryId(null);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedMegaCategoryId(null);
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, [selectedMegaCategoryId]);

  const activeMegaCategory = selectedMegaCategoryId
    ? mainCategories.find((c) => c.id === selectedMegaCategoryId) || null
    : null;
  const activeMegaSubCategories = activeMegaCategory
    ? subCategoriesByParent.get(activeMegaCategory.id) || []
    : [];

  const utilityLinks = [
    { label: "About Us", href: "/about" },
    { label: "Contact Us", href: "/contact" },
  ];

  const navItems = [
    { label: "Home", href: "/" },
    ...["Saree", "Kurtas", "Gifts", "Kids Wear", "Accessories"].map(
      (label) => ({
        label,
        href: `/collections?category=${encodeURIComponent(label)}`,
      }),
    ),
  ];

  // Sub-category panel opens only for nav items whose category has sub-categories
  const megaIdFor = (label: string) => {
    const match = mainCategories.find(
      (c) => c.name.trim().toLowerCase() === label.toLowerCase(),
    );
    return match && subCategoriesByParent.has(match.id) ? match.id : null;
  };

  return (
    <>
      {/* ========================================================
          TOP HEADER
          - Warm ivory surface with subtle beige border
          - Desktop top row: About / Contact | Logo | Search, Wishlist, Cart
          - Desktop bottom row: Home and category links
          - Mobile: Menu | Logo | Wishlist | Cart
         ======================================================== */}
      <header
        ref={headerRef}
        data-store-header
        onMouseLeave={() => setSelectedMegaCategoryId(null)}
        data-theme="luxe"
        className="sticky top-0 z-40"
        style={{
          background:
            "linear-gradient(180deg, #FFFDF8 0%, #F8F1E2 55%, #F1E6CE 100%)",
        }}
      >
        {/* moving black silk, down to the curved lower edge */}
        <div className="lux-head-silk" aria-hidden="true">
          {/* taller than the header and turned a little, so whole folds cross it */}
          <div>
            <DeferredSilk color="#000000" intro={false} rotation={0.4} />
          </div>
        </div>
        <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          {/* MOBILE & TABLET (< 1024px): Single compact row */}
          <div className="flex lg:hidden items-center justify-between gap-3 h-16">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open Navigation Menu"
                className="h-10 w-10 flex items-center justify-center text-[#1C1712] hover:text-[#9E7D45] hover:bg-[#EFE9DC] rounded-xl -ml-1 transition-colors cursor-pointer select-none touch-manipulation"
              >
                <Menu className="h-6 w-6 stroke-[1.8px]" />
              </button>

              <Link href="/" className="flex items-center shrink-0 py-1">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  data-brand-logo
                  src="/praha-luxe-logo.png"
                  alt="Praha Luxe"
                  className="h-14 sm:h-16 w-auto object-contain select-none pointer-events-none"
                />
              </Link>
            </div>

            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              {!isCheckout && <SearchDropdown products={products} />}
            </div>
          </div>

          {/* DESKTOP (>= 1024px): one row, category links left, logo in the centre, search and icons right */}
          <div className="hidden lg:grid grid-cols-[1fr_auto_1fr] items-center gap-6 pt-1 pb-0">
            <div className="flex items-center gap-6 self-center">
              {utilityLinks.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`font-serif text-[14px] xl:text-[15.5px] font-medium tracking-wide whitespace-nowrap transition-colors ${
                    pathname === item.href
                      ? "text-[#9E7D45]"
                      : "text-[#1C1712] hover:text-[#9E7D45]"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <Link href="/" className="flex items-center shrink-0 group">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                data-brand-logo
                src="/praha-luxe-logo.png"
                alt="Praha Luxe"
                className="h-16 xl:h-[72px] w-auto object-contain select-none pointer-events-none transition-transform group-hover:scale-[1.02]"
              />
            </Link>

            <div className="flex items-center justify-end gap-3 self-center">
              {!isCheckout && <SearchDropdown products={products} />}

              <div className="flex items-center gap-1.5 xl:gap-2">
                <Link
                  href="/wishlist"
                  aria-label="Wishlist"
                  className={buttonVariants({
                    variant: "ghost",
                    size: "icon-sm",
                    className:
                      "relative text-[#1C1712] hover:text-[#9E7D45] hover:bg-[#EFE9DC] rounded-full h-9 w-9",
                  })}
                >
                  <Heart className="h-4.5 w-4.5" />
                  {wishlistCount > 0 && (
                    <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-[#C6A778] text-[#1C1712] font-mono text-[9px] flex items-center justify-center font-bold shadow-xs">
                      {wishlistCount}
                    </span>
                  )}
                </Link>

                <Button
                  variant="ghost"
                  size="icon-sm"
                  onClick={() => setCartOpen(true)}
                  aria-label="Shopping Cart"
                  className="relative text-[#1C1712] hover:text-[#9E7D45] hover:bg-[#EFE9DC] rounded-full h-9 w-9"
                >
                  <ShoppingBag className="h-4.5 w-4.5" />
                  {cartCount > 0 && (
                    <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-[#C6A778] text-[#1C1712] font-mono text-[9px] flex items-center justify-center font-bold shadow-xs">
                      {cartCount}
                    </span>
                  )}
                </Button>
              </div>
            </div>
          </div>

          {/* Row 2: category links centred under the logo */}
          <nav className="hidden lg:flex items-center justify-center gap-8 xl:gap-10 pb-1.5">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onMouseEnter={() =>
                  setSelectedMegaCategoryId(megaIdFor(item.label))
                }
                onClick={() => setSelectedMegaCategoryId(null)}
                className={`font-serif text-[14px] xl:text-[15.5px] font-medium tracking-wide py-1 whitespace-nowrap transition-colors ${
                  item.href === "/" && pathname === "/"
                    ? "text-[#9E7D45]"
                    : "text-[#1C1712] hover:text-[#9E7D45]"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Bottom Gold Hairline Divider */}
        <div
          className="h-px w-full bg-gradient-to-r from-[#D8CEBE]/40 via-[#B5945B]/65 to-[#D8CEBE]/40"
          aria-hidden="true"
        />

        {/* Full-Width Category Mega-Menu (Warm Ivory editorial layout) */}
        {activeMegaCategory && (
          <div className="hidden lg:block absolute left-0 right-0 top-full bg-[#FAF6EE] border-b border-[#D8CEBE] shadow-[0_24px_60px_rgba(28,23,18,0.12)] z-50 animate-in fade-in-0 slide-in-from-top-1 duration-150">
            {/* Mega-Menu Body: Left Sub-Category List + Right Visual Columns with Vertical Dividers */}
            <div className="max-w-[1360px] mx-auto px-8 xl:px-12 py-4">
              <div className="grid grid-cols-[180px_1fr] gap-6 items-start">
                {/* Left Sidebar Links */}
                <div className="space-y-5 pr-4">
                  <div>
                    <h4 className="font-cinzel text-xs font-bold uppercase tracking-[0.18em] text-[#9E7D45] mb-3">
                      {activeMegaCategory.name}
                    </h4>
                    <ul className="space-y-2">
                      <li>
                        <Link
                          href={`/collections?category=${encodeURIComponent(activeMegaCategory.name)}`}
                          onClick={() => setSelectedMegaCategoryId(null)}
                          className="text-sm text-[#1C1712] hover:text-[#9E7D45] transition-colors inline-flex items-center gap-1.5 font-medium"
                        >
                          <span>All {activeMegaCategory.name}</span>
                          <ArrowRight className="h-3.5 w-3.5 text-[#B5945B]" />
                        </Link>
                      </li>
                      {activeMegaSubCategories.map((sub) => (
                        <li key={sub.id}>
                          <Link
                            href={`/collections?category=${encodeURIComponent(sub.name)}`}
                            onClick={() => setSelectedMegaCategoryId(null)}
                            className="text-sm text-[#1C1712]/80 hover:text-[#9E7D45] transition-colors block"
                          >
                            {sub.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Right Editorial Visual Columns separated by vertical dividers (Sub-categories only) */}
                {activeMegaSubCategories.length > 0 ? (
                  <div className="flex divide-x divide-[#D8CEBE]">
                    {activeMegaSubCategories.slice(0, 3).map((sub) => (
                      <Link
                        key={sub.id}
                        href={`/collections?category=${encodeURIComponent(sub.name)}`}
                        onClick={() => setSelectedMegaCategoryId(null)}
                        className="group px-4 flex flex-col items-center text-center"
                      >
                        <div className="relative w-[130px] aspect-[4/4.3] overflow-hidden bg-[#FFFDF8] border border-[#D8CEBE] group-hover:border-[#B5945B] transition-colors rounded-lg">
                          {sub.imageUrl ? (
                            /* eslint-disable-next-line @next/next/no-img-element */
                            <img
                              src={sub.imageUrl}
                              alt={sub.name}
                              className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-[#B5945B]/50">
                              <Layers className="h-8 w-8" />
                            </div>
                          )}
                        </div>
                        <span className="mt-2 font-bodoni text-sm tracking-wide text-[#1C1712] group-hover:text-[#9E7D45] transition-colors">
                          {sub.name}
                        </span>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <div className="py-10 text-sm text-[#9E7D45]">
                    No sub-categories added under {activeMegaCategory.name} yet.
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </header>

      {/* ========================================================
          MOBILE NAVIGATION DRAWER (Slide-over)
          Updated with teal/copper theme
         ======================================================== */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex animate-in fade-in-0 duration-200">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />

          {/* Slide-over Drawer Panel */}
          <div className="relative w-4/5 max-w-xs bg-[#FAF6EE] text-[#1C1712] h-full shadow-2xl flex flex-col z-10 border-r border-[#D8CEBE]">
            {/* Drawer Header */}
            <div className="p-4 border-b border-[#D8CEBE] flex items-center justify-between bg-[#EFE9DC]/60">
              <div className="flex items-center gap-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/praha-luxe-logo.png"
                  alt="Praha Luxe"
                  className="h-9 w-auto object-contain select-none pointer-events-none"
                />
                <span className="font-serif text-lg font-bold text-[#1C1712]">
                  PRAHA LUXE
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="p-1 rounded-md text-[#1C1712] hover:bg-[#EFE9DC]"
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
                className="flex items-center gap-3 p-3 rounded-xl hover:bg-[#E2B85C]/5 transition-colors"
              >
                <LayoutGrid className="h-4.5 w-4.5 text-[#E2B85C]" />
                <div>
                  <span className="text-sm font-medium text-[#E2B85C]">
                    Collections
                  </span>
                  <p className="text-[10px] text-[#3d5a5e] mt-0.5">
                    Explore our complete curated catalog
                  </p>
                </div>
              </Link>

              <Link
                href="/collections?sort=newest"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 p-3 rounded-xl hover:bg-[#E2B85C]/5 transition-colors"
              >
                <Clock className="h-4 w-4 text-[#B87333]" />
                <span className="text-sm font-medium text-[#E2B85C]">
                  New Arrivals
                </span>
              </Link>

              <Link
                href="/collections?tag=featured"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 p-3 rounded-xl hover:bg-[#E2B85C]/5 transition-colors"
              >
                <Tag className="h-4 w-4 text-[#208280]" />
                <span className="text-sm font-medium text-[#E2B85C]">
                  Featured
                </span>
              </Link>

              <Link
                href="/collections?tag=bestseller"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 p-3 rounded-xl hover:bg-[#E2B85C]/5 transition-colors"
              >
                <Heart className="h-4 w-4 text-[#E2B85C]" />
                <span className="text-sm font-medium text-[#E2B85C]">
                  Best Sellers
                </span>
              </Link>

              {/* Offers */}
              <Link
                href="/offers"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 p-3 rounded-xl hover:bg-[#E2B85C]/5 transition-colors"
              >
                <Percent className="h-4 w-4 text-[#B87333]" />
                <span className="text-sm font-medium text-[#E2B85C]">
                  Special Offers
                </span>
              </Link>
            </div>

            {/* Drawer Footer */}
            <div className="p-4 border-t border-[#E2B85C]/15 space-y-2 bg-[#161310]">
              <a
                href="https://wa.me/971545281812?text=Hello%20Praha%20Luxe%2C%20I%20have%20an%20inquiry%20about%20your%20handcrafted%20sarees."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#E2B85C] hover:bg-[#035354] text-white text-xs font-semibold shadow-xs transition-colors"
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
        className="md:hidden fixed bottom-0 left-0 right-0 z-50 backdrop-blur-md border-t border-[#2a2a2a] shadow-[0_-4px_20px_rgba(201, 168, 124,0.06)] pb-[max(env(safe-area-inset-bottom),0.5rem)] pt-1.5 transition-all"
        style={{
          background:
            "linear-gradient(180deg, rgba(8, 8, 8, 0.98) 0%, rgba(0, 0, 0, 0.98) 100%)",
        }}
      >
        <div className="grid grid-cols-4 items-center max-w-md mx-auto px-1">
          {/* 1. Home */}
          <Link
            href="/"
            className={`flex flex-col items-center justify-center py-1 transition-colors ${
              pathname === "/"
                ? "text-[#E2B85C] font-bold"
                : "text-[#E2B85C] hover:text-[#E2B85C]"
            }`}
          >
            <div className="relative">
              <Home
                className={`h-5 w-5 ${pathname === "/" ? "stroke-[2.4px]" : "stroke-[1.8px]"}`}
              />
            </div>
            <span className="text-[10px] tracking-tight mt-1">Home</span>
          </Link>

          {/* 2. Collections */}
          <Link
            href="/collections"
            className={`flex flex-col items-center justify-center py-1 transition-colors ${
              pathname.startsWith("/collections")
                ? "text-[#E2B85C] font-bold"
                : "text-[#E2B85C] hover:text-[#E2B85C]"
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
            className={`flex flex-col items-center justify-center py-1 transition-colors relative ${
              cartOpen
                ? "text-[#E2B85C] font-bold"
                : "text-[#E2B85C] hover:text-[#E2B85C]"
            }`}
          >
            <div className="relative">
              <ShoppingBag className="h-5 w-5 stroke-[1.8px]" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-2.5 h-4 min-w-4 px-1 rounded-full bg-[#D9B25A] text-[#050505] font-mono text-[9px] flex items-center justify-center font-bold shadow-xs">
                  {cartCount}
                </span>
              )}
            </div>
            <span className="text-[10px] tracking-tight mt-1">Bag</span>
          </button>

          {/* 4. Wishlist */}
          <Link
            href="/wishlist"
            className={`flex flex-col items-center justify-center py-1 transition-colors ${
              pathname === "/wishlist"
                ? "text-[#E2B85C] font-bold"
                : "text-[#E2B85C] hover:text-[#E2B85C]"
            }`}
          >
            <div className="relative">
              <Heart
                className={`h-5 w-5 ${
                  pathname === "/wishlist"
                    ? "fill-[#D9B25A] text-[#E2B85C] stroke-[2px]"
                    : "stroke-[1.8px]"
                }`}
              />
              {wishlistCount > 0 && (
                <span className="absolute -top-1.5 -right-2.5 h-4 min-w-4 px-1 rounded-full bg-[#D9B25A] text-[#E8C77B] font-mono text-[9px] flex items-center justify-center font-bold shadow-xs">
                  {wishlistCount}
                </span>
              )}
            </div>
            <span className="text-[10px] tracking-tight mt-1">Wishlist</span>
          </Link>
        </div>
      </nav>

      {/* Cart Slideover Sheet */}
      <CartSheet
        products={products}
        open={cartOpen}
        onOpenChange={setCartOpen}
      />
    </>
  );
}
