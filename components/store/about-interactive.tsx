"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
} from "lucide-react";

type StoryTabKey = "story" | "smitha" | "sridevi";

const STORY_TABS: {
  key: StoryTabKey;
  label: string;
  eyebrow: string;
  title: string;
  description: string;
}[] = [
  {
    key: "story",
    label: "Our Vision",
    eyebrow: "Shared Dream",
    title: "Fashion as confidence, individuality & elegance",
    description:
      "PRAHA LUXE was born from a shared dream between two friends who believe fashion is more than clothing. Every piece is handpicked with attention to detail, quality, and the joy it brings to modern women and children.",
  },
  {
    key: "smitha",
    label: "Smitha Rajesh",
    eyebrow: "Co-Founder · Operations & Curation",
    title: "A strong operational & boutique foundation",
    description:
      "Smitha brings her experience from the logistics industry alongside hands-on experience managing a boutique, giving PRAHA LUXE precision, reliability, and an eye for timeless craftsmanship.",
  },
  {
    key: "sridevi",
    label: "Sridevi Sriram",
    eyebrow: "Co-Founder · Creative & Marketing",
    title: "Blending culture, people & contemporary trends",
    description:
      "A teacher-turned-entrepreneur with a rich background in marketing and education, Sridevi pairs creativity with a deep understanding of style, culture, and what makes every customer feel celebrated.",
  },
];

const CURATED_COLLECTIONS = [
  {
    title: "Ethnic Wear",
    subtitle: "Handcrafted sarees, kurtas & festive drapes",
    href: "/collections?category=Saree",
  },
  {
    title: "Chic Western Wear",
    subtitle: "Effortless contemporary silhouettes",
    href: "/collections",
  },
  {
    title: "Kids Collections",
    subtitle: "Playful elegance for little ones",
    href: "/collections?category=Kids%20wear",
  },
  {
    title: "Jewellery & Accessories",
    subtitle: "The finishing touch for every look",
    href: "/collections?category=Accessories",
  },
  {
    title: "Custom Return Gifts",
    subtitle: "Thoughtfully curated for special occasions",
    href: "/collections?category=Gifts",
  },
];

const BOUTIQUE_ADDRESS =
  "Praha Luxe General Trading LLC, Shop No 3, Al Zarouni Building 01, Al Warqa 1, Dubai, U.A.E";

