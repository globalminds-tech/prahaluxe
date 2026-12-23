import Silk from "../silk/Silk";
import Link from "next/link";

const InstagramIcon = () => (
  <svg
    viewBox="0 0 24 24"
    className="h-5 w-5"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    aria-hidden="true"
  >
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
  </svg>
);
const FacebookIcon = () => (
  <svg
    viewBox="0 0 24 24"
    className="h-5 w-5"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.6-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H8v3h2.5V21h3Z" />
  </svg>
);

const cat = (c: string) => `/collections?category=${encodeURIComponent(c)}`;

const COLUMNS: { title: string; links: [string, string][] }[] = [
  {
    title: "Shop",
    links: [
      ["Women", cat("Women")],
      ["Kids", cat("Kids wear")],
      ["Jewellery", cat("Accessories")],
      ["Accessories", cat("Accessories")],
      ["Gifts", cat("Gifts")],
    ],
  },
  {
    title: "About",
    links: [
      ["Our Story", "/about"],
      ["Collections", "/collections"],
      ["Store Locator", "/contact"],
      ["Contact Us", "/contact"],
    ],
  },
  {
    title: "Help",
    links: [
      ["Returns & Refunds", "/policies?tab=returns"],
      ["Shipping Info", "/policies?tab=shipping"],
      ["Cancellation", "/policies?tab=cancellation"],
      ["FAQs", "/contact"],
    ],
  },
  {
    title: "Policies",
    links: [
      ["Terms & Conditions", "/policies?tab=disclaimers"],
      ["Privacy Policy", "/policies?tab=disclaimers"],
      ["Return Policy", "/policies?tab=returns"],
      ["Shipping Policy", "/policies?tab=shipping"],
    ],
  },
];

/** Compact closing panel: logo, four link columns, social icons and the copyright line. */
export function RoyalFooter() {
  return (
    <footer aria-label="Praha Luxe footer" className="royal-foot">
      {/* moving silk behind the footer */}
      <div className="royal-foot-silk" aria-hidden="true">
        <Silk color="#000000" intro={false} />
      </div>
      <i className="royal-foot-corner royal-foot-corner-l" />
      <i className="royal-foot-corner royal-foot-corner-r" />
      <div className="royal-foot-grid">
        <Link
          href="/"
          className="royal-foot-brand"
          aria-label="Praha Luxe home"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/royal/logo.webp"
            alt="Praha Luxe"
            width={902}
            height={828}
          />
        </Link>
        {COLUMNS.map((col) => (
          <nav
            key={col.title}
            aria-label={col.title}
            className="royal-foot-col"
          >
            <h3>{col.title}</h3>
            <ul>
              {col.links.map(([label, href]) => (
                <li key={label}>
                  <Link href={href}>{label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
        <div className="royal-foot-col royal-foot-social">
          <h3>Follow Us</h3>
          <div>
            <a
              href="https://www.instagram.com/prahaluxe.official"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <InstagramIcon />
            </a>
            <a
              href="https://www.facebook.com/share/1Fi5R5ApjZ/?mibextid=wwXIfr"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
            >
              <FacebookIcon />
            </a>
          </div>
        </div>
      </div>
      <p className="royal-foot-copy">
        <span>© 2026 Praha Luxe General Trading LLC. All rights reserved.</span>
      </p>
    </footer>
  );
}
