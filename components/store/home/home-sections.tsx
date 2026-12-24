import Link from "next/link";
import { DeferredSilk } from "../silk/DeferredSilk";
import {
  ArrowRight,
  Award,
  Headset,
  PackageOpen,
  ShieldCheck,
  Truck,
} from "lucide-react";
import type { Category } from "@/core/domain/entities/category";
import {
  ProductCard,
  type StoreProductData,
} from "@/components/store/product-card";
import { StoryVideo } from "./story-video";

/** Store promises. Each one matches the store's own policies. */
const PROMISES = [
  { label: "Trusted Delivery", href: "/policies?tab=shipping", Icon: Truck },
  { label: "Quality Assured", href: "/about", Icon: Award },
  {
    label: "Secure Payment",
    href: "/policies?tab=shipping",
    Icon: ShieldCheck,
  },
  {
    label: "Exchange Policy",
    href: "/policies?tab=returns",
    Icon: PackageOpen,
  },
  { label: "Customer Support", href: "/contact", Icon: Headset },
];

export function TrustBar() {
  return (
    <ul className="lux-trust" aria-label="Our promises">
      {PROMISES.map(({ label, href, Icon }) => (
        <li key={label}>
          <Link href={href}>
            <Icon aria-hidden="true" strokeWidth={1.4} />
            <span>{label}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function SectionTitle({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="lux-title">
      <h2 className="font-serif">{title}</h2>
      {subtitle && <p>{subtitle}</p>}
    </div>
  );
}

/** The arched outline of a category card, drawn in a 1 x 1 box so it fits any size. */
const ARCH =
  "M0 .27C0 .23 .02 .205 .07 .185L.44 .02C.48 .002 .52 .002 .56 .02L.93 .185C.98 .205 1 .23 1 .27V.93C1 .97 .97 1 .93 1H.07C.03 1 0 .97 0 .93Z";

const ORDER = ["saree", "kurta", "kid", "accessor", "gift"];
const rank = (name: string) => {
  const i = ORDER.findIndex((k) => name.toLowerCase().includes(k));
  return i === -1 ? ORDER.length : i;
};
const label = (name: string) => {
  const n = name.trim();
  if (/^saree$/i.test(n)) return "Sarees";
  return n.replace(/\b\w/g, (c) => c.toUpperCase());
};

export function CategoryGrid({ categories }: { categories: Category[] }) {
  const main = categories
    .filter((c) => !c.parentId)
    .sort((a, b) => rank(a.name) - rank(b.name))
    .slice(0, 5);
  if (main.length === 0) return null;

  return (
    <section aria-label="Shop by category" className="lux-ivory lux-block">
      <div className="lux-wrap">
        <SectionTitle
          title="Shop by Category"
          subtitle="Explore our curated collections"
        />
        <svg width="0" height="0" className="absolute" aria-hidden="true">
          <clipPath id="lux-arch" clipPathUnits="objectBoundingBox">
            <path d={ARCH} />
          </clipPath>
        </svg>
        <ul className="lux-cats">
          {main.map((c) => (
            <li key={c.id}>
              <Link
                href={`/collections?category=${encodeURIComponent(c.name)}`}
                className="lux-cat"
              >
                <span className="lux-cat-body">
                  <span className="lux-cat-art">
                    {c.imageUrl && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={c.imageUrl}
                        alt=""
                        loading="lazy"
                        // flat-lay photos sit lower in frame than model photos
                        style={
                          /kid|accessor|gift/i.test(c.name)
                            ? { objectPosition: "center 68%" }
                            : undefined
                        }
                      />
                    )}
                  </span>
                  <span className="lux-cat-name">
                    {label(c.name)} <ArrowRight aria-hidden="true" />
                  </span>
                </span>
                <svg
                  className="lux-cat-edge"
                  viewBox="0 0 1 1"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path d={ARCH} />
                </svg>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** New arrivals, on the black band. */
export function NewArrivals({ products }: { products: StoreProductData[] }) {
  return (
    <PhotoBand
      title="New Arrivals"
      href="/collections?tag=new_arrival"
      products={products}
    />
  );
}

/** Tall photo cards on the black band. */
function PhotoBand({
  title,
  href,
  products,
}: {
  title: string;
  href: string;
  products: StoreProductData[];
}) {
  const items = products.slice(0, 4);
  if (items.length === 0) return null;

  return (
    <section aria-label={title} className="lux-featured">
      {/* the curved gold edge, raised in the middle to carry the heading */}
      <svg
        className="lux-wave"
        viewBox="0 0 1000 40"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          className="lux-wave-fill"
          d="M0 0H1000V10C940 26 800 30 680 25C650 23 645 3 600 2H400C355 3 350 23 320 25C200 30 60 26 0 10Z"
        />
        <path
          className="lux-wave-edge"
          d="M0 10C60 26 200 30 320 25C350 23 355 3 400 2H600C645 3 650 23 680 25C800 30 940 26 1000 10"
        />
      </svg>
      <div className="lux-wrap">
        <SectionTitle title={title} />
        <ul className="lux-cols">
          {items.map((p) => (
            <li key={p.id}>
              <Link href={`/products/${p.slug}`} className="lux-col">
                {p.primaryImageUrl && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.primaryImageUrl} alt="" loading="lazy" />
                )}
                <span className="lux-col-text">
                  <strong className="font-serif">{p.name}</strong>
                  <span>
                    Shop Now <ArrowRight aria-hidden="true" />
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p style={{ marginTop: 18, textAlign: "center" }}>
          <Link href={href} style={{ color: "#f5efe3" }}>
            View All
          </Link>
        </p>
      </div>
    </section>
  );
}

/** One row for a product tag chosen in admin. */
export function TagSection({
  title,
  tag,
  products,
}: {
  title: string;
  tag: string;
  products: StoreProductData[];
}) {
  const href = `/collections?tag=${encodeURIComponent(tag)}`;
  if (tag.replace(/[^a-z0-9]/gi, "").toLowerCase() === "bestseller") {
    return <PhotoBand title={title} href={href} products={products} />;
  }

  return (
    <section aria-label={title} className="lux-ivory lux-block">
      <div className="lux-wrap">
        <div className="lux-head-row">
          <SectionTitle title={title} />
          <Link href={href} className="lux-viewall">
            View All <ArrowRight aria-hidden="true" />
          </Link>
        </div>
        <ul className="lux-products">
          {products.slice(0, 4).map((p) => (
            <li key={p.id} className="lux-card">
              <ProductCard product={p} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function OurStory() {
  return (
    <section aria-label="Our story" className="lux-story">
      <div className="lux-story-copy">
        <h2 className="font-serif">Our Story</h2>
        <p>
          Praha Luxe brings together traditional craftsmanship and modern
          elegance, curated for every special moment.
        </p>
        <Link href="/about" className="lux-btn lux-btn-line">
          Discover More <ArrowRight aria-hidden="true" />
        </Link>
      </div>
      <StoryVideo />
    </section>
  );
}

const cat = (c: string) => `/collections?category=${encodeURIComponent(c)}`;

const FOOTER = [
  {
    title: "Shop",
    links: [
      ["Sarees", cat("Saree")],
      ["Kurtas", cat("kurtas")],
      ["Kids Wear", cat("Kids wear")],
      ["Accessories", cat("Accessories")],
      ["Gifts", cat("Gifts")],
    ],
  },
  {
    title: "Quick Links",
    links: [
      ["Home", "/"],
      ["About Us", "/about"],
      ["Contact Us", "/contact"],
    ],
  },
  {
    title: "Customer Care",
    links: [
      ["Returns & Refunds", "/policies?tab=returns"],
      ["Shipping Info", "/policies?tab=shipping"],
      ["FAQs", "/contact"],
    ],
  },
];

export function HomeFooter() {
  return (
    <footer aria-label="Praha Luxe footer" className="lux-black lux-foot">
      {/* moving black silk behind the footer */}
      <div className="lux-foot-silk" aria-hidden="true">
        <DeferredSilk color="#000000" intro={false} />
      </div>
      <div className="lux-wrap lux-foot-grid">
        <Link href="/" className="lux-foot-logo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/praha-luxe-logo.png" alt="Praha Luxe" loading="lazy" />
        </Link>
        {FOOTER.map((col) => (
          <nav key={col.title} aria-label={col.title} className="lux-foot-col">
            <h3>{col.title}</h3>
            <ul>
              {col.links.map(([text, href]) => (
                <li key={text}>
                  <Link href={href}>{text}</Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
        <div className="lux-foot-col">
          <h3>Stay Connected</h3>
          <div className="lux-social">
            <a
              href="https://www.instagram.com/prahaluxe.official"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.3" cy="6.7" r="0.6" />
              </svg>
            </a>
            <a
              href="https://www.facebook.com/share/1Fi5R5ApjZ/?mibextid=wwXIfr"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.6-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.4H8.2v3h2.5V21h2.8Z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
      <div className="lux-wrap lux-foot-base">
        <span>© 2026 Praha Luxe General Trading LLC. All rights reserved.</span>
        <span>
          <Link href="/policies?tab=disclaimers">Terms &amp; Conditions</Link>
          <Link href="/policies?tab=disclaimers">Privacy Policy</Link>
        </span>
      </div>
    </footer>
  );
}
