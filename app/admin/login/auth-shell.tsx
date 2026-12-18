import type { ReactNode } from "react";
import { Layers, Shield, Star, Tag } from "lucide-react";
import { ReturnToStoreLink } from "./return-to-store-link";

const HIGHLIGHTS = [
  { icon: Layers, label: "Products & categories" },
  { icon: Tag, label: "Offers & banners" },
  { icon: Star, label: "Reviews & testimonials" },
];

/** Split-screen layout shared by the admin sign-in, forgot-password and reset pages. */
export function AuthShell({ children }: { children: ReactNode }) {
  return (
    <main className="min-h-screen grid lg:grid-cols-[1.05fr_1fr] bg-[#FAF6EE]">
      {/* Brand panel (same gold gradient as the storefront) */}
      <section className="relative hidden lg:flex flex-col items-center justify-center overflow-hidden px-12 text-center bg-[linear-gradient(135deg,#1C1408_0%,#3D2D0E_35%,#6B4E16_55%,#3D2D0E_75%,#1C1408_100%)]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/praha-luxe-logo.png"
          alt="Praha Luxe"
          className="h-44 xl:h-52 w-auto object-contain select-none pointer-events-none drop-shadow-[0_0_28px_rgba(216,180,103,0.28)]"
        />
        <p className="font-script text-3xl xl:text-4xl text-[#F3D999] mt-6 tracking-wide">
          Woven with Tradition, Styled for Today
        </p>
        <div className="flex items-center justify-center gap-3 w-48 mt-5">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[#F7D174]/60" />
          <span className="text-[#F7D174] text-xs">✦</span>
          <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[#F7D174]/60" />
        </div>
        <ul className="mt-8 space-y-3 text-sm text-[#F5E9CC]/90">
          {HIGHLIGHTS.map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center gap-2.5 justify-center">
              <Icon className="h-4 w-4 text-[#F7D174]" />
              <span>{label}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Sign-in panel */}
      <section className="flex flex-col px-5 sm:px-10 py-6 min-h-screen">
        <div className="flex items-center justify-between">
          <ReturnToStoreLink />
          <div className="flex items-center gap-1.5 text-[11px] text-[#30251F] font-mono uppercase tracking-wider bg-[#EFE9DC] px-3 py-1.5 rounded-full border border-[#D5CCBB]">
            <Shield className="h-3.5 w-3.5 text-[#9E7D45]" />
            <span>Super Admin</span>
          </div>
        </div>

        <div className="flex-1 flex items-center justify-center py-8">
          <div className="w-full max-w-sm">
            {/* Logo on small screens, where the brand panel is hidden */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/praha-luxe-logo.png"
              alt="Praha Luxe"
              className="lg:hidden mx-auto h-24 w-auto object-contain mb-6 select-none pointer-events-none"
            />
            {children}
          </div>
        </div>

        <p className="text-xs text-[#6B5A4A] text-center font-serif tracking-wide">
          Praha Luxe &copy; {new Date().getFullYear()} · All Rights Reserved
        </p>
      </section>
    </main>
  );
}
