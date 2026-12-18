import type { Metadata } from "next";
import { connection } from "next/server";
import { AuthShell } from "../login/auth-shell";
import { ForgotPasswordForm } from "./forgot-password-form";

export const instant = false;

export const metadata: Metadata = {
  title: "Forgot Password · Praha Luxe Admin",
  robots: { index: false, follow: false },
};

export default async function ForgotPasswordPage() {
  await connection();
  return (
    <AuthShell>
      <ForgotPasswordForm />
    </AuthShell>
  );
}
