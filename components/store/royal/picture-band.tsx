import { Reveal } from "./reveal";
import { Hotspots, type Hot } from "./hotspot";
import { Fleuron } from "./ornaments";

/** Live section heading laid over the cleaned picture: centre x and top y are % of the picture. */
export function BandTitle({
  title,
  subtitle,
  x = 50,
  y = 9,
}: {
  title: string;
  subtitle?: string;
  x?: number;
  y?: number;
}) {
  return (
    <div className="royal-ptitle" style={{ left: `${x}%`, top: `${y}%` }}>
      <h2 className="royal-title font-cinzel">{title}</h2>
      <Fleuron />
      {subtitle ? <p className="royal-sub">{subtitle}</p> : null}
    </div>
  );
}

/** A full-width section picture (1774 x 887) with live links laid over its buttons and cards. */
export function PictureBand({
  src,
  alt,
  label,
  hot,
  title,
  subtitle,
  titleX,
  titleY,
}: {
  src: string;
  alt: string;
  label: string;
  hot: Hot[];
  title: string;
  subtitle?: string;
  titleX?: number;
  titleY?: number;
}) {
  return (
    <div className="royal-hscroll">
      <section aria-label={label} className="royal-band">
        <Reveal className="royal-band-reveal">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={alt}
            className="royal-band-img"
            width={1774}
            height={887}
            loading="lazy"
          />
          <BandTitle title={title} subtitle={subtitle} x={titleX} y={titleY} />
          <Hotspots items={hot} />
        </Reveal>
      </section>
    </div>
  );
}
