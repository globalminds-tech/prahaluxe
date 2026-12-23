"use client";

/** The last seconds of the clip are another shop's advert card, so playback loops before them. */
const END = 12.6;

export function StoryVideo() {
  return (
    <video
      className="lux-story-photo"
      src="/our-story.mp4"
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      aria-label="Embroidered fabrics laid out in soft light"
      onTimeUpdate={(e) => {
        if (e.currentTarget.currentTime >= END) e.currentTarget.currentTime = 0;
      }}
    />
  );
}
