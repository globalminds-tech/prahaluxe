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

/** Only a Zoho Analytics address is ever framed. */
function zohoAnalyticsUrl(value: string | undefined): string | null {
  if (!value || !URL.canParse(value)) return null;
  const url = new URL(value);
  const isZoho = /^analytics\.zoho\.(in|com|eu|com\.au|jp|sa|com\.cn)$/.test(url.hostname);
  return url.protocol === "https:" && isZoho ? url.href : null;
}

export default async function AdminAnalyticsPage() {
  await connection();
  const session = await container.adminAuth.getCurrentSession();
  if (session?.hideZohoBooks) notFound();

  const src = zohoAnalyticsUrl(container.getZohoAnalyticsEmbedUrl());

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-serif text-2xl font-bold text-[#1C1712]">Analytics</h1>
        {src && (
          <a
            href={src}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm text-[#30251F]/80 hover:text-[#1C1712]"
          >
            Open in Zoho Analytics
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        )}
      </div>

      {src ? (
        <>
          <p className="text-sm text-[#30251F]/70">
            If the dashboard stays blank, sign in to Zoho in this browser, or use the link above.
          </p>
          <iframe
            src={src}
            title="Zoho Analytics dashboard"
            className="w-full h-[75vh] min-h-[520px] rounded-xl border border-[#D5CCBB] bg-white"
          />
        </>
      ) : (
        <div className="rounded-xl border border-[#D5CCBB] bg-[#FFFCF5] p-6 text-sm text-[#30251F] space-y-3">
          <p className="font-semibold">The dashboard is not connected yet.</p>
          <ol className="list-decimal pl-5 space-y-1">
            <li>In Zoho Analytics, add the Zoho Books connector and open your dashboard.</li>
            <li>Choose Publish, then Embed, and copy the address that requires a login.</li>
            <li>
              Set it as <code className="font-mono">ZOHO_ANALYTICS_EMBED_URL</code> and restart or redeploy the site.
            </li>
          </ol>
        </div>
      )}
    </section>
  );
}
