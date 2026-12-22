import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import type { StoreProductData } from "@/components/store/product-card";
import { Reveal } from "./reveal";
import { RoyalTitle } from "./ornaments";

/** New Arrivals: framed cards with a gold "New" tag and a bag button under each. */
export function RoyalArrivals({ products }: { products: StoreProductData[] }) {
  const list = products.slice(0, 5);
  if (list.length === 0) return null;

  return (
    <section aria-label="New arrivals" className="royal-section">
      <Reveal>
        <RoyalTitle>New Arrivals</RoyalTitle>
      </Reveal>
      <ul className="royal-grid">
        {list.map((p, i) => (
          <Reveal as="li" key={p.id} delay={i * 90} className="royal-arrival">
            <Link
              href={`/products/${p.slug}`}
              className="royal-frame royal-feat"
            >
              <span className="royal-newtag">New</span>
              <span className="royal-feat-art">
                {p.primaryImageUrl && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.primaryImageUrl} alt={p.name} loading="lazy" />
                )}
              </span>
              <span className="royal-cap">{p.name}</span>
            </Link>
            <Link
              href={`/products/${p.slug}`}
              aria-label={`View ${p.name}`}
              className="royal-bag"
            >
              <ShoppingBag className="h-5 w-5" strokeWidth={1.5} />
            </Link>
          </Reveal>
        ))}
      </ul>
      <Reveal className="royal-more">
        <Link href="/collections?tag=new_arrival">View All</Link>
      </Reveal>
    </section>
  );
}
