"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { LoadingState } from "@/components/ui/states";
import { fetchProfile, isUnauthorized } from "@/lib/api";
import {
  AUTH_CHANGE_EVENT,
  clearSession,
  getToken,
  getValidToken,
  saveSession,
  UNAUTHORIZED_EVENT,
} from "@/lib/auth";

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    let active = true;

    function redirectToLogin(expired: boolean) {
      if (!active) return;
      setAuthorized(false);
      const query = new URLSearchParams({ next: pathname || "/response/dashboard" });
      if (expired) query.set("expired", "1");
      router.replace(`/login?${query.toString()}`);
    }

    function evaluateSession(expiredOverride = false) {
      const hadRawToken = Boolean(getToken());
      const validToken = getValidToken();

      if (!validToken) {
        redirectToLogin(expiredOverride || hadRawToken);
        return null;
      }

      if (active) setAuthorized(true);
      return validToken;
    }

    const token = evaluateSession();

    if (token) {
      fetchProfile(token)
        .then((res) => {
          if (active && res.user) {
            saveSession(token, res.user);
          }
        })
        .catch((error) => {
          if (isUnauthorized(error)) {
            clearSession();
            redirectToLogin(true);
          }
        });
    }

    const onUnauthorized = () => redirectToLogin(true);
    const onAuthChange = () => {
      if (!getValidToken()) redirectToLogin(false);
    };
    const onStorage = () => evaluateSession();
    const timer = window.setInterval(() => {
      evaluateSession();
    }, 30_000);

    window.addEventListener(UNAUTHORIZED_EVENT, onUnauthorized);
    window.addEventListener(AUTH_CHANGE_EVENT, onAuthChange);
    window.addEventListener("storage", onStorage);

    return () => {
      active = false;
      window.clearInterval(timer);
      window.removeEventListener(UNAUTHORIZED_EVENT, onUnauthorized);
      window.removeEventListener(AUTH_CHANGE_EVENT, onAuthChange);
      window.removeEventListener("storage", onStorage);
    };
  }, [pathname, router]);

  if (!authorized) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-ivory px-4">
        <div className="w-full max-w-md">
          <LoadingState label="Verifying active session" />
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
