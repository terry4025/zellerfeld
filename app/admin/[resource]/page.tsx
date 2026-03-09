import { notFound } from "next/navigation";

import { AdminResourcePage } from "@/components/admin/admin-resource-page";
import { adminResourceValues } from "@/lib/shared/catalog";

export default async function AdminResourceRoute({
  params,
}: {
  params: Promise<{ resource: string }>;
}) {
  const { resource } = await params;

  if (!adminResourceValues.includes(resource as (typeof adminResourceValues)[number])) {
    notFound();
  }

  return <AdminResourcePage resource={resource as (typeof adminResourceValues)[number]} />;
}
