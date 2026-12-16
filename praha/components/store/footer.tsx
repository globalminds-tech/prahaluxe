"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { StorePoliciesDialog, type PolicyTabKey } from "./store-policies-dialog";

export function Footer() {
  const [policyTab, setPolicyTab] = useState<PolicyTabKey | null>(null);
  const [currentYear, setCurrentYear] = useState<number>(2026);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="relative w-full overflow-hidden bg-[#100A06] text-[#F2E8D5] border-t border-[#332B23]/60 mt-auto">
      {/* Subtle Silk & Zari Pallu Background */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/about-craft.jpg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-bottom-right opacity-40 brightness-75"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0"
        style={{
          background:
            "linear-gradient(120deg, rgba(16, 10, 6, 0.97) 0%, rgba(18, 11, 6, 0.90) 48%, rgba(22, 13, 7, 0.58) 100%)",
        }}
      />

      <div className="relative z-10 max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.45fr_0.85fr_0.85fr_1.45fr] gap-10 lg:gap-12 items-start">
          {/* 1. Brand Identity */}
          <div className="flex flex-col items-start">
            <Link href="/" className="inline-block mb-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/praha-luxe-logo.png"
                alt="Praha Luxe"
                className="h-14 sm:h-16 w-auto object-contain select-none pointer-events-none"
              />
            </Link>
            <p className="text-sm text-[#F2E8D5]/90 leading-relaxed">
              Fashion boutique in Dubai.
            </p>
            <p className="text-sm text-[#F2E8D5]/85 mt-1.5 tracking-wide">
              Sarees | Kurtas | Kids | Accessories
            </p>
          </div>

          {/* 2. Company */}
          <div className="flex flex-col space-y-3">
            <h3 className="text-sm font-medium text-[#E8C77B] tracking-wide mb-1">
              Company
            </h3>
            <Link
              href="/about"
              className="text-sm text-[#F2E8D5]/90 hover:text-[#E8C77B] transition-colors w-fit"
            >
              About Us
            </Link>
            <Link
              href="/collections"
              className="text-sm text-[#F2E8D5]/90 hover:text-[#E8C77B] transition-colors w-fit"
            >
              Blog
            </Link>
            <button
              type="button"
              onClick={() => setPolicyTab("shipping")}
              className="text-left text-sm text-[#F2E8D5]/90 hover:text-[#E8C77B] transition-colors w-fit cursor-pointer"
            >
              Customer Service
            </button>
            <button
              type="button"
              onClick={() => setPolicyTab("disclaimers")}
              className="text-left text-sm text-[#F2E8D5]/90 hover:text-[#E8C77B] transition-colors w-fit cursor-pointer"
            >
              Terms &amp; Conditions
            </button>
            <a
              href="mailto:namaste@prahaluxe.com"
              className="text-sm text-[#F2E8D5]/90 hover:text-[#E8C77B] transition-colors w-fit"
            >
              Contact
            </a>
          </div>

          {/* 3. Categories */}
          <div className="flex flex-col space-y-3">
            <h3 className="text-sm font-medium text-[#E8C77B] tracking-wide mb-1">
              Categories
            </h3>
            <Link
              href="/collections"
              className="text-sm text-[#F2E8D5]/90 hover:text-[#E8C77B] transition-colors w-fit"
            >
              Women
            </Link>
            <Link
              href="/collections"
              className="text-sm text-[#F2E8D5]/90 hover:text-[#E8C77B] transition-colors w-fit"
            >
              Kids
            </Link>
            <Link
              href="/collections"
              className="text-sm text-[#F2E8D5]/90 hover:text-[#E8C77B] transition-colors w-fit"
            >
              Accessories
            </Link>
            <Link
              href="/collections"
              className="text-sm text-[#F2E8D5]/90 hover:text-[#E8C77B] transition-colors w-fit"
            >
              Return Gifts
            </Link>
          </div>

          {/* 4. Find Us */}
          <div className="flex flex-col space-y-3">
            <h3 className="text-sm font-medium text-[#E8C77B] tracking-wide mb-1">
              Find Us
            </h3>
            <p className="text-sm text-[#F2E8D5]/90 leading-relaxed">
              Praha Luxe General Trading LLC, Shop No 3, Al Zarouni Building 01, Al Warqa 1, Dubai, U.A.E
            </p>
            <a
              href="mailto:namaste@prahaluxe.com"
              className="text-sm text-[#F2E8D5]/90 hover:text-[#E8C77B] transition-colors w-fit"
            >
              namaste@prahaluxe.com
            </a>
            <a
              href="tel:+971545281812"
              className="text-sm text-[#F2E8D5]/90 hover:text-[#E8C77B] transition-colors w-fit"
            >
              +971 54 528 1812
            </a>
          </div>
        </div>

        {/* Subtle Bottom Copyright */}
        <div className="mt-10 pt-6 border-t border-[#C9A87C]/25 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#F2E8D5]/80">
          <span>&copy; {currentYear} Praha Luxe General Trading LLC. All rights reserved.</span>
          <button
            type="button"
            onClick={() => setPolicyTab("disclaimers")}
            className="hover:text-[#E8C77B] transition-colors cursor-pointer"
          >
            Policies &amp; Terms
          </button>
        </div>
      </div>

      {/* Store Policies Modal */}
      <StorePoliciesDialog
        open={policyTab !== null}
        defaultTab={policyTab ?? "shipping"}
        onClose={() => setPolicyTab(null)}
      />
    </footer>
  );
}
