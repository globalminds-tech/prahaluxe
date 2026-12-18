import Link from "next/link";
import { ArrowRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Header } from "@/components/store/header";
import { Footer } from "@/components/store/footer";
import { GoldText } from "@/components/store/gold-text";

export const metadata = {
  title: "About Us · Praha Luxe — Woven with Tradition, Styled for Today",
  description:
    "PRAHA LUXE was born from a shared dream between founders Smitha Rajesh and Sridevi Sriram — a Dubai fashion boutique celebrating confidence, individuality, and elegance.",
};

const CURATED_COLLECTIONS = [
  "Elegant ethnic wear",
  "Chic western wear",
  "Beautiful collections for kids",
  "Fashion jewellery and accessories",
  "Customised return gifts designed with care for special occasions",
];

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#0F0D0B] text-[#E8DFD3] selection:bg-[#C9A87C]/20 selection:text-[#E8C77B] antialiased">
      {/* ── STORE HEADER ── */}
      <Header />

      <main className="flex-1 relative overflow-hidden pt-8 sm:pt-10 md:pt-12 pb-16 sm:pb-24">
        {/* Ambient golden glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gradient-to-b from-[#C9A45C]/10 via-[#C9A87C]/5 to-transparent rounded-full blur-3xl pointer-events-none" />

        <div className="container mx-auto px-4 sm:px-6 md:px-8 max-w-3xl relative z-10">
          <div className="space-y-10 sm:space-y-12 text-center">

            {/* ── 1. MASTHEAD / HEADER ── */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-center gap-3">
                <span className="h-px w-8 sm:w-16 bg-[#C9A87C]/45" />
                <span className="gold-quote text-base sm:text-lg md:text-xl tracking-normal select-none">
                  Woven with Tradition, Styled for Today.
                </span>
                <span className="h-px w-8 sm:w-16 bg-[#C9A87C]/45" />
              </div>

              <div className="-mt-1">
                <GoldText className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl block font-bold">
                  About Us
                </GoldText>
              </div>

              <div className="flex items-center justify-center gap-2 text-[#C9A87C]/80">
                <span className="text-xs sm:text-sm">✦</span>
              </div>
            </div>

            {/* ── 2. VISION & ORIGIN ── */}
            <div className="max-w-2xl mx-auto">
              <h2 className="font-serif text-2xl sm:text-3xl md:text-[2rem] text-[#E8C77B] font-semibold leading-[1.35] tracking-tight">
                PRAHA LUXE was born from a shared dream between two friends who believe that fashion is more than clothing: it is a way for every woman to express her confidence, individuality, and elegance.
              </h2>
            </div>

            {/* ── 3. FOUNDERS CARD ── */}
            <div className="relative rounded-3xl bg-[#161310] border border-[#C9A87C]/35 shadow-[0_14px_40px_rgba(0,0,0,0.6)] p-6 sm:p-9 space-y-5 max-w-2xl mx-auto">
              <div className="inline-flex flex-col sm:flex-row items-center justify-center gap-2.5 sm:gap-4 py-2.5 px-6 rounded-2xl bg-[#1A1612] border border-[#C9A87C]/35 text-[#E8C77B]">
                <span className="text-xs uppercase tracking-[0.22em] text-[#C4A25E] font-medium">
                  Founded By
                </span>
                <span className="hidden sm:inline-block h-5 w-px bg-[#C9A87C]/35" />
                <div className="font-serif italic text-xl sm:text-2xl md:text-3xl font-semibold tracking-wide text-[#F3D999]">
                  Smitha Rajesh &amp; Sridevi Sriram
                </div>
              </div>

              <p className="text-sm sm:text-base text-[#E8DFD3] leading-relaxed">
                Founded by <span className="text-[#E8C77B] font-medium">Smitha Rajesh</span> and{" "}
                <span className="text-[#E8C77B] font-medium">Sridevi Sriram</span>, PRAHA LUXE represents a journey of passion, creativity, and entrepreneurial spirit. Coming from diverse professional backgrounds, both founders bring unique experiences that shape the boutique&apos;s vision.
              </p>

              <p className="text-sm sm:text-base text-[#C4B5A2] leading-relaxed">
                Smitha brings her experience from the logistics industry, along with her hands-on experience of managing a boutique on a smaller scale, giving PRAHA LUXE a strong operational and fashion foundation. Sridevi, a teacher-turned-entrepreneur, has a rich background in marketing and education, combining creativity with a deep understanding of people and trends. Together, they envisioned a boutique that celebrates style, culture and individuality while offering carefully handpicked collections for modern women and children.
              </p>
            </div>

            {/* Hairline Separator */}
            <div className="w-24 h-px mx-auto bg-gradient-to-r from-transparent via-[#C9A87C]/45 to-transparent" />

            {/* ── 4. CURATED RANGE ── */}
            <div className="max-w-2xl mx-auto space-y-5">
              <h3 className="font-serif text-xl sm:text-2xl md:text-3xl text-[#E8C77B] font-semibold leading-snug">
                At PRAHA LUXE, we bring together a thoughtfully selected range of:
              </h3>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
                {CURATED_COLLECTIONS.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 rounded-xl bg-[#161310] border border-[#332B23] px-4 py-3 text-sm text-[#E8DFD3]"
                  >
                    <span className="text-[#C9A87C] mt-0.5 shrink-0">✦</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <p className="text-sm sm:text-base text-[#C4B5A2] leading-relaxed pt-1">
                We aim to create a space where customers can discover fashion that feels personal, stylish and meaningful. Every piece at PRAHA LUXE is chosen with attention to detail, quality and the joy it brings to those who wear it.
              </p>
            </div>

            {/* Hairline Separator */}
            <div className="w-24 h-px mx-auto bg-gradient-to-r from-transparent via-[#C9A87C]/45 to-transparent" />

            {/* ── 5. DUBAI BOUTIQUE ADDRESS ── */}
            <div className="max-w-2xl mx-auto space-y-5">
              <div className="text-center space-y-1">
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#E8C77B]">
                  Visit Our Boutique in Dubai
                </h3>
                <p className="text-sm sm:text-base text-[#C4A25E] max-w-xl mx-auto leading-relaxed">
                  Sarees | Kurtas | Kids | Accessories
                </p>
              </div>

              <div className="rounded-2xl bg-[#161310] border border-[#C9A87C]/30 p-6 sm:p-7 text-left">
                <div className="flex items-start gap-3.5">
                  <div className="h-9 w-9 rounded-lg bg-[#C9A87C]/15 border border-[#C9A87C]/30 flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin className="h-4 w-4 text-[#E8C77B]" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-serif text-lg sm:text-xl font-semibold text-[#E8C77B] leading-tight">
                      Praha Luxe General Trading LLC
                    </h4>
                    <p className="text-sm sm:text-base text-[#E8DFD3] leading-relaxed">
                      Shop No 3, Al Zarouni Building 01, Al Warqa 1, Dubai, U.A.E
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Hairline Separator */}
            <div className="w-24 h-px mx-auto bg-gradient-to-r from-transparent via-[#C9A87C]/45 to-transparent" />

            {/* ── 6. CONTACT US DIRECTLY ── */}
            <div className="space-y-4 max-w-2xl mx-auto">
              <div className="space-y-1">
                <h4 className="font-serif text-xl sm:text-2xl font-semibold text-[#E8C77B]">
                  Contact Us Directly
                </h4>
                <p className="text-sm sm:text-base text-[#C4A25E] leading-relaxed">
                  Connect with us for personalized styling advice, bespoke gifting &amp; orders.
                </p>
              </div>

              <div className="flex items-center justify-center gap-2.5 sm:gap-3 flex-wrap text-xs sm:text-sm">
                <a
                  href="https://wa.me/971545281812?text=Hello%20Praha%20Luxe%2C%20I%20would%20like%20to%20connect%20regarding%20your%20collections."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-full bg-[#C9A87C]/15 border border-[#C9A87C]/40 text-[#E8C77B] hover:bg-[#C9A87C] hover:text-[#0F0D0B] font-sans font-medium transition-all flex items-center gap-2"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" />
                  <span>WhatsApp (+971 54 528 1812)</span>
                </a>
                <a
                  href="tel:+971545281812"
                  className="px-4 py-2 rounded-full bg-[#161310] border border-[#C9A87C]/35 text-[#E8C77B] hover:bg-[#C9A87C] hover:text-[#0F0D0B] font-sans font-medium transition-all flex items-center gap-2"
                >
                  <Phone className="h-4 w-4 shrink-0" />
                  <span>+971 54 528 1812</span>
                </a>
                <a
                  href="mailto:namaste@prahaluxe.com"
                  className="px-4 py-2 rounded-full bg-[#161310] border border-[#C9A87C]/35 text-[#E8C77B] hover:bg-[#C9A87C] hover:text-[#0F0D0B] font-sans font-medium transition-all flex items-center gap-2"
                >
                  <Mail className="h-4 w-4 shrink-0" />
                  <span>namaste@prahaluxe.com</span>
                </a>
              </div>
            </div>

            {/* Hairline Separator */}
            <div className="w-24 h-px mx-auto bg-gradient-to-r from-transparent via-[#C9A87C]/45 to-transparent" />

            {/* ── 7. CLOSING CREED & CTA ── */}
            <div className="space-y-5 max-w-2xl mx-auto">
              <blockquote>
                <p className="font-serif text-xl sm:text-2xl md:text-3xl text-[#E8C77B] font-semibold italic leading-snug tracking-tight">
                  &ldquo;PRAHA LUXE is more than a boutique; it is a celebration of friendship, creativity and the belief that every woman deserves to feel beautiful and confident in her own unique way.&rdquo;
                </p>
              </blockquote>

              <div className="pt-2">
                <Link
                  href="/collections"
                  className="group inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-[#C9A87C] hover:bg-[#f3d999] text-[#0F0D0B] font-semibold text-xs sm:text-sm tracking-wide transition-all duration-300 shadow-md hover:shadow-lg hover:scale-105"
                >
                  <span>Explore Collections</span>
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>

          </div>
        </div>
      </main>

      {/* ── STORE FOOTER ── */}
      <Footer />
    </div>
  );
}
