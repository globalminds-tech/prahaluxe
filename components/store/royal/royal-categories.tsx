import Link from "next/link";
import type { Category } from "@/core/domain/entities/category";
import { Reveal } from "./reveal";
import { RoyalTitle } from "./ornaments";

/** Shop by Category: one gold-framed card per main category, on the paisley panel. */
export function RoyalCategories({ categories }: { categories: Category[] }) {
  const main = categories.filter((c) => !c.parentId).slice(0, 5);
  if (main.length === 0) return null;

  return (
    <section
      aria-label="Shop by category"
      className="royal-section royal-damask"
    >
      <Reveal>
        <RoyalTitle>Shop by Category</RoyalTitle>
      </Reveal>
      <ul className="royal-grid">
        {main.map((c, i) => {
          return (
            <Reveal as="li" key={c.id} delay={i * 90}>
              <Link
                href={`/collections?category=${encodeURIComponent(c.name)}`}
                className="royal-frame royal-cat"
              >
                <span className="royal-feat-art">
                  {c.imageUrl && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={c.imageUrl} alt={c.name} loading="lazy" />
                  )}
                </span>
                <span className="royal-cap">{c.name}</span>
              </Link>
            </Reveal>
          );
        })}
      </ul>
    </section>
  );
}
