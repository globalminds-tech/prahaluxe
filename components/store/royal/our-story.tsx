import { Fleuron } from "./ornaments";
import { StoryVideoCard } from "@/components/store/story-video-card";

/** Our Story: the founders' note beside the story video. */
export function OurStorySection() {
  return (
    <section aria-label="Our story" className="royal-live">
      <div className="royal-ptitle-flow">
        <h2 className="royal-title font-cinzel">Our Story</h2>
        <Fleuron />
        <p className="royal-sub">The Craft, The People, The Passion</p>
      </div>
      <div className="royal-story-grid">
        <div className="royal-story-copy">
          <p>
            PRAHA LUXE was founded by friends Smitha Rajesh and Sridevi Sriram,
            united by a passion for fashion, confidence and individuality.
            Combining experience in logistics, boutique management, marketing
            and education, they curate collections that celebrate style, culture
            and personal expression.
          </p>
          <p>
            Discover thoughtfully selected ethnic wear, western wear, kids&apos;
            collections, fashion jewellery, accessories and customised return
            gifts for special moments.
          </p>
        </div>
        <div className="royal-story-video">
          <StoryVideoCard />
        </div>
      </div>
    </section>
  );
}
