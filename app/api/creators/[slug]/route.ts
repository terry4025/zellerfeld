import { NextResponse } from "next/server";

import { toErrorResponse } from "@/lib/server/errors";
import { getCreatorBySlug } from "@/lib/server/services/catalog-service";
import { slugParamSchema } from "@/lib/server/validators/public";

export async function GET(
  _request: Request,
  context: { params: Promise<{ slug: string }> },
) {
  try {
    const params = slugParamSchema.parse(await context.params);
    const data = await getCreatorBySlug(params.slug);
    return NextResponse.json(data);
  } catch (error) {
    return toErrorResponse(error);
  }
}
