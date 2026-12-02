import { clearSession, notifyUnauthorized } from "@/lib/auth";
import type {
  AuthSuccess,
  IncidentInput,
  IncidentListResponse,
  IncidentResponse,
  IncidentUpdate,
  MessageResponse,
  ProfileResponse,
} from "@/types";

export const authApiUrl =
  process.env.NEXT_PUBLIC_AUTH_API_URL ?? "http://localhost:3001/api/auth";

export const incidentApiUrl =
  process.env.NEXT_PUBLIC_INCIDENT_API_URL ?? "http://localhost:3002/api/incidents";

export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

export function isUnauthorized(error: unknown) {
  return error instanceof ApiError && error.status === 401;
}

type RequestOptions = RequestInit & {
  token?: string | null;
};

export async function apiRequest<T>(url: string, options: RequestOptions = {}): Promise<T> {
  const { token, headers, ...rest } = options;
  const finalHeaders = new Headers(headers);

  if (!finalHeaders.has("Content-Type") && rest.body) {
    finalHeaders.set("Content-Type", "application/json");
  }

  if (token) {
    finalHeaders.set("Authorization", `Bearer ${token}`);
  }

  const response = await fetch(url, { ...rest, headers: finalHeaders });
  const data = (await response.json().catch(() => ({}))) as { message?: string };

  if (!response.ok) {
    if (response.status === 401 && token) {
      clearSession();
      notifyUnauthorized();
    }
    throw new ApiError(data.message || "Request failed", response.status);
  }

  return data as T;
}

export function signup(input: { name: string; email: string; password: string }) {
  return apiRequest<AuthSuccess>(`${authApiUrl}/signup`, {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export function login(input: { email: string; password: string }) {
  return apiRequest<AuthSuccess>(`${authApiUrl}/login`, {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export function fetchProfile(token: string) {
  return apiRequest<ProfileResponse>(`${authApiUrl}/me`, { token });
}

export function fetchIncidents(token: string) {
  return apiRequest<IncidentListResponse>(incidentApiUrl, { token });
}

export function fetchIncident(id: string, token: string) {
  return apiRequest<{ success: true; incident: IncidentResponse["incident"] }>(
    `${incidentApiUrl}/${id}`,
    { token },
  );
}

export function createIncident(input: IncidentInput, token: string) {
  return apiRequest<IncidentResponse>(incidentApiUrl, {
    method: "POST",
    token,
    body: JSON.stringify(input),
  });
}

export function updateIncident(id: string, updates: IncidentUpdate, token: string) {
  return apiRequest<IncidentResponse>(`${incidentApiUrl}/${id}`, {
    method: "PUT",
    token,
    body: JSON.stringify(updates),
  });
}

export function deleteIncident(id: string, token: string) {
  return apiRequest<MessageResponse>(`${incidentApiUrl}/${id}`, {
    method: "DELETE",
    token,
  });
}
