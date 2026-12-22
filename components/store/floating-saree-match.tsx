"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles, X, Heart, Wand2, Check } from "lucide-react";

export function FloatingSareeMatch() {
  const [showPopup, setShowPopup] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    // Check if dismissed in this browsing session
    const dismissed = sessionStorage.getItem("nivi_saree_match_popup_dismissed");
    if (!dismissed) {
      // Small graceful entrance delay when website opens
      const timer = setTimeout(() => {
        setShowPopup(true);
      }, 800);
      return () => clearTimeout(timer);
    } else {
      setIsDismissed(true);
    }
  }, []);

  const handleClose = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setShowPopup(false);
    setIsHovered(false);
    setIsDismissed(true);
    sessionStorage.setItem("nivi_saree_match_popup_dismissed", "true");
  };

  // The dialogue box is visible if initially open (not closed) OR when hovering the trigger button
  const isDialogueVisible = (showPopup && !isDismissed) || isHovered;

  return (
    <div
      className="fixed bottom-20 md:bottom-8 right-3 md:right-8 z-40 flex flex-col items-end pointer-events-auto max-w-[calc(100vw-1.5rem)]"
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Innovative Atelier Card linking to Saree Match - Infographic Visual Experience */}
      {isDialogueVisible && (
        <div className="relative mb-3 w-[min(calc(100vw-1.5rem),340px)] sm:w-[380px] lg:w-[420px] max-h-[calc(100vh-10rem)] animate-in fade-in slide-in-from-bottom-6 duration-300 group">
          
          {/* EXTERNAL AMBIENT HALO GLOW */}
          <div className="absolute -inset-2 sm:-inset-3 rounded-[32px] sm:rounded-[36px] bg-gradient-to-tr from-[#E2B85C]/30 via-[#C9A45C]/35 to-[#AA2E3C]/25 blur-xl sm:blur-2xl pointer-events-none -z-10" />

          {/* Main Card Container with Multi-Tiered Depth Shadow & Sharp Edge Definition */}
          <div
            className="relative rounded-[22px] sm:rounded-[28px] overflow-hidden border-2 border-[#C9A45C]/90 ring-1 ring-[#FFFDF9]/60 max-h-[calc(100vh-10rem)] flex flex-col"
            style={{
              boxShadow:
                "0 4px 10px rgba(30, 15, 10, 0.28), 0 16px 36px rgba(201, 168, 124, 0.38), 0 32px 72px rgba(20, 10, 8, 0.42), 0 0 28px rgba(201, 164, 92, 0.32)",
            }}
          >
            {/* Floating Close 'X' Button on top-right of image */}
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close popup"
              className="absolute top-2.5 right-2.5 sm:top-3 sm:right-3 z-30 h-7 w-7 sm:h-8 sm:w-8 rounded-full bg-black/60 hover:bg-[#E2B85C] active:scale-95 text-[#FFFDF9] hover:text-[#E5C378] border border-white/70 hover:border-[#C9A45C] transition-all flex items-center justify-center cursor-pointer shadow-lg backdrop-blur-md"
            >
              <X className="h-3.5 w-3.5 sm:h-4 sm:w-4 pointer-events-none" />
            </button>

            {/* Full Infographic Artwork with Button embedded directly inside */}
            <Link
              href="/quiz"
              className="relative block w-full bg-[#FAF3E9] overflow-hidden focus:outline-hidden"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/saree-match-infographic.jpg"
                alt="Saree Match — Find Your Perfect Saree"
                width={853}
                height={1024}
                className="w-full h-auto max-h-[calc(100vh-12rem)] object-contain sm:object-cover block group-hover:scale-[1.01] transition-transform duration-300"
              />

              {/* Floating "Take Saree Quiz" Button inside image (smaller, aligned to right end) */}
              <div className="absolute right-3 bottom-2.5 sm:right-4 sm:bottom-3.5 z-20 pointer-events-none">
                <div
                  className="group/btn inline-flex items-center gap-1 sm:gap-1.5 px-3 py-1 sm:px-4 sm:py-2 rounded-full text-white font-sans font-bold transition-all group-hover:scale-[1.05] shadow-[0_6px_20px_rgba(170,46,60,0.5),0_0_12px_rgba(201,164,92,0.35)] hover:shadow-[0_8px_24px_rgba(170,46,60,0.7)] border border-white/40 hover:border-[#FFD1DC] overflow-hidden shrink-0 pointer-events-auto"
                  style={{
                    background: "#AA2E3C",
                  }}
                >
                  <span className="tracking-wide text-[10px] sm:text-[11.5px] font-medium text-white">Take Saree Quiz</span>
                  <ArrowRight className="h-2.5 w-2.5 sm:h-3 sm:w-3 text-white group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>

            {/* Downward indicator beak pointing cleanly to the float button */}
            <div className="hidden sm:block absolute -bottom-1.5 right-7 sm:right-8 w-3.5 h-3.5 sm:w-4 sm:h-4 rotate-45 bg-[#F8EDE0] border-r border-b border-[#C9A45C] z-10" />
          </div>
        </div>
      )}

      {/* Floating Action Button: Saree Atelier Jewel in Crimson Rose / Vermilion */}
      <Link
        href="/quiz"
        onMouseEnter={() => setIsHovered(true)}
        className="group relative h-14 w-14 sm:h-15 sm:w-15 rounded-full text-[#FFFDF9] border-2 border-[#FFD1DC] shadow-[0_8px_24px_rgba(170,46,60,0.5),0_0_18px_rgba(255,209,220,0.4)] hover:shadow-[0_12px_36px_rgba(170,46,60,0.75)] hover:scale-105 active:scale-95 transition-all duration-300 flex flex-col items-center justify-center p-1 focus:outline-hidden ring-2 ring-[#C9A45C]/50 hover:ring-[#FFD1DC]"
        style={{
          background: "#AA2E3C",
        }}
        aria-label="Find Your Perfect Saree — Saree Matchmaker"
      >
        <span className="absolute -top-0.5 -right-0.5 flex h-3.5 w-3.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FFD1DC] opacity-80" />
          <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-[#FFD1DC] border border-[#AA2E3C] shadow-xs" />
        </span>

        <span className="font-serif text-[10px] sm:text-[10.5px] font-bold tracking-widest text-[#FFFDF9] uppercase leading-none drop-shadow-xs">
          SAREE
        </span>
        <span className="text-[8px] sm:text-[8.5px] text-[#FFD1DC] font-sans font-bold tracking-wider uppercase leading-none mt-1">
          MATCH
        </span>
      </Link>
    </div>
  );
}
function Palette(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
      <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
      <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
      <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
      <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.563-2.512 5.563-5.563C22 6.5 17.5 2 12 2Z" />
    </svg>
  );
}
