"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import type { TestimonialVideo } from "@/core/domain/entities/testimonial";

type Story = TestimonialVideo & {
  customerName?: string | null;
  location?: string | null;
};

/** Customer Experiences: heading, the customer's words, and their video. */
export function HomeExperiences({ stories }: { stories: Story[] }) {
  const [index, setIndex] = useState(0);
  if (stories.length === 0) return null;
  const story = stories[index % stories.length];
  const go = (step: number) =>
    setIndex((i) => (i + step + stories.length) % stories.length);
  const who = [story.customerName, story.location].filter(Boolean).join(", ");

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

        <div className="lux-exp-mid">
          {stories.length > 1 && (
            <button
              type="button"
              className="lux-round"
              aria-label="Previous story"
              onClick={() => go(-1)}
            >
              <ChevronLeft aria-hidden="true" />
            </button>
          )}
          <figure className="lux-quote">
            <Quote aria-hidden="true" />
            <blockquote>
              {story.caption
                ? story.caption
                : "Watch this moment shared with Praha Luxe."}
            </blockquote>
            {who && <figcaption>– {who}</figcaption>}
          </figure>
          {stories.length > 1 && (
            <button
              type="button"
              className="lux-round"
              aria-label="Next story"
              onClick={() => go(1)}
            >
              <ChevronRight aria-hidden="true" />
            </button>
          )}
        </div>

        <video
          key={story.id}
          className="lux-exp-video"
          src={`${story.videoUrl}#t=0.5`}
          controls
          playsInline
          preload="metadata"
        />
      </div>
    </section>
  );
}
