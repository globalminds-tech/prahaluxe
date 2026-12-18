"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";
import { container } from "@/infrastructure/di/container";

const { adminAuth } = container;

export type ForgotPasswordState = { sent?: boolean; error?: string };
export type ResetPasswordState = { error?: string };

export async function requestPasswordResetAction(
  _prev: ForgotPasswordState,
  formData: FormData,
): Promise<ForgotPasswordState> {
  const parsed = z.string().email("Enter a valid email address").safeParse(formData.get("email"));
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Enter a valid email address" };
  }
  const email = parsed.data.trim().toLowerCase();

  // Same answer whether or not the address belongs to an admin, so it can't be probed.
  try {
    await adminAuth.requestPasswordReset(email, (await headers()).get("host"));
  } catch (err) {
    console.error("[admin-password] Failed to send reset email:", err);
    return { error: "We couldn't send the reset email. Please try again later." };
  }
  return { sent: true };
}

const ResetSchema = z
  .object({
    token: z.string().min(1),
    password: z.string().min(10, "Password must be at least 10 characters"),
    confirm: z.string(),
  })
  .refine((v) => v.password === v.confirm, { message: "Passwords do not match", path: ["confirm"] });

export async function resetPasswordAction(
  _prev: ResetPasswordState,
  formData: FormData,
): Promise<ResetPasswordState> {
  const parsed = ResetSchema.safeParse({
    token: formData.get("token"),
    password: formData.get("password"),
    confirm: formData.get("confirm"),
  });
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid input" };
  }

  const email = await adminAuth.verifyResetToken(parsed.data.token);
  if (!email) {
    return { error: "This reset link is invalid or has expired. Please request a new one." };
  }

  try {
    await adminAuth.setPassword(email, parsed.data.password);
  } catch (err) {
    console.error("[admin-password] Failed to save new password:", err);
    return { error: "We couldn't save your new password. Please try again." };
  }

  redirect("/admin/login?reset=1");
}
