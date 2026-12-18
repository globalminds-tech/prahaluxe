import type { Metadata } from "next";
import { connection } from "next/server";
import Link from "next/link";
import { container } from "@/infrastructure/di/container";
import { AuthShell } from "../login/auth-shell";
import { ResetPasswordForm } from "./reset-password-form";

export const instant = false;

export const metadata: Metadata = {
  title: "Reset Password · Praha Luxe Admin",
  robots: { index: false, follow: false },
};

export default async function ResetPasswordPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  await connection();
  const { token } = await searchParams;
  const email = token ? await container.adminAuth.verifyResetToken(token) : null;

  return (
    <AuthShell>
      {email && token ? (
        <ResetPasswordForm token={token} email={email} />
      ) : (
        <div>
          <h1 className="font-bodoni italic text-4xl font-medium text-[#1C1712] leading-tight tracking-wide">
            Link expired
          </h1>
          <p className="text-sm text-[#6B5A4A] mt-2 leading-relaxed">
            This reset link is invalid, has expired, or was already used.
          </p>
          <Link
            href="/admin/forgot-password"
            className="mt-8 w-full h-12 rounded-full bg-[#C6A778] hover:bg-[#B5945B] text-[#1C1712] font-semibold text-sm tracking-wide inline-flex items-center justify-center transition-colors"
          >
            Request a new link
          </Link>
        </div>
      )}
    </AuthShell>
  );
}
