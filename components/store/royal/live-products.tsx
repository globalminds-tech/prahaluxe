import Link from "next/link";
import { Fleuron } from "./ornaments";
import { Reveal } from "./reveal";
import {
  ProductCard,
  type StoreProductData,
} from "@/components/store/product-card";

/** True when any product tag contains the word, ignoring case, spaces and dashes ("New Arrival" matches "newarrival"). */
export function hasTag(p: StoreProductData, word: string): boolean {
  const w = word.replace(/[^a-z0-9]/gi, "").toLowerCase();
  return p.tags.some((t) =>
    t
      .replace(/[^a-z0-9]/gi, "")
      .toLowerCase()
      .includes(w),
  );
}

/** A titled row of live product cards straight from the store catalogue. */
export function LiveProducts({
  label,
  title,
  subtitle,
  products,
  href,
  cta,
}: {
  label: string;
  title: string;
  subtitle: string;
  products: StoreProductData[];
  href: string;
  cta: string;
}) {
  const items = products.slice(0, 8);
  return (
    <section aria-label={label} className="royal-live">
      <div className="royal-ptitle-flow">
        <h2 className="royal-title font-cinzel">{title}</h2>
        <Fleuron />
        <p className="royal-sub">{subtitle}</p>
      </div>
      {items.length > 0 ? (
        <Reveal className="royal-live-grid">
          {items.map((p) => (
            <div key={p.id} className="royal-live-item">
              <ProductCard product={p} />
            </div>
          ))}
        </Reveal>
      ) : null}
      <div className="royal-live-cta">
        <Link href={href} className="royal-btn royal-btn-sm">
          {cta}
        </Link>
      </div>
    </section>
  );
}
