import Link from "next/link";
import type { StoreProductData } from "@/components/store/product-card";
import { Reveal } from "./reveal";
import { Fleuron, RoyalTitle } from "./ornaments";

/** Featured Collections: spotlit gold frames with the product photo and name. */
export function RoyalFeatured({
  products,
  href = "/collections?tag=featured",
}: {
  products: StoreProductData[];
  href?: string;
}) {
  const list = products.slice(0, 5);
  if (list.length === 0) return null;

  return (
    <section aria-label="Featured collections" className="royal-section">
      <Reveal>
        <RoyalTitle>Featured Collections</RoyalTitle>
      </Reveal>
      <ul className="royal-grid">
        {list.map((p, i) => (
          <Reveal as="li" key={p.id} delay={i * 90}>
            <Link
              href={`/products/${p.slug}`}
              className="royal-frame royal-feat"
            >
              <Fleuron className="royal-feat-top" />
              <i className="royal-spot" />
              <span className="royal-feat-art">
                {p.primaryImageUrl && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.primaryImageUrl} alt={p.name} loading="lazy" />
                )}
              </span>
              <span className="royal-cap">{p.name}</span>
              <Fleuron className="royal-feat-bottom" />
            </Link>
          </Reveal>
        ))}
      </ul>
      <Reveal className="royal-more">
        <Link href={href}>View All</Link>
      </Reveal>
    </section>
  );
}
