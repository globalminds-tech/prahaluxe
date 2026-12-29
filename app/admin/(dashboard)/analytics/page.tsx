import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { ExternalLink } from "lucide-react";
import { container } from "@/infrastructure/di/container";

export const instant = false;

export const metadata: Metadata = {
  title: "Analytics — Praha Luxe Console",
  robots: { index: false, follow: false },
};

/** Only a Zoho Analytics address is ever shown. */
function zohoAnalyticsUrl(value: string | undefined): string | null {
  if (!value || !URL.canParse(value)) return null;
  const url = new URL(value);
  const isZoho = /^analytics\.zoho\.(in|com|eu|com\.au|jp|sa|com\.cn)$/.test(url.hostname);
  return url.protocol === "https:" && isZoho ? url.href : null;
}

/**
 * A Private Link carries its key after the view number, and opens without a Zoho sign-in, so it can be
 * framed. A sign-in address cannot (the Zoho session does not reach a frame), so it gets a button.
 */
function isPrivateLink(href: string): boolean {
  return /^\/open-view\/\d+\/[^/]+\/?$/.test(new URL(href).pathname);
}

export default async function AdminAnalyticsPage() {
  await connection();
  const session = await container.adminAuth.getCurrentSession();
  if (session?.hideZohoBooks) notFound();

  const src = zohoAnalyticsUrl(container.getZohoAnalyticsEmbedUrl());

  return (
    <section className="space-y-4">
      <h1 className="font-serif text-2xl font-bold text-[#1C1712]">Analytics</h1>

      {src && isPrivateLink(src) ? (
        // no-referrer: the console's address is not sent to Zoho
        <iframe
          src={src}
          title="Zoho Analytics dashboard"
          referrerPolicy="no-referrer"
          className="w-full h-[75vh] min-h-[520px] rounded-xl border border-[#D5CCBB] bg-white"
        />
      ) : src ? (
        <div className="rounded-xl border border-[#D5CCBB] bg-[#FFFCF5] p-6 text-sm text-[#30251F] space-y-4">
          <p>
            The sales dashboard opens in Zoho Analytics, in a new tab. Zoho asks you to sign in, and only people the
            view is shared with can see it.
          </p>
          <a
            href={src}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-[#111111] px-4 py-2.5 font-medium text-white hover:bg-[#111111]/85"
          >
            Open dashboard
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      ) : (
        <div className="rounded-xl border border-[#D5CCBB] bg-[#FFFCF5] p-6 text-sm text-[#30251F] space-y-3">
          <p className="font-semibold">The dashboard is not connected yet.</p>
          <ol className="list-decimal pl-5 space-y-1">
            <li>In Zoho Analytics, add the Zoho Books connector and open your dashboard.</li>
            <li>
              Choose Publish, then Private Link, to show it on this page (keep that link secret). A sign-in address
              gives a button that opens it in Zoho.
            </li>
            <li>
              Set it as <code className="font-mono">ZOHO_ANALYTICS_EMBED_URL</code> and restart or redeploy the site.
            </li>
          </ol>
        </div>
      )}
    </section>
  );
}
