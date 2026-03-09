import type { AdminResource } from "@/lib/shared/catalog";

export class AdminAuthError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

type AdminEnvelope<T> = {
  resource: AdminResource;
  data: T;
  error?: string;
};

export async function adminFetchJson<T>(
  url: string,
  secret: string,
  init?: RequestInit,
) {
  const response = await fetch(url, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      "x-admin-secret": secret,
      ...(init?.headers ?? {}),
    },
  });

  const payload = (await response.json()) as AdminEnvelope<T> | { error?: string };

  if (response.status === 401 || response.status === 403) {
    throw new AdminAuthError(
      (payload as { error?: string }).error ?? "Invalid admin secret.",
      response.status,
    );
  }

  if (!response.ok) {
    throw new Error((payload as { error?: string }).error ?? "Admin request failed.");
  }

  return payload as AdminEnvelope<T>;
}
