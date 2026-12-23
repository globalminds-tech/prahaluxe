import Link from "next/link";
import type { Category } from "@/core/domain/entities/category";
import { Reveal } from "./reveal";

/** Shop by Category: title on the left, one slanted card per main category. */
export function RoyalCategories({ categories }: { categories: Category[] }) {
  const main = categories.filter((c) => !c.parentId).slice(0, 6);
  if (main.length === 0) return null;

  return (
    <section
      aria-label="Shop by category"
      className="royal-section royal-damask cat-band"
    >
      <Reveal>
        <h2 className="cat-title font-cinzel">
          Shop by <br />
          Category
        </h2>
      </Reveal>
      <ul className="cat-row">
        {main.map((c, i) => (
          <Reveal as="li" key={c.id} delay={i * 90}>
            <Link
              href={`/collections?category=${encodeURIComponent(c.name)}`}
              className="cat-card"
            >
              {c.imageUrl && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={c.imageUrl} alt={c.name} loading="lazy" />
              )}
              <span className="cat-label">
                <span>
                  {c.name} <span aria-hidden="true">→</span>
                </span>
              </span>
            </Link>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
