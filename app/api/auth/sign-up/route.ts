import { NextResponse } from "next/server";

import { attachSessionCookie } from "@/lib/server/auth/session";
import { toErrorResponse } from "@/lib/server/errors";
import { readJsonBody } from "@/lib/server/http";
import { signUpAccount } from "@/lib/server/services/auth-service";
import { signUpSchema } from "@/lib/server/validators/auth";

export async function POST(request: Request) {
  try {
    const body = signUpSchema.parse(await readJsonBody(request));
    const result = await signUpAccount(body);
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
