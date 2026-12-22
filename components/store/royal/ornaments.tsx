/** Small gold flourish used above and below frames and between sections. */
export function Fleuron({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 18"
      className={`royal-fleuron ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      aria-hidden="true"
    >
      <path
        d="M32 2c-3 3.5-3 8.5 0 12 3-3.5 3-8.5 0-12Z"
        fill="currentColor"
        fillOpacity=".35"
      />
      <path d="M29 9C22 9 18 5 12 6c3 4 8 7 17 6Z" />
      <path d="M35 9c7 0 11-4 17-3-3 4-8 7-17 6Z" />
      <path d="M2 9h14M48 9h14" />
      <circle cx="32" cy="16" r="1" fill="currentColor" />
    </svg>
  );
}

/** Section heading in the royal style: gold caps with fleurons either side. */
export function RoyalTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="royal-title-wrap">
      <h2 className="royal-title font-cinzel">{children}</h2>
      <Fleuron />
    </div>
  );
}
