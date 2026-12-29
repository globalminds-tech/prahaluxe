import type { Metadata, Viewport } from "next";
import { GoldCursor } from "@/components/store/gold-cursor";
import { Bodoni_Moda, Cinzel, Cormorant_Garamond, Geist_Mono, Great_Vibes, Inter } from "next/font/google";
import { ThemeProvider } from "@/components/shared/theme-provider";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import "./globals.css";
import "@/components/store/home/home-luxe.css";

const inter = Inter({ variable: "--font-sans", subsets: ["latin"] });
const bodoni = Bodoni_Moda({
  variable: "--font-bodoni",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});
const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});
const cormorant = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});
const greatVibes = Great_Vibes({
  variable: "--font-great-vibes",
  subsets: ["latin"],
  weight: "400",
});
const geistMono = Geist_Mono({ variable: "--font-mono", subsets: ["latin"] });

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Praha Luxe — Pure Sarees, Timeless Stories",
    template: "%s · Praha Luxe",
  },
  description:
    "Explore Praha Luxe's curated collection of exquisite sarees that blend tradition, elegance, and modern grace. Delivered across India.",
  openGraph: { type: "website", siteName: "Praha Luxe", locale: "en_IN" },
  robots: { index: true, follow: true },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf6ee" },
    { media: "(prefers-color-scheme: dark)", color: "#faf6ee" },
  ],
};

// The opening curtain plays every time the home page is loaded afresh (not when moving to it from another page).
const introScript = `(function(){var d=document.documentElement;
function done(){d.setAttribute("data-intro-done","");d.removeAttribute("data-logo-flying")}
// a reload would otherwise come back scrolled down, with the curtains opening on the footer
if(location.pathname==="/"){history.scrollRestoration="manual";scrollTo(0,0);addEventListener("pagehide",function(){history.scrollRestoration="manual"})}
if(location.pathname!=="/")done();else setTimeout(done,15000)})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${bodoni.variable} ${cinzel.variable} ${cormorant.variable} ${greatVibes.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
        <ThemeProvider attribute="class" defaultTheme="light" forcedTheme="light" enableSystem={false} disableTransitionOnChange>
          <TooltipProvider>{children}</TooltipProvider>
          <Toaster richColors position="top-center" />
          <GoldCursor />
        </ThemeProvider>
      </body>
    </html>
  );
}
