"use client";

import { useState, useActionState } from "react";
import Link from "next/link";
import { AlertCircle, CheckCircle2, Eye, EyeOff, Lock, Mail } from "lucide-react";
import { loginAdminAction, type LoginState } from "@/app/actions/admin-auth";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";

const initialState: LoginState = {};

const inputClass =
  "pl-11 h-12 rounded-full bg-[#FFFDF8] border-[#D5CCBB] text-[#30251F] placeholder:text-[#6B5A4A]/55 hover:border-[#B5945B] focus-visible:border-[#B5945B] focus-visible:ring-[#C6A778]/30";

export function LoginForm({ passwordWasReset = false }: { passwordWasReset?: boolean }) {
  const [state, formAction, isPending] = useActionState(loginAdminAction, initialState);
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div>
      <div className="text-center sm:text-left">
        <h1 className="font-bodoni italic text-4xl font-medium text-[#1C1712] leading-tight tracking-wide">
          Admin Sign In
        </h1>
        <p className="text-sm text-[#6B5A4A] mt-2 leading-relaxed">
          Manage products, banners, offers and inventory.
        </p>
      </div>

      <form action={formAction} className="mt-8 space-y-5">
        {passwordWasReset && !state?.error && (
          <div className="flex items-center gap-2 rounded-2xl border border-[#D5CCBB] bg-[#EFE9DC] px-4 py-3 text-xs text-[#30251F]">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#9E7D45]" />
            <span>Password updated. Sign in with your new password.</span>
          </div>
        )}

        {state?.error && (
          <Alert variant="destructive" className="animate-in fade-in-50 bg-red-50 border-red-200 text-red-900 rounded-2xl">
            <AlertCircle className="h-4 w-4 text-red-600" />
            <AlertTitle className="text-xs font-bold">Authentication Failed</AlertTitle>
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
              className={inputClass}
            />
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#9E7D45] pointer-events-none" />
          </div>
        </Field>

        <Field>
          <div className="flex items-center justify-between">
            <FieldLabel htmlFor="password" className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#30251F]">
              Password
            </FieldLabel>
            <Link
              href="/admin/forgot-password"
              className="text-xs text-[#9E7D45] hover:text-[#1C1712] underline-offset-4 hover:underline transition-colors"
            >
              Forgot password?
            </Link>
          </div>
          <div className="relative mt-1.5">
            <Input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              required
              placeholder="Enter your password"
              disabled={isPending}
              className={`${inputClass} pr-11`}
            />
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#9E7D45] pointer-events-none" />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              tabIndex={-1}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-[#6B5A4A] hover:text-[#1C1712] transition-colors"
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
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
              <span>Signing in...</span>
            </>
          ) : (
            <span>Sign In</span>
          )}
        </button>
      </form>
    </div>
  );
}
