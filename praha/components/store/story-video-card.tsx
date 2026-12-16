"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

export function StoryVideoCard() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [showOutro, setShowOutro] = useState(false);

  // Auto-play when scrolled into view, pause when scrolled away
  useEffect(() => {
    const container = containerRef.current;
    const video = videoRef.current;
    if (!container || !video) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video || !isFinite(video.duration) || video.duration <= 0) return;

    const remaining = video.duration - video.currentTime;
    // Trigger PRAHA LUXE outro early enough so the original ending brand never appears
    if (video.duration > 5 && remaining <= 4.2) {
      if (!showOutro) setShowOutro(true);
    } else if (showOutro) {
      setShowOutro(false);
    }
  };

  const handleEnded = () => {
    const video = videoRef.current;
    if (!video) return;
    setShowOutro(true);
    setTimeout(() => {
      if (!videoRef.current) return;
      videoRef.current.currentTime = 0;
      setShowOutro(false);
      videoRef.current.play().catch(() => {});
    }, 1500);
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  return (
    <div
      ref={containerRef}
      className="group relative w-full aspect-[16/10] rounded-2xl overflow-hidden border border-[#C9A87C]/45 bg-[#0A0806] shadow-lg"
    >
      <video
        ref={videoRef}
        src="/story-video.mp4"
        poster="/about-craft.jpg"
        muted={isMuted}
        playsInline
        preload="metadata"
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
        className="w-full h-full object-cover object-center"
      />

      {/* PRAHA LUXE Brand Outro Overlay */}
      <div
        className={`absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#0A0806] px-6 text-center transition-opacity duration-150 pointer-events-none ${
          showOutro ? "opacity-100" : "opacity-0"
        }`}
        style={{
          backgroundImage:
            "radial-gradient(ellipse at center, rgba(201,168,124,0.14) 0%, rgba(10,8,6,0.98) 68%)",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/praha-luxe-logo.png"
          alt="PRAHA LUXE"
          className="h-24 sm:h-28 w-auto object-contain select-none drop-shadow-[0_0_24px_rgba(216,180,103,0.28)]"
        />
        <span className="mt-3 font-serif text-lg sm:text-xl font-semibold tracking-[0.22em] text-[#E8C77B] uppercase">
          PRAHA LUXE
        </span>
        <span className="mt-1 font-script text-lg sm:text-xl text-[#C4A25E]">
          Woven with Tradition, Styled for Today
        </span>
      </div>

      {/* Subtle Mute/Unmute Toggle */}
      <button
        type="button"
        onClick={toggleMute}
        aria-label={isMuted ? "Unmute video" : "Mute video"}
        className="absolute bottom-3 right-3 z-20 h-9 w-9 rounded-full bg-[#0F0D0B]/75 hover:bg-[#C9A87C] border border-[#C9A87C]/45 text-[#E8C77B] hover:text-[#0F0D0B] flex items-center justify-center backdrop-blur-xs transition-all cursor-pointer"
      >
        {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
      </button>
    </div>
  );
}
