import { NextResponse } from "next/server";

import { readSessionTokenFromCookies } from "@/lib/server/auth/session";
import { toErrorResponse } from "@/lib/server/errors";
import { readJsonBody } from "@/lib/server/http";
import { getCurrentAccountUser, updateCurrentAccountUser } from "@/lib/server/services/auth-service";
import { accountProfileUpdateSchema } from "@/lib/server/validators/auth";

export async function GET() {
  try {
    const sessionToken = await readSessionTokenFromCookies();
    const user = await getCurrentAccountUser(sessionToken);

    if (!user) {
      return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
    }

    return NextResponse.json({ user });
  } catch (error) {
    return toErrorResponse(error);
  }
}

export async function PATCH(request: Request) {
  try {
    const sessionToken = await readSessionTokenFromCookies();
    const body = accountProfileUpdateSchema.parse(await readJsonBody(request));
    const user = await updateCurrentAccountUser({
      sessionToken,
      displayName: body.displayName,
    });

    return NextResponse.json({ user });
  } catch (error) {
    return toErrorResponse(error);
  }
}
