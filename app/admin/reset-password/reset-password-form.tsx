"use client";

import { useActionState, useState } from "react";
import { AlertCircle, Eye, EyeOff, Lock } from "lucide-react";
import { resetPasswordAction, type ResetPasswordState } from "@/app/actions/admin-password";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";

const initialState: ResetPasswordState = {};

const inputClass =
  "pl-11 pr-11 h-12 rounded-full bg-[#FFFDF8] border-[#D5CCBB] text-[#30251F] placeholder:text-[#6B5A4A]/55 hover:border-[#B5945B] focus-visible:border-[#B5945B] focus-visible:ring-[#C6A778]/30";

export function ResetPasswordForm({ token, email }: { token: string; email: string }) {
  const [state, formAction, isPending] = useActionState(resetPasswordAction, initialState);
  const [show, setShow] = useState(false);

  return (
    <div>
      <div className="text-center sm:text-left">
        <h1 className="font-bodoni italic text-4xl font-medium text-[#1C1712] leading-tight tracking-wide">
          Set New Password
        </h1>
        <p className="text-sm text-[#6B5A4A] mt-2 leading-relaxed">
          Choose a new password for <span className="font-medium text-[#30251F]">{email}</span>.
        </p>
      </div>

      <form action={formAction} className="mt-8 space-y-5">
        <input type="hidden" name="token" value={token} />

        {state.error && (
          <Alert variant="destructive" className="bg-red-50 border-red-200 text-red-900 rounded-2xl">
            <AlertCircle className="h-4 w-4 text-red-600" />
            <AlertDescription className="text-xs text-red-700">{state.error}</AlertDescription>
          </Alert>
        )}

        {(["password", "confirm"] as const).map((name) => (
          <Field key={name}>
            <FieldLabel htmlFor={name} className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#30251F]">
              {name === "password" ? "New password" : "Confirm password"}
            </FieldLabel>
            <div className="relative mt-1.5">
              <Input
                id={name}
                name={name}
                type={show ? "text" : "password"}
                autoComplete="new-password"
                required
                minLength={10}
                placeholder={name === "password" ? "At least 10 characters" : "Repeat the password"}
                disabled={isPending}
                className={inputClass}
              />
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#9E7D45] pointer-events-none" />
              {name === "password" && (
                <button
                  type="button"
                  onClick={() => setShow(!show)}
                  tabIndex={-1}
                  aria-label={show ? "Hide password" : "Show password"}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#6B5A4A] hover:text-[#1C1712] transition-colors"
                >
                  {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              )}
            </div>
          </Field>
        ))}

        <button
          type="submit"
          disabled={isPending}
          className="w-full h-12 rounded-full bg-[#C6A778] hover:bg-[#B5945B] text-[#1C1712] font-semibold text-sm tracking-wide shadow-xs transition-all active:scale-[0.99] cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed inline-flex items-center justify-center gap-2"
        >
          {isPending ? (
            <>
              <Spinner className="h-4 w-4" />
              <span>Saving...</span>
            </>
          ) : (
            <span>Update password</span>
          )}
        </button>
      </form>
    </div>
  );
}
