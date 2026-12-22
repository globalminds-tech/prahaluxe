/** Floating gold dust. Positions are computed from the index, so server and browser render the same thing. */
const DOTS = Array.from({ length: 30 }, (_, i) => {
  const r = (n: number) => {
    const x = Math.sin(i * 12.9898 + n * 78.233) * 43758.5453;
    return x - Math.floor(x);
  };
  return {
    left: `${(r(1) * 100).toFixed(1)}%`,
    top: `${(r(2) * 100).toFixed(1)}%`,
    size: 2 + Math.round(r(3) * 3),
    dur: `${(4 + r(4) * 5).toFixed(1)}s`,
    delay: `${(r(5) * 6).toFixed(1)}s`,
  };
});

export function Sparkles() {
  return (
    <div className="royal-sparkles" aria-hidden="true">
      {DOTS.map((d, i) => (
        <span
          key={i}
          style={{
            left: d.left,
            top: d.top,
            width: d.size,
            height: d.size,
            animationDuration: d.dur,
            animationDelay: d.delay,
          }}
        />
      ))}
    </div>
  );
}
