import { Reveal } from "./reveal";
import { Hotspots } from "./hotspot";
import { BandTitle } from "./picture-band";

/** Customer Experiences picture band, with a live Discover More button. */
export function RoyalExperiences() {
  return (
    <div className="royal-hscroll">
      <section aria-label="Customer experiences" className="royal-band">
        <Reveal className="royal-band-reveal">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/royal/experiences.webp"
            alt="Customer experiences: five stars. Excellent quality and beautiful designs, said Priya R."
            className="royal-band-img"
            width={1774}
            height={887}
            loading="lazy"
          />
          <BandTitle title="Customer Experiences" y={11.5} />
          <Hotspots
            items={[
              {
                label: "Discover More",
                href: "#client-stories",
                x: 38,
                y: 75.2,
                w: 24,
                h: 9.8,
              },
            ]}
          />
        </Reveal>
      </section>
    </div>
  );
}
