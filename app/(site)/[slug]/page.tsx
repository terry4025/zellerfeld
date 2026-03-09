import { notFound } from "next/navigation";

import { ContentPage } from "@/components/storefront/content-page";
import { infoPages } from "@/lib/site-content";

export const dynamic = "force-dynamic";

export default async function InfoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const content = infoPages[slug];

  if (!content) {
    notFound();
  }

  return <ContentPage content={content} />;
}
