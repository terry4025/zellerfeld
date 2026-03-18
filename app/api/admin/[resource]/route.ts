import { NextResponse } from "next/server";

import { assertAdminRequest } from "@/lib/server/auth/admin";
import { toErrorResponse } from "@/lib/server/errors";
import { readJsonBody } from "@/lib/server/http";
import { createAdminData, listAdminData } from "@/lib/server/services/admin-service";
import { adminResourceSchema } from "@/lib/server/validators/admin";

export async function GET(
  request: Request,
  context: { params: Promise<{ resource: string }> },
) {
  try {
    await assertAdminRequest(request);
    const params = adminResourceSchema.parse((await context.params).resource);
    const data = await listAdminData(params);
    return NextResponse.json({ resource: params, data });
  } catch (error) {
    return toErrorResponse(error);
  }
}

export async function POST(
  request: Request,
  context: { params: Promise<{ resource: string }> },
) {
  try {
    await assertAdminRequest(request);
    const resource = adminResourceSchema.parse((await context.params).resource);
    const payload = await readJsonBody(request);
    const data = await createAdminData(resource, payload);
    return NextResponse.json({ resource, data }, { status: 201 });
  } catch (error) {
    return toErrorResponse(error);
  }
}
