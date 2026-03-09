import { NextResponse } from "next/server";

import { toErrorResponse } from "@/lib/server/errors";
import { readJsonBody } from "@/lib/server/http";
import { subscribeToNewsletter } from "@/lib/server/services/newsletter-service";
import { newsletterSubscriptionSchema } from "@/lib/server/validators/public";

export async function POST(request: Request) {
  try {
    const body = newsletterSubscriptionSchema.parse(await readJsonBody(request));
    const result = await subscribeToNewsletter(body.email);
    return NextResponse.json(result);
  } catch (error) {
    return toErrorResponse(error);
  }
}
