import type { z } from "zod";

import type { AdminResource } from "@/lib/server/constants";
import { HttpError } from "@/lib/server/errors";
import {
  createAdminResource,
  deleteAdminResource,
  getAdminResource,
  listAdminResources,
  updateAdminResource,
} from "@/lib/server/repositories/admin-repository";
import { adminCreateSchemas, adminUpdateSchemas } from "@/lib/server/validators/admin";

type CreateInputMap = {
  [K in keyof typeof adminCreateSchemas]: z.infer<(typeof adminCreateSchemas)[K]>;
};

type UpdateInputMap = {
  [K in keyof typeof adminUpdateSchemas]: z.infer<(typeof adminUpdateSchemas)[K]>;
};

function mapAdminRecord(resource: AdminResource, record: any) {
  if (!record) {
    return null;
  }

  switch (resource) {
    case "products":
      return {
        ...record,
        creatorSlug: record.creator.slug,
        categorySlugs: record.categories.map((entry: any) => entry.category.slug),
      };
    case "collections":
      return {
        ...record,
        items: record.items.map((item: any) => ({
          productId: item.productId,
          productSlug: item.product.slug,
          sortOrder: item.sortOrder,
        })),
      };
    default:
      return record;
  }
}

export async function listAdminData(resource: AdminResource) {
  const records = await listAdminResources(resource);
  return records.map((record) => mapAdminRecord(resource, record));
}

export async function getAdminData(resource: AdminResource, id: string) {
  const record = await getAdminResource(resource, id);

  if (!record) {
    throw new HttpError(404, "Resource not found.");
  }

  return mapAdminRecord(resource, record);
}

export async function createAdminData<K extends AdminResource>(resource: K, payload: unknown) {
  const input = adminCreateSchemas[resource].parse(payload) as CreateInputMap[K];
  const record = await createAdminResource(resource, input);
  return mapAdminRecord(resource, record);
}

export async function updateAdminData<K extends AdminResource>(resource: K, id: string, payload: unknown) {
  const input = adminUpdateSchemas[resource].parse(payload) as UpdateInputMap[K];
  const record = await updateAdminResource(resource, id, input);
  return mapAdminRecord(resource, record);
}

export async function deleteAdminData(resource: AdminResource, id: string) {
  const record = await deleteAdminResource(resource, id);
  return mapAdminRecord(resource, record);
}
