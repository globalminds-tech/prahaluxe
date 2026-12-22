import { VideoBackdrop } from "@/components/store/video-backdrop";
import { connection } from "next/server";
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { Header } from "@/components/store/header";
import { Footer } from "@/components/store/footer";
import { ContactForm } from "@/components/store/contact-form";
import { CategoryRepository } from "@/infrastructure/categories/category-repository";

export const instant = false;

export const metadata = {
  title: "Contact Us · Praha Luxe — Dubai Fashion Boutique",
  description:
    "Visit our Dubai boutique at Al Warqa 1 or get in touch for personalized styling advice, bespoke gifting, and order inquiries.",
};

const MAPS_DIRECTIONS_URL =
  "https://www.google.com/maps/search/?api=1&query=Praha+Luxe+General+Trading+LLC+Al+Zarouni+Building+01+Al+Warqa+1+Dubai+UAE";

const MAPS_EMBED_URL =
  "https://maps.google.com/maps?q=Al%20Warqa%201%20Dubai%20UAE&t=&z=14&ie=UTF8&iwloc=&output=embed";

export default async function ContactPage() {
  await connection();
  const categoryRepo = new CategoryRepository();
  const categories = await categoryRepo.list().catch(() => []);

  return (
    <div data-neutral="" className="min-h-screen flex flex-col isolate bg-black text-[#1C1712] selection:bg-[#C6A778]/25 selection:text-[#1C1712]">
      <VideoBackdrop />
      <Header categories={categories} />

      <main className="flex-1 flex items-center border-b border-[#D8CEBE]">
        <section className="w-full py-5 sm:py-7 lg:py-8">
          <div className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-12 space-y-6 lg:space-y-7">
            {/* Compact Header Title */}
            <div className="text-center flex flex-col items-center">
              <h1 className="font-bodoni italic text-3xl sm:text-4xl lg:text-[2.75rem] font-medium text-[#1C1712] leading-tight tracking-wide">
                Contact Us
              </h1>
              <p className="font-serif text-sm sm:text-base text-[#9E7D45] mt-1">
                We&apos;d Love to Hear From You
              </p>
              <div className="flex items-center justify-center gap-3 w-44 mt-2.5">
                <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[#B5945B]/70" />
                <span className="text-[#B5945B] text-xs">✦</span>
                <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[#B5945B]/70" />
              </div>
            </div>

            {/* Unified 3-Column Contact Content */}
            <div className="grid grid-cols-1 lg:grid-cols-[0.95fr_1.45fr_0.95fr] gap-6 lg:gap-9 items-start">
              {/* LEFT COLUMN: Store Info */}
              <div className="lg:border-r lg:border-[#D8CEBE] lg:pr-7 divide-y divide-[#D8CEBE]">
                <div className="flex items-start gap-3.5 pb-3.5">
                  <div className="h-10 w-10 rounded-full border border-[#D8CEBE] bg-[#FFFDF8] flex items-center justify-center shrink-0 text-[#9E7D45]">
                    <MapPin className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <h2 className="font-serif text-sm sm:text-base font-medium text-[#1C1712]">
                      Visit Our Store
                    </h2>
                    <p className="text-xs text-[#6D5B45] leading-relaxed mt-0.5">
                      Praha Luxe General Trading LLC, Shop No 3, Al Zarouni
                      Building 01, Al Warqa 1, Dubai, U.A.E
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 py-3.5">
                  <div className="h-10 w-10 rounded-full border border-[#D8CEBE] bg-[#FFFDF8] flex items-center justify-center shrink-0 text-[#9E7D45]">
                    <Mail className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <h2 className="font-serif text-sm sm:text-base font-medium text-[#1C1712]">
                      Email Us
                    </h2>
                    <a
                      href="mailto:namaste@prahaluxe.com"
                      className="text-xs sm:text-sm text-[#6D5B45] hover:text-[#1C1712] transition-colors mt-0.5 inline-block"
                    >
                      namaste@prahaluxe.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 py-3.5">
                  <div className="h-10 w-10 rounded-full border border-[#D8CEBE] bg-[#FFFDF8] flex items-center justify-center shrink-0 text-[#9E7D45]">
                    <Phone className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <h2 className="font-serif text-sm sm:text-base font-medium text-[#1C1712]">
                      Call Us
                    </h2>
                    <a
                      href="tel:+971545281812"
                      className="text-xs sm:text-sm text-[#6D5B45] hover:text-[#1C1712] transition-colors mt-0.5 inline-block"
                    >
                      +971 54 528 1812
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-3.5">
                  <div className="h-10 w-10 rounded-full border border-[#D8CEBE] bg-[#FFFDF8] flex items-center justify-center shrink-0 text-[#9E7D45]">
                    <Clock className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <h2 className="font-serif text-sm sm:text-base font-medium text-[#1C1712]">
                      Store Timings
                    </h2>
                    <p className="text-xs text-[#6D5B45] leading-relaxed mt-0.5">
                      Mon – Sat: 10:00 AM – 9:00 PM
                      <br />
                      Sunday: 12:00 PM – 8:00 PM
                    </p>
                  </div>
                </div>
              </div>

              {/* CENTER COLUMN: Get in Touch Form */}
              <div className="space-y-3">
                <div>
                  <h2 className="font-bodoni italic text-xl sm:text-2xl font-medium text-[#1C1712]">
                    Get in Touch
                  </h2>
                  <p className="text-xs sm:text-sm text-[#6D5B45] mt-1 leading-relaxed">
                    Have a question, need styling advice or want to know more
                    about our collections? Send us a message.
                  </p>
                </div>

                <ContactForm />
              </div>

              {/* RIGHT COLUMN: Map Card & Get Directions */}
              <div className="space-y-2.5">
                <div className="relative w-full h-[200px] sm:h-[215px] rounded-xl overflow-hidden border border-[#D8CEBE] bg-[#FFFDF8]">
                  <iframe
                    title="Praha Luxe Dubai Location"
                    src={MAPS_EMBED_URL}
                    className="w-full h-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />

                  <div className="pointer-events-none absolute inset-x-3 bottom-3 rounded-lg bg-[#FFFDF8]/95 border border-[#D8CEBE] px-3 py-2 flex items-center gap-2.5 shadow-lg">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/praha-luxe-logo.png"
                      alt="Praha Luxe"
                      className="h-7 w-auto object-contain shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[#1C1712] truncate">
                        Praha Luxe General Trading LLC
                      </p>
                      <p className="text-[11px] text-[#9E7D45] truncate">
                        Al Warqa 1, Dubai, U.A.E
                      </p>
                    </div>
                  </div>
                </div>

                <a
                  href={MAPS_DIRECTIONS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full h-9 rounded-lg border border-[#D8CEBE] hover:border-[#B5945B] bg-[#FFFDF8] hover:bg-[#EFE9DC] text-xs sm:text-sm font-medium text-[#1C1712] flex items-center justify-center gap-2 transition-colors"
                >
                  <MapPin className="h-4 w-4 text-[#9E7D45]" />
                  <span>Get Directions</span>
                  <ArrowUpRight className="h-4 w-4 text-[#9E7D45]" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
