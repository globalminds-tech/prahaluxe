/** Thin gold line fading out at both ends, with a lotus in the middle. Sits between two home page sections. */
export function SectionDivider() {
  return (
    <div className="royal-divider" role="separator" aria-hidden="true">
      <span className="royal-divider-line royal-divider-line-l" />
      <svg
        viewBox="0 0 32 20"
        className="royal-divider-lotus"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.1"
      >
        <path d="M16 2c2.4 3 3.4 6 0 10-3.4-4-2.4-7 0-10Z" />
        <path d="M16 12C12 11 9 8 8 5c3 .4 6 3 8 7Zm0 0c4-1 7-4 8-7-3 .4-6 3-8 7Z" />
        <path d="M16 14c-4 .4-8-1-11-4 4-.8 8 .4 11 4Zm0 0c4 .4 8-1 11-4-4-.8-8 .4-11 4Z" />
      </svg>
      <span className="royal-divider-line royal-divider-line-r" />
    </div>
  );
}
