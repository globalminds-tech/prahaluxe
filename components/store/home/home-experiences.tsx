"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { TestimonialVideo } from "@/core/domain/entities/testimonial";

/** Customer Experiences: heading and the customer's video. */
export function HomeExperiences({ stories }: { stories: TestimonialVideo[] }) {
  const [index, setIndex] = useState(0);
  const video = useRef<HTMLVideoElement>(null);

  // plays by itself while on screen; browsers only allow that without sound
  useEffect(() => {
    const el = video.current;
    if (!el) return;
    el.muted = true;
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.play().catch(() => {});
        else el.pause();
      },
      { threshold: 0.35 },
    );
    seen.observe(el);
    return () => seen.disconnect();
  }, [index, stories.length]);

  if (stories.length === 0) return null;
  const story = stories[index % stories.length];
  const go = (step: number) =>
    setIndex((i) => (i + step + stories.length) % stories.length);

  return (
    <section
      id="client-stories"
      aria-label="Customer experiences"
      className="lux-ivory lux-exp"
    >
      <div className="lux-wrap lux-exp-grid">
        <h2 className="lux-exp-title font-serif">
          Customer
          <br />
          Experiences
        </h2>

        {stories.length > 1 && (
          <div className="lux-exp-mid">
            <button
              type="button"
              className="lux-round"
              aria-label="Previous story"
              onClick={() => go(-1)}
            >
              <ChevronLeft aria-hidden="true" />
            </button>
            <button
              type="button"
              className="lux-round"
              aria-label="Next story"
              onClick={() => go(1)}
            >
              <ChevronRight aria-hidden="true" />
            </button>
          </div>
        )}

        <video
          key={story.id}
          className="lux-exp-video"
          src={`${story.videoUrl}#t=0.5`}
          ref={video}
          controls
          muted
          loop
          playsInline
          preload="metadata"
        />
      </div>
    </section>
  );
}
