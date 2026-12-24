"use client";

import { useEffect, useRef } from "react";

/** The last seconds of the clip are another shop's advert card, so playback loops before them. */
const END = 12.6;

export function StoryVideo() {
  const video = useRef<HTMLVideoElement>(null);

  // the clip is megabytes, so it is only fetched when the visitor is nearly at it
  useEffect(() => {
    const el = video.current;
    if (!el) return;
    const near = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.play().catch(() => {});
        else el.pause();
      },
      { rootMargin: "300px" },
    );
    near.observe(el);
    return () => near.disconnect();
  }, []);

  return (
    <video
      ref={video}
      className="lux-story-photo"
      src="/our-story.mp4"
      muted
      loop
      playsInline
      preload="none"
      aria-label="Embroidered fabrics laid out in soft light"
      onTimeUpdate={(e) => {
        if (e.currentTarget.currentTime >= END) e.currentTarget.currentTime = 0;
      }}
    />
  );
}
