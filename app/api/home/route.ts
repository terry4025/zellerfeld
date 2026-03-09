import { NextResponse } from "next/server";

import { toErrorResponse } from "@/lib/server/errors";
import { getHomePageData } from "@/lib/server/services/home-service";

export async function GET() {
  try {
    const data = await getHomePageData();
    return NextResponse.json(data);
  } catch (error) {
    return toErrorResponse(error);
  }
}
