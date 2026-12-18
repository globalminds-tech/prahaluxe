import type { Metadata } from "next";
import { connection } from "next/server";
import { AuthShell } from "./auth-shell";
import { LoginForm } from "./login-form";

export const instant = false;

export const metadata: Metadata = {
  title: "Super Admin Sign In · Praha Luxe",
  description: "Sign in to access Praha Luxe administrative console.",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ reset?: string }>;
}) {
  await connection();
  const { reset } = await searchParams;
  return (
    <AuthShell>
      <LoginForm passwordWasReset={reset === "1"} />
    </AuthShell>
  );
}
