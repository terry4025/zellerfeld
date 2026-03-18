import { timingSafeEqual } from "node:crypto";

import { HttpError } from "@/lib/server/errors";
import { getCurrentAccountUser } from "@/lib/server/services/auth-service";
import { normalizeEmail } from "@/lib/shared/auth";
import { readSessionTokenFromRequest } from "@/lib/server/auth/session";

function safeCompare(left: string, right: string) {
  const leftBuffer = Buffer.from(left);
  const rightBuffer = Buffer.from(right);

  if (leftBuffer.length !== rightBuffer.length) {
    return false;
  }

  return timingSafeEqual(leftBuffer, rightBuffer);
}

function getAllowedAdminEmails() {
  const raw = process.env.ADMIN_ALLOWED_EMAILS?.trim();

  if (!raw) {
    return [];
  }

  return raw
    .split(",")
    .map((email) => normalizeEmail(email))
    .filter(Boolean);
}

export async function assertAdminRequest(request: Request) {
  const expectedSecret = process.env.ADMIN_API_SECRET?.trim();

  if (!expectedSecret) {
    throw new HttpError(503, "ADMIN_API_SECRET is not configured.");
  }

  const providedSecret = request.headers.get("x-admin-secret")?.trim();

  if (!providedSecret) {
    throw new HttpError(401, "Missing x-admin-secret header.");
  }

  if (!safeCompare(providedSecret, expectedSecret)) {
    throw new HttpError(403, "Invalid admin secret.");
  }

  const sessionToken = readSessionTokenFromRequest(request);

  if (!sessionToken) {
    throw new HttpError(401, "Sign in with an account before using admin access.");
  }

  const user = await getCurrentAccountUser(sessionToken);

  if (!user) {
    throw new HttpError(401, "Your admin session is missing or expired. Sign in again.");
  }

  const allowedEmails = getAllowedAdminEmails();

  if (allowedEmails.length > 0 && !allowedEmails.includes(normalizeEmail(user.email))) {
    throw new HttpError(403, "This signed-in account is not allowed to access admin.");
  }
}
