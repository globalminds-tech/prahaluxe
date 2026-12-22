/** Serif section title with a gold lotus divider, used on the maroon and cream home page. */
export function SectionHeading({
  title,
  tone = "ink",
  className = "",
}: {
  title: string;
  /** "ink" on cream backgrounds, "light" on maroon ones */
  tone?: "ink" | "light";
  className?: string;
}) {
  return (
    <div className={`flex flex-col items-center ${className}`}>
      <h2
        className={`font-bodoni text-2xl sm:text-3xl md:text-[2rem] font-medium tracking-wide ${
          tone === "ink" ? "text-[#4a0b1c]" : "text-[#F5E9CC]"
        }`}
      >
        {title}
      </h2>
      <div className="mt-1.5 flex items-center gap-2" aria-hidden="true">
        <span className="h-px w-16 sm:w-24 bg-gradient-to-r from-transparent to-[#C6A24E]" />
        <svg viewBox="0 0 32 20" className="h-4 w-6 text-[#C6A24E]" fill="none" stroke="currentColor" strokeWidth="1.3">
          <path d="M16 2c-2.5 4-2.5 9 0 13 2.5-4 2.5-9 0-13Z" />
          <path d="M16 15c-4-1.5-7-5-7-9 3.5 1 5.5 3.5 7 9Z" />
          <path d="M16 15c4-1.5 7-5 7-9-3.5 1-5.5 3.5-7 9Z" />
          <path d="M16 15c-5.5 0-9.5-2-11-5 3.5 0 7 1.5 11 5Z" />
          <path d="M16 15c5.5 0 9.5-2 11-5-3.5 0-7 1.5-11 5Z" />
        </svg>
        <span className="h-px w-16 sm:w-24 bg-gradient-to-l from-transparent to-[#C6A24E]" />
      </div>
    </div>
  );
}
