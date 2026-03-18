import { NextResponse } from "next/server";

import { assertAdminRequest } from "@/lib/server/auth/admin";
import { toErrorResponse } from "@/lib/server/errors";
import { readJsonBody } from "@/lib/server/http";
import { deleteAdminData, getAdminData, updateAdminData } from "@/lib/server/services/admin-service";
import { adminResourceSchema } from "@/lib/server/validators/admin";

export async function GET(
  request: Request,
  context: { params: Promise<{ resource: string; id: string }> },
) {
  try {
    await assertAdminRequest(request);
    const params = await context.params;
    const resource = adminResourceSchema.parse(params.resource);
    const data = await getAdminData(resource, params.id);
    return NextResponse.json({ resource, data });
  } catch (error) {
    return toErrorResponse(error);
  }
}

export async function PUT(
  request: Request,
  context: { params: Promise<{ resource: string; id: string }> },
) {
  try {
    await assertAdminRequest(request);
    const params = await context.params;
    const resource = adminResourceSchema.parse(params.resource);
    const payload = await readJsonBody(request);
    const data = await updateAdminData(resource, params.id, payload);
    return NextResponse.json({ resource, data });
  } catch (error) {
    return toErrorResponse(error);
  }
}

export async function DELETE(
  request: Request,
  context: { params: Promise<{ resource: string; id: string }> },
) {
  try {
    await assertAdminRequest(request);
    const params = await context.params;
    const resource = adminResourceSchema.parse(params.resource);
    const data = await deleteAdminData(resource, params.id);
    return NextResponse.json({ resource, data });
  } catch (error) {
    return toErrorResponse(error);
  }
}
