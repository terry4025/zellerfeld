import { PrismaClient } from "@prisma/client";

import { isDatabaseConfigured } from "@/lib/server/env";
import { HttpError } from "@/lib/server/errors";

declare global {
  var __zellerfeldPrisma__: PrismaClient | undefined;
}

function createPrismaClient() {
  return new PrismaClient();
}

export function getDb() {
  if (!isDatabaseConfigured()) {
    throw new HttpError(503, "DATABASE_URL is not configured.");
  }

  if (!global.__zellerfeldPrisma__) {
    global.__zellerfeldPrisma__ = createPrismaClient();
  }

  return global.__zellerfeldPrisma__;
}
