import { NextResponse } from "next/server";

import { clearSessionCookie, readSessionTokenFromCookies } from "@/lib/server/auth/session";
import { toErrorResponse } from "@/lib/server/errors";
import { signOutAccount } from "@/lib/server/services/auth-service";

export async function POST() {
  try {
    const sessionToken = await readSessionTokenFromCookies();
    await signOutAccount(sessionToken);

    const response = NextResponse.json({ success: true });
    clearSessionCookie(response);

    return response;
  } catch (error) {
    return toErrorResponse(error);
  }
}
