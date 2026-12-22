import Link from "next/link";

/** A clickable area laid over a section picture. Position and size are percentages of the picture. */
export type Hot = {
  label: string;
  href: string;
  x: number;
  y: number;
  w: number;
  h: number;
  external?: boolean;
  round?: boolean;
};

export function Hotspots({ items }: { items: Hot[] }) {
  return (
    <>
      {items.map((h) => {
        const style = {
          left: `${h.x}%`,
          top: `${h.y}%`,
          width: `${h.w}%`,
          height: `${h.h}%`,
        };
        const cls = `royal-hot ${h.round ? "is-round" : ""}`;
        return h.external ? (
          <a
            key={h.label}
            href={h.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={h.label}
            className={cls}
            style={style}
          />
        ) : (
          <Link
            key={h.label}
            href={h.href}
            aria-label={h.label}
            className={cls}
            style={style}
          />
        );
      })}
    </>
  );
}

const PW = 1774;
const PH = 887;

/** A clickable area measured in pixels on a 1774 x 887 section picture. */
export function px(
  label: string,
  href: string,
  x: number,
  y: number,
  w: number,
  h: number,
  extra: Partial<Hot> = {},
): Hot {
  return {
    label,
    href,
    x: (x / PW) * 100,
    y: (y / PH) * 100,
    w: (w / PW) * 100,
    h: (h / PH) * 100,
    ...extra,
  };
}
