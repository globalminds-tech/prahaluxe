
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ExternalLink,
  Layers,
  LogOut,
  Menu,
  Package,
  PlusCircle,
  Star,
  Store,
  Tag,
  Truck,
  User,
  X,
} from "lucide-react";
import { logoutAdminAction } from "@/app/actions/admin-auth";
import { Button, buttonVariants } from "@/components/ui/button";
import "@/components/store/gold-text.css";

interface AdminHeaderProps {
  adminEmail: string;
  hideZohoBooks?: boolean;
}

export function AdminHeader({
  adminEmail,
  hideZohoBooks = false,
}: AdminHeaderProps) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [storefrontHref, setStorefrontHref] = useState("/");

  useEffect(() => {
    const host = window.location.host;

    if (host.startsWith("admin.")) {
      const rootHost = host.replace(/^admin\./, "");
      setStorefrontHref(`${window.location.protocol}//${rootHost}/`);
    } else {
      setStorefrontHref("/");
    }
  }, []);

  const handleStorefrontClick = (
    e: React.MouseEvent<HTMLAnchorElement>
  ) => {
    const host = window.location.host;

    if (host.startsWith("admin.")) {
      e.preventDefault();
      const rootHost = host.replace(/^admin\./, "");
      const targetUrl = `${window.location.protocol}//${rootHost}/`;

      if (e.metaKey || e.ctrlKey) {
        window.open(targetUrl, "_blank");
      } else {
        window.location.href = targetUrl;
      }
    }
  };

  const desktopNavItems = [
    { label: "Products", href: "/admin", exact: true, icon: Package },
    { label: "Categories", href: "/admin/categories", exact: false, icon: Layers },
    { label: "Offers & Banners", href: "/admin/offers", exact: false, icon: Tag },
    { label: "Reviews", href: "/admin/reviews", exact: false, icon: Star },
    { label: "Shipping", href: "/admin/shipping", exact: false, icon: Truck },
  ];

  const drawerNavItems = [
    ...desktopNavItems,
    {
      label: "Add Product",
      href: "/admin/products/new",
      exact: true,
      icon: PlusCircle,
    },
  ];

  const isNavActive = (href: string, exact: boolean) => {
    if (exact) return pathname === href;
    return pathname.startsWith(href);
  };

  return (
    <>
      <header
        className="sticky top-0 z-40 overflow-hidden border-b border-[#C9A87C]/35 shadow-[0_4px_24px_rgba(0,0,0,0.55)] backdrop-blur-md"
        style={{
          background:
            "radial-gradient(ellipse at 5% 0%, rgba(184,130,54,0.16), transparent 32%), radial-gradient(ellipse at 95% 0%, rgba(184,130,54,0.16), transparent 32%), linear-gradient(180deg, #1A1007 0%, #120B05 100%)",
        }}
      >
        {/* LEFT GOLD FLORAL ORNAMENT */}
        <svg
          viewBox="0 0 180 120"
          aria-hidden="true"
          className="pointer-events-none select-none absolute top-0 left-0 h-24 sm:h-28 w-auto text-[#C9963B]/20"
          style={{
            maskImage:
              "radial-gradient(ellipse at 0% 0%, black 22%, transparent 76%)",
          }}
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

        {/* RIGHT GOLD FLORAL ORNAMENT */}
        <svg
          viewBox="0 0 180 120"
          aria-hidden="true"
          className="pointer-events-none select-none absolute top-0 right-0 h-24 sm:h-28 w-auto text-[#C9963B]/20 -scale-x-100"
          style={{
            maskImage:
              "radial-gradient(ellipse at 0% 0%, black 22%, transparent 76%)",
          }}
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

        <div className="relative z-10 w-full max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 h-20 sm:h-22 lg:h-24 flex items-center justify-between gap-3 lg:gap-5">

          {/* MOBILE / TABLET LOGO */}
          <div className="flex xl:hidden items-center gap-2.5">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open Navigation Menu"
              className="h-10 w-10 flex items-center justify-center text-[#E8C77B] hover:bg-[#C9A87C]/10 rounded-xl -ml-1 transition-colors cursor-pointer"
            >
              <Menu className="h-6 w-6 stroke-[2.2px]" />
            </button>

            <Link href="/admin" className="flex items-center shrink-0 py-1">
              <img
                src="/praha-luxe-logo.png"
                alt="Praha Luxe"
                className="h-14 sm:h-16 w-auto object-contain select-none pointer-events-none"
              />
            </Link>
          </div>

          {/* DESKTOP LOGO + DIVIDER + ADMIN NAVIGATION */}
          <div className="hidden xl:flex items-center gap-4 2xl:gap-6 min-w-0">
            <Link href="/admin" className="flex items-center shrink-0 py-1 group">
              <img
                src="/praha-luxe-logo.png"
                alt="Praha Luxe"
                className="h-16 xl:h-[72px] 2xl:h-[78px] w-auto object-contain select-none pointer-events-none transition-transform group-hover:scale-[1.02]"
              />
            </Link>

            <span
              className="h-10 w-px bg-[#C9A87C]/45 shrink-0"
              aria-hidden="true"
            />

            <nav className="flex items-center gap-1 2xl:gap-1.5 shrink-0">
              {desktopNavItems.map((item) => {
                const active = isNavActive(item.href, item.exact);
                const Icon = item.icon;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-2 rounded-lg text-xs 2xl:text-[13px] font-medium tracking-wide transition-all duration-200 relative shrink-0 whitespace-nowrap ${
                      active
                        ? "text-[#E8C77B] bg-[#C9A87C]/10 font-semibold"
                        : "text-[#F2E8D5] hover:text-[#E8C77B] hover:bg-[#C9A87C]/10"
                    }`}
                  >
                    <Icon
                      className={`h-3.5 w-3.5 2xl:h-4 2xl:w-4 ${
                        active ? "text-[#E8C77B]" : "text-[#C9A87C]"
                      }`}
                    />
                    <span>{item.label}</span>

                    {active && (
                      <span className="absolute bottom-0 left-2 right-2 h-[2px] bg-[#E8C77B] rounded-full" />
                    )}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* RIGHT ACTIONS */}
          <div className="flex items-center gap-1.5 xl:gap-2.5 shrink-0">

            {/* STOREFRONT */}
            <Link
              href={storefrontHref}
              onClick={handleStorefrontClick}
              title="Navigate to Customer Storefront"
              className={buttonVariants({
                variant: "outline",
                size: "sm",
                className:
                  "gap-1.5 text-xs !text-[#E8C77B] !bg-[#22180F]/80 !border-[#C9A87C]/50 hover:!bg-[#C9A87C]/15 hover:!border-[#E8C77B] rounded-lg font-medium px-2.5 sm:px-3 cursor-pointer",
              })}
            >
              <Store className="h-3.5 w-3.5" />
              <span className="hidden xl:inline">Storefront</span>
              <ExternalLink className="h-3 w-3 opacity-60 hidden xl:inline" />
            </Link>

            {/* ZOHO BOOKS */}
            {!hideZohoBooks && (
              <a
                href="https://books.zoho.in"
                target="_blank"
                rel="noopener noreferrer"
                title="Open Zoho Books in new tab"
                className={buttonVariants({
                  variant: "ghost",
                  size: "sm",
                  className:
                    "hidden 2xl:inline-flex gap-1.5 text-xs text-[#F2E8D5] hover:text-[#E8C77B] hover:bg-[#C9A87C]/10 rounded-lg",
                })}
              >
                <span>Zoho Books</span>
                <ExternalLink className="h-3.5 w-3.5 opacity-60" />
              </a>
            )}

            {/* ADMIN */}
            <div
              title={adminEmail}
              className="hidden xl:flex items-center gap-1.5 text-xs text-[#F2E8D5] font-mono bg-[#22180F]/80 border border-[#C9A87C]/40 px-2.5 py-1.5 rounded-full cursor-default"
            >
              <User className="h-3.5 w-3.5 text-[#E8C77B]" />
              <span className="hidden 2xl:inline truncate max-w-[140px] font-medium">
                {adminEmail}
              </span>
            </div>

            {/* SIGN OUT */}
            <form action={logoutAdminAction}>
              <Button
                type="submit"
                variant="ghost"
                size="sm"
                title="Sign Out"
                className="text-xs text-[#F2E8D5] hover:text-[#E8C77B] hover:bg-[#C9A87C]/10 gap-1.5 rounded-lg px-2 sm:px-2.5"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span className="hidden xl:inline">Sign Out</span>
              </Button>
            </form>
          </div>
        </div>
      </header>

      {/* MOBILE NAVIGATION DRAWER */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 xl:hidden flex animate-in fade-in-0 duration-200">

          {/* BACKDROP */}
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />

          {/* DRAWER */}
          <div
            className="relative w-4/5 max-w-sm h-full flex flex-col justify-between shadow-2xl z-10 animate-in slide-in-from-left duration-200 border-r border-[#C9A87C]/35"
            style={{
              background:
                "radial-gradient(ellipse at 5% 0%, rgba(184,130,54,0.12), transparent 40%), linear-gradient(180deg, #1A1007 0%, #120B05 100%)",
            }}
          >
            <div>
              {/* DRAWER HEADER */}
              <div className="p-4 flex items-center justify-between border-b border-[#C9A87C]/25">
                <div className="flex items-center gap-2.5">
                  <img
                    src="/praha-luxe-logo.png"
                    alt="Praha Luxe"
                    className="h-11 w-auto object-contain select-none pointer-events-none"
                  />
                </div>

                <Button
                  variant="ghost"
                  size="icon-sm"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-[#E8C77B] hover:bg-[#C9A87C]/10 rounded-lg"
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>

              {/* DRAWER NAVIGATION */}
              <div className="p-4 space-y-1.5">
                {drawerNavItems.map((item) => {
                  const active = isNavActive(item.href, item.exact);
                  const Icon = item.icon;

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center gap-3 px-3 py-3 rounded-xl border transition-all ${
                        active
                          ? "bg-[#C9A87C]/15 text-[#E8C77B] border-[#C9A87C]/50 font-semibold"
                          : "border-transparent text-[#F2E8D5] hover:bg-[#C9A87C]/10 hover:text-[#E8C77B]"
                      }`}
                    >
                      <Icon
                        className={`h-4 w-4 ${
                          active ? "text-[#E8C77B]" : "text-[#C9A87C]"
                        }`}
                      />
                      <span className="text-sm">{item.label}</span>
                    </Link>
                  );
                })}

                {/* EXTERNAL LINKS */}
                <div className="pt-3 border-t border-[#C9A87C]/25 mt-3 space-y-1.5">
                  <Link
                    href={storefrontHref}
                    onClick={(e) => {
                      setMobileMenuOpen(false);
                      handleStorefrontClick(e);
                    }}
                    className="flex items-center justify-between px-3 py-3 rounded-xl text-sm font-medium text-[#E8C77B] hover:bg-[#C9A87C]/10"
                  >
                    <div className="flex items-center gap-3">
                      <Store className="h-4 w-4" />
                      <span>View Customer Store</span>
                    </div>
                    <ExternalLink className="h-3.5 w-3.5 opacity-60" />
                  </Link>

                  {!hideZohoBooks && (
                    <a
                      href="https://books.zoho.in"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between px-3 py-3 rounded-xl text-sm font-medium text-[#F2E8D5] hover:bg-[#C9A87C]/10"
                    >
                      <span>Open Zoho Books</span>
                      <ExternalLink className="h-3.5 w-3.5 opacity-60" />
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* DRAWER FOOTER */}
            <div className="p-4 border-t border-[#C9A87C]/25 space-y-3 bg-[#120B05]/80">
              <div className="flex items-center gap-2 text-xs text-[#F2E8D5] font-mono bg-[#22180F] border border-[#C9A87C]/35 px-3 py-2.5 rounded-xl">
                <User className="h-4 w-4 text-[#E8C77B] shrink-0" />
                <span className="truncate">{adminEmail}</span>
              </div>

              <form action={logoutAdminAction}>
                <Button
                  type="submit"
                  variant="outline"
                  className="w-full justify-center text-xs text-[#E8C77B] border-[#C9A87C]/45 bg-[#22180F] hover:bg-[#C9A87C]/10 hover:border-[#E8C77B] gap-2 py-2"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Sign Out of Console</span>
                </Button>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
