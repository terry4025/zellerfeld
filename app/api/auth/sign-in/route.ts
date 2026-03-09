import { NextResponse } from "next/server";

import { attachSessionCookie } from "@/lib/server/auth/session";
import { toErrorResponse } from "@/lib/server/errors";
import { readJsonBody } from "@/lib/server/http";
import { signInAccount } from "@/lib/server/services/auth-service";
import { signInSchema } from "@/lib/server/validators/auth";

export async function POST(request: Request) {
  try {
    const body = signInSchema.parse(await readJsonBody(request));
    const result = await signInAccount(body);
    const response = NextResponse.json({
      success: true,
      user: result.user,
    });

    attachSessionCookie(response, result.sessionToken, result.expiresAt);

    return response;
  } catch (error) {
    return toErrorResponse(error);
  }
}
