"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  StorePoliciesDialog,
  type PolicyTabKey,
} from "./store-policies-dialog";

export function Footer({ variant = "dark" }: { variant?: "dark" | "maroon" }) {
  const [policyTab, setPolicyTab] = useState<PolicyTabKey | null>(null);
  const [currentYear, setCurrentYear] = useState<number>(2026);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  if (variant !== "maroon") {
    return (
      <footer className="relative w-full overflow-hidden bg-[linear-gradient(rgba(0,0,0,0.45),rgba(0,0,0,0.45)),url('/footer-bg.webp')] bg-cover bg-center text-[#F5E9CC] mt-auto border-t border-[#F7D174]/55">
        <div className="relative z-10 max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14 pt-12 sm:pt-14 pb-10 sm:pb-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.45fr_0.85fr_0.85fr_1.35fr] gap-10 lg:gap-12 items-start">
            <div className="flex flex-col items-start">
              <Link href="/" className="inline-block mb-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/praha-luxe-logo.png"
                  alt="Praha Luxe"
                  className="h-14 sm:h-16 w-auto object-contain select-none pointer-events-none"
                />
              </Link>
              <p className="text-sm text-[#F5E9CC]/90 leading-relaxed">
                Fashion boutique in Dubai.
              </p>
              <p className="text-sm text-[#F7D174] mt-1.5 tracking-wide">
                Sarees | Kurtas | Kids | Accessories
              </p>
              <div className="flex items-center gap-3 mt-4">
                <a
                  href="https://www.instagram.com/prahaluxe.official"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Praha Luxe on Instagram"
                  title="Instagram (@prahaluxe.official)"
                  className="h-9 w-9 rounded-full border border-[#D8CEBE] bg-[#FFFDF8] flex items-center justify-center text-[#9E7D45] hover:bg-[#C6A778] hover:text-[#1C1712] hover:border-[#C6A778] transition-colors"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                </a>
                <a
                  href="https://www.facebook.com/share/1Fi5R5ApjZ/?mibextid=wwXIfr"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Praha Luxe on Facebook"
                  title="Facebook (Praha Luxe)"
                  className="h-9 w-9 rounded-full border border-[#D8CEBE] bg-[#FFFDF8] flex items-center justify-center text-[#9E7D45] hover:bg-[#C6A778] hover:text-[#1C1712] hover:border-[#C6A778] transition-colors"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                </a>
              </div>
            </div>

            <div className="flex flex-col space-y-3">
              <h3 className="font-cinzel text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-[#F7D174] mb-1">
                Company
              </h3>
              <Link
                href="/about"
                className="text-sm text-[#F5E9CC]/90 hover:text-[#F7D174] transition-colors w-fit"
              >
                About Us
              </Link>
              <Link
                href="/collections"
                className="text-sm text-[#F5E9CC]/90 hover:text-[#F7D174] transition-colors w-fit"
              >
                Blog
              </Link>
              <button
                type="button"
                onClick={() => setPolicyTab("shipping")}
                className="text-left text-sm text-[#F5E9CC]/90 hover:text-[#F7D174] transition-colors w-fit cursor-pointer"
              >
                Customer Service
              </button>
              <button
                type="button"
                onClick={() => setPolicyTab("disclaimers")}
                className="text-left text-sm text-[#F5E9CC]/90 hover:text-[#F7D174] transition-colors w-fit cursor-pointer"
              >
                Terms &amp; Conditions
              </button>
              <Link
                href="/contact"
                className="text-sm text-[#F5E9CC]/90 hover:text-[#F7D174] transition-colors w-fit"
              >
                Contact
              </Link>
            </div>

            <div className="flex flex-col space-y-3">
              <h3 className="font-cinzel text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-[#F7D174] mb-1">
                Categories
              </h3>
              <Link
                href="/collections"
                className="text-sm text-[#F5E9CC]/90 hover:text-[#F7D174] transition-colors w-fit"
              >
                Women
              </Link>
              <Link
                href="/collections"
                className="text-sm text-[#F5E9CC]/90 hover:text-[#F7D174] transition-colors w-fit"
              >
                Kids
              </Link>
              <Link
                href="/collections"
                className="text-sm text-[#F5E9CC]/90 hover:text-[#F7D174] transition-colors w-fit"
              >
                Accessories
              </Link>
              <Link
                href="/collections"
                className="text-sm text-[#F5E9CC]/90 hover:text-[#F7D174] transition-colors w-fit"
              >
                Return Gifts
              </Link>
            </div>

            <div className="flex flex-col space-y-3 lg:pr-24">
              <h3 className="font-cinzel text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-[#F7D174] mb-1">
                Find Us
              </h3>
              <p className="text-sm text-[#F5E9CC]/90 leading-relaxed">
                Praha Luxe General Trading LLC, Shop No 3, Al Zarouni Building
                01, Al Warqa 1, Dubai, U.A.E
              </p>
              <a
                href="mailto:namaste@prahaluxe.com"
                className="text-sm text-[#F5E9CC]/90 hover:text-[#F7D174] transition-colors w-fit"
              >
                namaste@prahaluxe.com
              </a>
              <a
                href="tel:+971545281812"
                className="text-sm text-[#F5E9CC]/90 hover:text-[#F7D174] transition-colors w-fit"
              >
                +971 54 528 1812
              </a>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-[#F7D174]/25 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#F7D174]">
            <span>
              &copy; {currentYear} Praha Luxe General Trading LLC. All rights
              reserved.
            </span>
            <button
              type="button"
              onClick={() => setPolicyTab("disclaimers")}
              className="hover:text-[#FFF3D0] transition-colors cursor-pointer"
            >
              Policies &amp; Terms
            </button>
          </div>
        </div>

        <StorePoliciesDialog
          open={policyTab !== null}
          defaultTab={policyTab ?? "shipping"}
          onClose={() => setPolicyTab(null)}
        />
      </footer>
    );
  }

  const shop = ["Saree", "Kurtas", "Kids Wear", "Accessories", "Gifts"];
  const linkCls =
    "w-fit text-left text-[13px] text-[#F5E9CC]/90 transition-colors hover:text-[#F7D174] cursor-pointer";
  const headCls = "mb-2.5 font-serif text-sm font-semibold text-[#F7D174]";
  return (
    <footer className="relative mt-auto w-full overflow-hidden bg-[linear-gradient(180deg,#4a0b1c_0%,#3a0815_100%)] text-[#F5E9CC] border-t border-[#C6A24E]/60">
      <div className="mx-auto grid max-w-[1200px] grid-cols-2 gap-x-6 gap-y-8 px-6 py-8 sm:px-10 lg:grid-cols-[1.3fr_1fr_1fr_1fr_1fr] lg:gap-0 lg:py-9">
        <div className="col-span-2 flex items-center lg:col-span-1 lg:justify-center lg:pr-6">
          <Link href="/" className="inline-block">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/praha-luxe-logo.png"
              alt="Praha Luxe"
              className="h-16 w-auto object-contain sm:h-20"
            />
          </Link>
        </div>

        <div className="flex flex-col gap-2 lg:border-l lg:border-[#C6A24E]/40 lg:pl-8">
          <h3 className={headCls}>Shop</h3>
          {shop.map((name) => (
            <Link
              key={name}
              href={`/collections?category=${encodeURIComponent(name)}`}
              className={linkCls}
            >
              {name === "Saree" ? "Sarees" : name}
            </Link>
          ))}
        </div>

        <div className="flex flex-col gap-2 lg:border-l lg:border-[#C6A24E]/40 lg:pl-8">
          <h3 className={headCls}>Quick Links</h3>
          <Link href="/" className={linkCls}>
            Home
          </Link>
          <Link href="/about" className={linkCls}>
            About Us
          </Link>
          <Link href="/contact" className={linkCls}>
            Contact Us
          </Link>
        </div>

        <div className="flex flex-col gap-2 lg:border-l lg:border-[#C6A24E]/40 lg:pl-8">
          <h3 className={headCls}>Customer Care</h3>
          <button
            type="button"
            onClick={() => setPolicyTab("returns")}
            className={linkCls}
          >
            Returns &amp; Refunds
          </button>
          <button
            type="button"
            onClick={() => setPolicyTab("shipping")}
            className={linkCls}
          >
            Shipping Info
          </button>
          <button
            type="button"
            onClick={() => setPolicyTab("cancellation")}
            className={linkCls}
          >
            Cancellation
          </button>
        </div>

        <div className="flex flex-col gap-2 lg:border-l lg:border-[#C6A24E]/40 lg:pl-8">
          <h3 className={headCls}>Stay Connected</h3>
          <div className="flex items-center gap-2.5">
            <a
              href="https://www.instagram.com/prahaluxe.official"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Praha Luxe on Instagram"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F7D174]/80 text-[#F7D174] transition-colors hover:bg-[#F7D174] hover:text-[#3a0815]"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>
            <a
              href="https://www.facebook.com/share/1Fi5R5ApjZ/?mibextid=wwXIfr"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Praha Luxe on Facebook"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F7D174]/80 text-[#F7D174] transition-colors hover:bg-[#F7D174] hover:text-[#3a0815]"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
          </div>
          <a href="mailto:namaste@prahaluxe.com" className={`${linkCls} mt-1`}>
            namaste@prahaluxe.com
          </a>
          <a href="tel:+971545281812" className={linkCls}>
            +971 54 528 1812
          </a>
        </div>
      </div>

      <div className="border-t border-[#C6A24E]/50">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-1.5 px-6 py-3 text-[11px] text-[#F5E9CC]/90 sm:flex-row sm:px-10">
          <span>
            &copy; {currentYear} Praha Luxe General Trading LLC. All rights
            reserved.
          </span>
          <span className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setPolicyTab("disclaimers")}
              className="cursor-pointer hover:text-[#F7D174]"
            >
              Terms &amp; Conditions
            </button>
            <span aria-hidden="true">|</span>
            <button
              type="button"
              onClick={() => setPolicyTab("disclaimers")}
              className="cursor-pointer hover:text-[#F7D174]"
            >
              Privacy Policy
            </button>
          </span>
        </div>
      </div>

      <StorePoliciesDialog
        open={policyTab !== null}
        defaultTab={policyTab ?? "shipping"}
        onClose={() => setPolicyTab(null)}
      />
    </footer>
  );
}
