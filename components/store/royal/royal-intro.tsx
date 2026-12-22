/**
 * Opening screen: two black velvet curtains with a gold edge close over the logo, then part.
 * The `data-intro-done` flag (set in app/layout.tsx) hides it on repeat visits.
 */
export function RoyalIntro() {
  return (
    <div className="praha-hero-playing fixed inset-0 z-[100] overflow-hidden pointer-events-none">
      <div className="praha-curtain-panel praha-curtain-left" />
      <div className="praha-curtain-panel praha-curtain-right" />
      <div className="praha-intro-spotlight" />
      <div className="praha-intro-logo absolute inset-0 flex flex-col items-center justify-center gap-3.5 opacity-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/praha-luxe-logo.png"
          alt="PRAHA LUXE"
          className="w-[210px] sm:w-[270px] md:w-[320px] h-auto select-none pointer-events-none drop-shadow-[0_0_28px_rgba(216,180,103,0.28)]"
        />
        <span className="font-script text-xl sm:text-2xl md:text-3xl text-[#f3d999] tracking-wide drop-shadow-[0_2px_18px_rgba(0,0,0,0.9)]">
          Woven with Tradition, Styled for Today
        </span>
      </div>
    </div>
  );
}
