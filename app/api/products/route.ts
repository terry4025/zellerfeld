import { NextResponse } from "next/server";

import { toErrorResponse } from "@/lib/server/errors";
import { getProducts } from "@/lib/server/services/catalog-service";
import { productListQuerySchema } from "@/lib/server/validators/public";

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const query = productListQuerySchema.parse({
      collection: url.searchParams.get("collection") ?? undefined,
      category: url.searchParams.get("category") ?? undefined,
      creator: url.searchParams.get("creator") ?? undefined,
      limit: url.searchParams.get("limit") ?? undefined,
      cursor: url.searchParams.get("cursor") ?? undefined,
    });

    const data = await getProducts(query);
    return NextResponse.json(data);
  } catch (error) {
    return toErrorResponse(error);
  }
}
