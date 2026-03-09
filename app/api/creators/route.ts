import { NextResponse } from "next/server";

import { toErrorResponse } from "@/lib/server/errors";
import { getCreators } from "@/lib/server/services/catalog-service";

export async function GET() {
  try {
    const data = await getCreators();
    return NextResponse.json(data);
  } catch (error) {
    return toErrorResponse(error);
  }
}
