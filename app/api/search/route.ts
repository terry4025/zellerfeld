import { NextResponse } from "next/server";

import { toErrorResponse } from "@/lib/server/errors";
import { searchCatalog } from "@/lib/server/services/search-service";
import { catalogSearchQuerySchema } from "@/lib/server/validators/public";

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const query = catalogSearchQuerySchema.parse({
      q: url.searchParams.get("q") ?? undefined,
      limit: url.searchParams.get("limit") ?? undefined,
    });

    const data = await searchCatalog(query.q, query.limit);
    return NextResponse.json(data);
  } catch (error) {
    return toErrorResponse(error);
  }
}
