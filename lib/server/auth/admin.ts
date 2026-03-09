import { timingSafeEqual } from "node:crypto";

import { HttpError } from "@/lib/server/errors";

function safeCompare(left: string, right: string) {
  const leftBuffer = Buffer.from(left);
  const rightBuffer = Buffer.from(right);

  if (leftBuffer.length !== rightBuffer.length) {
    return false;
  }

  return timingSafeEqual(leftBuffer, rightBuffer);
}

export function assertAdminRequest(request: Request) {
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
}
