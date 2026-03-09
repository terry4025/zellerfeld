import { HttpError } from "@/lib/server/errors";

export async function readJsonBody(request: Request) {
  try {
    return await request.json();
  } catch {
    throw new HttpError(400, "Request body must be valid JSON.");
  }
}
