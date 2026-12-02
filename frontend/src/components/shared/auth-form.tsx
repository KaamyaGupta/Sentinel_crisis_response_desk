"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/forms";
import { ErrorState } from "@/components/ui/states";
import { useToast } from "@/components/ui/toast";
import { ApiError, login, signup } from "@/lib/api";
import { getSafeRedirectPath, getValidToken, saveSession } from "@/lib/auth";

type AuthMode = "login" | "register";

type FieldErrors = {
  name?: string;
  email?: string;
  password?: string;
};

export function AuthForm({ mode }: { mode: AuthMode }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const toast = useToast();

  const nextParam = searchParams.get("next");
  const expiredParam = searchParams.get("expired");
  const redirectTarget = getSafeRedirectPath(nextParam, "/response/dashboard");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (getValidToken()) {
      router.replace(redirectTarget);
    }
  }, [redirectTarget, router]);

  function validate(): FieldErrors {
    const errors: FieldErrors = {};
    if (mode === "register" && !name.trim()) {
      errors.name = "Full name is required.";
    }
    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      errors.email = "Email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      errors.email = "Enter a valid email address.";
    }
    if (!password) {
      errors.password = "Password is required.";
    } else if (mode === "register" && password.length < 6) {
      errors.password = "Password must be at least 6 characters.";
    }
    return errors;
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError(null);

    const errors = validate();
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setSubmitting(true);
    try {
      const response =
        mode === "login"
          ? await login({ email: email.trim(), password })
          : await signup({ name: name.trim(), email: email.trim(), password });

      saveSession(response.token, response.user);
      toast(
        mode === "login" ? "Signed in successfully." : "Account created. Welcome.",
        "success",
      );
      router.replace(redirectTarget);
    } catch (error) {
      if (error instanceof ApiError) {
        setFormError(error.message);
      } else {
        setFormError(
          "Could not reach the authentication service. Confirm auth-service is running and CORS allows this origin.",
        );
      }
    } finally {
      setSubmitting(false);
    }
  }

  const alternateHref =
    mode === "login"
      ? nextParam
        ? `/register?next=${encodeURIComponent(nextParam)}`
        : "/register"
      : nextParam
        ? `/login?next=${encodeURIComponent(nextParam)}`
        : "/login";

  return (
    <Card className="p-6 sm:p-8">
      <div className="mb-6 flex items-center gap-3">
        <span className="grid size-10 place-items-center rounded-lg bg-teal-soft text-teal-deep">
          <ShieldCheck className="size-5" aria-hidden />
        </span>
        <div>
          <h2 className="text-xl font-semibold text-navy">
            {mode === "login" ? "Sign in to your account" : "Create your account"}
          </h2>
          <p className="text-sm text-ink-soft">
            {mode === "login"
              ? "Use your registered email and password."
              : "Register to report incidents and coordinate assistance."}
          </p>
        </div>
      </div>

      {expiredParam === "1" && mode === "login" ? (
        <div
          role="status"
          className="mb-5 rounded-lg border border-amber/40 bg-amber-soft/60 px-4 py-3 text-sm text-navy"
        >
          Your session has expired. Please sign in again to continue.
        </div>
      ) : null}

      {formError ? (
        <div className="mb-5">
          <ErrorState
            title={mode === "login" ? "Sign-in unsuccessful" : "Registration unsuccessful"}
            message={formError}
          />
        </div>
      ) : null}

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {mode === "register" ? (
          <Input
            label="Full name"
            type="text"
            autoComplete="name"
            placeholder="Jane Coordinator"
            value={name}
            onChange={(event) => setName(event.target.value)}
            error={fieldErrors.name}
            required
          />
        ) : null}

        <Input
          label="Email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          error={fieldErrors.email}
          required
        />

        <Input
          label="Password"
          type="password"
          autoComplete={mode === "login" ? "current-password" : "new-password"}
          placeholder={mode === "register" ? "Minimum 6 characters" : "Enter your password"}
          hint={mode === "register" ? "Must be at least 6 characters." : undefined}
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          error={fieldErrors.password}
          required
        />

        <Button type="submit" size="lg" className="w-full" disabled={submitting}>
          {submitting
            ? mode === "login"
              ? "Signing in…"
              : "Creating account…"
            : mode === "login"
              ? "Sign in"
              : "Create account"}
        </Button>
      </form>

      <div className="mt-6 border-t border-line pt-4 text-sm text-ink-soft">
        {mode === "login" ? (
          <p>
            Need an account?{" "}
            <Link href={alternateHref} className="font-medium text-teal-deep hover:underline">
              Create one
            </Link>
          </p>
        ) : (
          <p>
            Already registered?{" "}
            <Link href={alternateHref} className="font-medium text-teal-deep hover:underline">
              Sign in
            </Link>
          </p>
        )}
      </div>
    </Card>
  );
}