export function AboutInteractive() {
  const [activeTab, setActiveTab] = useState<StoryTabKey>("story");
  const [copiedAddress, setCopiedAddress] = useState(false);

  const currentStory =
    STORY_TABS.find((t) => t.key === activeTab) || STORY_TABS[0];

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(BOUTIQUE_ADDRESS);
      setCopiedAddress(true);
      setTimeout(() => setCopiedAddress(false), 2000);
    } catch {
      // Ignore clipboard failures on restricted contexts
    }
  };

  return (
    <main className="flex-1 relative overflow-hidden pt-4 sm:pt-5 pb-6 sm:pb-8">
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[640px] h-[640px] bg-gradient-to-b from-[#C6A778]/12 via-[#B5945B]/5 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 md:px-8 max-w-6xl relative z-10 space-y-5">
        {/* 1. CLEAN MASTHEAD */}
        <section className="text-center flex flex-col items-center">
          <h1 className="font-bodoni italic text-3xl sm:text-4xl lg:text-[2.75rem] font-medium text-[#1C1712] leading-tight tracking-wide">
            About Us
          </h1>
          <p className="font-serif text-sm sm:text-base text-[#9E7D45] mt-1">
            A Dubai fashion boutique celebrating confidence, individuality, and timeless elegance.
          </p>
          <div className="flex items-center justify-center gap-3 w-44 mt-2.5">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[#B5945B]/70" />
            <span className="text-[#B5945B] text-xs">✦</span>
            <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[#B5945B]/70" />
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch">
        {/* 2. INTERACTIVE STORY & FOUNDERS SWITCHER */}
        <section className="rounded-3xl bg-[#FFFDF8]/70 backdrop-blur-sm border border-[#D8CEBE] shadow-[0_12px_32px_rgba(28,23,18,0.06)] p-5 sm:p-6 space-y-4 flex flex-col justify-center">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {STORY_TABS.map((tab) => {
              const isSelected = tab.key === activeTab;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveTab(tab.key)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                    isSelected
                      ? "bg-[#C6A778] text-[#1C1712] shadow-sm font-semibold"
                      : "bg-[#EFE9DC] text-[#1C1712]/80 border border-[#D8CEBE] hover:border-[#B5945B] hover:text-[#1C1712]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="text-center max-w-2xl mx-auto space-y-2.5 min-h-[150px] flex flex-col justify-center">
            <span className="inline-flex items-center justify-center gap-1.5 text-[11px] font-cinzel uppercase tracking-[0.2em] text-[#9E7D45]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{currentStory.eyebrow}</span>
            </span>
            <h2 className="font-bodoni text-xl sm:text-2xl font-semibold text-[#1C1712]">
              {currentStory.title}
            </h2>
            <p className="text-sm text-[#6D5B45] leading-relaxed">
              {currentStory.description}
            </p>
          </div>
        </section>

        {/* 3. CLICKABLE CURATED COLLECTIONS */}
        <section className="space-y-3">
          <div className="text-center space-y-1">
            <h3 className="font-bodoni text-xl sm:text-2xl font-semibold text-[#1C1712]">
              What We Curate
            </h3>
            <p className="text-xs sm:text-sm text-[#9E7D45]">
              Select any collection to explore pieces handpicked for you
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {CURATED_COLLECTIONS.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="group rounded-2xl bg-[#FFFDF8]/70 backdrop-blur-sm border border-[#D8CEBE] hover:border-[#B5945B] px-4 py-3 flex items-center justify-between gap-3 transition-all duration-200 hover:-translate-y-0.5 shadow-2xs"
              >
                <div className="min-w-0">
                  <h4 className="font-serif text-base font-semibold text-[#1C1712] group-hover:text-[#9E7D45] transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-xs text-[#6D5B45] mt-0.5 leading-snug">
                    {item.subtitle}
                  </p>
                </div>
                <ArrowRight className="h-4 w-4 text-[#9E7D45] shrink-0 transition-transform group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
        </section>

        </div>

        {/* 4. VISIT & CONNECT IN DUBAI */}
        <section className="rounded-3xl bg-[#FFFDF8]/70 backdrop-blur-sm border border-[#D8CEBE] p-4 sm:p-5 space-y-4 shadow-[0_12px_32px_rgba(28,23,18,0.06)]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#D8CEBE] pb-4">
            <div className="flex items-start gap-3.5">
              <div className="h-10 w-10 rounded-xl bg-[#EFE9DC] border border-[#D8CEBE] flex items-center justify-center shrink-0">
                <MapPin className="h-4.5 w-4.5 text-[#9E7D45]" />
              </div>
              <div>
                <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#1C1712]">
                  Visit Our Boutique in Dubai
                </h3>
                <p className="text-xs sm:text-sm text-[#6D5B45] mt-0.5">
                  {BOUTIQUE_ADDRESS}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCopyAddress}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#EFE9DC] border border-[#D8CEBE] text-xs font-medium text-[#1C1712] hover:bg-[#C6A778] hover:border-[#C6A778] transition-colors shrink-0 cursor-pointer w-fit"
            >
              {copiedAddress ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy Address</span>
                </>
              )}
            </button>
          </div>

          <div className="flex items-center justify-center sm:justify-between flex-wrap gap-3">
            <div className="flex items-center justify-center gap-2.5 flex-wrap text-xs sm:text-sm">
              <a
                href="https://wa.me/971545281812?text=Hello%20Praha%20Luxe%2C%20I%20would%20like%20to%20connect%20regarding%20your%20collections."
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-full bg-[#EFE9DC] border border-[#D8CEBE] text-[#1C1712] hover:bg-[#C6A778] hover:border-[#C6A778] font-medium transition-all flex items-center gap-2"
              >
                <MessageCircle className="h-4 w-4 shrink-0 text-[#9E7D45]" />
                <span>WhatsApp</span>
              </a>
              <a
                href="tel:+971545281812"
                className="px-4 py-2 rounded-full bg-[#FAF6EE] border border-[#D8CEBE] text-[#1C1712] hover:bg-[#C6A778] hover:border-[#C6A778] font-medium transition-all flex items-center gap-2"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#9E7D45]" />
                <span>+971 54 528 1812</span>
              </a>
              <a
                href="mailto:namaste@prahaluxe.com"
                className="px-4 py-2 rounded-full bg-[#FAF6EE] border border-[#D8CEBE] text-[#1C1712] hover:bg-[#C6A778] hover:border-[#C6A778] font-medium transition-all flex items-center gap-2"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#9E7D45]" />
                <span>namaste@prahaluxe.com</span>
              </a>
            </div>

            <Link
              href="/collections"
              className="group inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#C6A778] hover:bg-[#B5945B] text-[#1C1712] font-semibold text-xs sm:text-sm tracking-wide transition-all"
            >
              <span>Explore Collections</span>
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
