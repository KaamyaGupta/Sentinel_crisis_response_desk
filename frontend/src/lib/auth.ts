"use client";

import type { JwtPayload, User } from "@/types";

export const TOKEN_KEY = "disaster_coord_token";
export const USER_KEY = "disaster_coord_user";
export const ACTIVITY_LOG_KEY = "disaster_activity_log";
export const AUTH_CHANGE_EVENT = "disaster:auth-change";
export const UNAUTHORIZED_EVENT = "disaster:unauthorized";

function canUseStorage() {
  return typeof window !== "undefined";
}

function notifyAuthChange() {
  if (canUseStorage()) {
    window.dispatchEvent(new Event(AUTH_CHANGE_EVENT));
  }
}

export function notifyUnauthorized() {
  if (canUseStorage()) {
    window.dispatchEvent(new Event(UNAUTHORIZED_EVENT));
  }
}

export function getToken(): string | null {
  if (!canUseStorage()) return null;
  return localStorage.getItem(TOKEN_KEY);
}

/**
 * Decode JWT payload on the client for display and expiry UX checks ONLY.
 * Never trust client-side decoding as cryptographic verification.
 */
export function decodeJwtPayload(token: string): JwtPayload | null {
  try {
    const parts = token.split(".");
    if (parts.length !== 3) return null;
    const base64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
    const padded = base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), "=");
    const json = decodeURIComponent(
      atob(padded)
        .split("")
        .map((char) => `%${char.charCodeAt(0).toString(16).padStart(2, "0")}`)
        .join(""),
    );
    const parsed = JSON.parse(json) as JwtPayload;
    return parsed && typeof parsed === "object" ? parsed : null;
  } catch {
    return null;
  }
}

export function isTokenExpired(token: string, nowSeconds = Date.now() / 1000): boolean {
  const payload = decodeJwtPayload(token);
  if (!payload) return true;
  if (typeof payload.exp !== "number") return false;
  return payload.exp <= nowSeconds;
}

export function getTokenExpiryDate(token: string): Date | null {
  const payload = decodeJwtPayload(token);
  if (!payload || typeof payload.exp !== "number") return null;
  return new Date(payload.exp * 1000);
}

export function getValidToken(): string | null {
  const token = getToken();
  if (!token) return null;
  if (isTokenExpired(token)) {
    clearSession();
    return null;
  }
  return token;
}

export function getStoredUser(): User | null {
  if (!canUseStorage()) return null;
  const raw = localStorage.getItem(USER_KEY);
  if (raw) {
    try {
      const parsed = JSON.parse(raw) as Partial<User>;
      if (parsed.id && parsed.email && parsed.name) {
        return { id: parsed.id, name: parsed.name, email: parsed.email };
      }
    } catch {
      // Fall through to JWT payload display fallback if token exists.
    }
  }

  const token = getToken();
  if (!token) return null;
  const payload = decodeJwtPayload(token);
  if (!payload?.userId || !payload?.email) return null;
  return {
    id: payload.userId,
    name: payload.name || payload.email,
    email: payload.email,
  };
}

export function saveSession(token: string, user: User) {
  if (!canUseStorage()) return;
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
  notifyAuthChange();
}

export function clearSession() {
  if (!canUseStorage()) return;
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
  notifyAuthChange();
}

export function isLoggedIn(): boolean {
  return Boolean(getValidToken());
}

export function getSafeRedirectPath(nextPath: string | null | undefined, fallback = "/response/dashboard") {
  if (!nextPath || !nextPath.startsWith("/") || nextPath.startsWith("//")) {
    return fallback;
  }
  if (nextPath === "/login" || nextPath === "/register") {
    return fallback;
  }
  return nextPath;
}
