"use client";

import { useActionState } from "react";
import Link from "next/link";
import { AlertCircle, ArrowLeft, Mail, MailCheck } from "lucide-react";
import { requestPasswordResetAction, type ForgotPasswordState } from "@/app/actions/admin-password";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";

const initialState: ForgotPasswordState = {};

export function ForgotPasswordForm() {
  const [state, formAction, isPending] = useActionState(requestPasswordResetAction, initialState);

  return (
    <div>
      <div className="text-center sm:text-left">
        <h1 className="font-bodoni italic text-4xl font-medium text-[#1C1712] leading-tight tracking-wide">
          Forgot Password
        </h1>
        <p className="text-sm text-[#6B5A4A] mt-2 leading-relaxed">
          Enter your admin email and we&apos;ll send you a link to set a new password.
        </p>
      </div>

      {state.sent ? (
        <div className="mt-8 rounded-2xl border border-[#D5CCBB] bg-[#EFE9DC] p-5 text-sm text-[#30251F] leading-relaxed">
          <MailCheck className="h-5 w-5 text-[#9E7D45] mb-2" />
          If that email belongs to an admin account, a reset link is on its way. It is valid for
          30 minutes. Check your spam folder if you don&apos;t see it.
        </div>
      ) : (
        <form action={formAction} className="mt-8 space-y-5">
          {state.error && (
            <Alert variant="destructive" className="bg-red-50 border-red-200 text-red-900 rounded-2xl">
              <AlertCircle className="h-4 w-4 text-red-600" />
              <AlertDescription className="text-xs text-red-700">{state.error}</AlertDescription>
            </Alert>
          )}

          <Field>
            <FieldLabel htmlFor="email" className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#30251F]">
              Email address
            </FieldLabel>
            <div className="relative mt-1.5">
              <Input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                placeholder="Enter your admin email"
                disabled={isPending}
                className="pl-11 h-12 rounded-full bg-[#FFFDF8] border-[#D5CCBB] text-[#30251F] placeholder:text-[#6B5A4A]/55 hover:border-[#B5945B] focus-visible:border-[#B5945B] focus-visible:ring-[#C6A778]/30"
              />
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#9E7D45] pointer-events-none" />
            </div>
          </Field>

          <button
            type="submit"
            disabled={isPending}
            className="w-full h-12 rounded-full bg-[#C6A778] hover:bg-[#B5945B] text-[#1C1712] font-semibold text-sm tracking-wide shadow-xs transition-all active:scale-[0.99] cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed inline-flex items-center justify-center gap-2"
          >
            {isPending ? (
              <>
                <Spinner className="h-4 w-4" />
                <span>Sending...</span>
              </>
            ) : (
              <span>Send reset link</span>
            )}
          </button>
        </form>
      )}

      <Link
        href="/admin/login"
        className="mt-6 inline-flex items-center gap-1.5 text-xs text-[#9E7D45] hover:text-[#1C1712] transition-colors"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Back to sign in</span>
      </Link>
    </div>
  );
}
