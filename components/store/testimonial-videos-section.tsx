"use client";

import type { TestimonialVideo } from "@/core/domain/entities/testimonial";
import { GoldText } from "./gold-text";

interface TestimonialVideosSectionProps {
  testimonials: TestimonialVideo[];
}

export function TestimonialVideosSection({
  testimonials,
}: TestimonialVideosSectionProps) {
  if (!testimonials || testimonials.length === 0) return null;

  return (
    <section className="w-full py-8 sm:py-10 bg-[#EFE9DC]/45 border-t border-[#D8CEBE]/70">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 md:px-10">
        <div className="text-center mb-6 sm:mb-8 space-y-1">
          <GoldText className="!text-2xl sm:!text-3xl md:!text-4xl">
            Client Stories
          </GoldText>
          <p className="text-xs sm:text-sm text-[#9E7D45]">
            Real moments shared by our Praha Luxe patrons
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {testimonials.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl overflow-hidden bg-[#FFFDF8] border border-[#D8CEBE] shadow-[0_8px_24px_rgba(28,23,18,0.06)] flex flex-col"
            >
              <div className="relative aspect-[4/5] w-full bg-[#1C1712] overflow-hidden">
                <video
                  src={item.videoUrl}
                  controls
                  playsInline
                  preload="metadata"
                  className="w-full h-full object-cover"
                />
              </div>

              {item.caption && (
                <p className="p-4 text-xs text-[#6D5B45] leading-relaxed line-clamp-2 italic">
                  &ldquo;{item.caption}&rdquo;
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
