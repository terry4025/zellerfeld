import { notFound } from "next/navigation";

import { CatalogGrid } from "@/components/storefront/catalog-grid";
import { RouteHero } from "@/components/storefront/route-hero";
import { getCreatorBySlug } from "@/lib/server/services/catalog-service";

export const dynamic = "force-dynamic";

export default async function CreatorDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const creator = await getCreatorBySlug(slug).catch(() => null);

  if (!creator) {
    notFound();
  }

  return (
    <>
      <RouteHero
        eyebrow="Creator"
        title={creator.name}
        description={
          creator.bio ??
          "Explore the releases, material language, and overall point of view this creator brings into the printed-footwear catalog."
        }
        primaryCta={{ label: "Open creator view in shop", href: `/shop?creator=${creator.slug}` }}
        secondaryCta={{ label: "Browse all creators", href: "/creators" }}
      />
      <section className="mx-auto max-w-[1600px] px-6 py-12 md:py-16">
        <div className="mb-10 flex flex-wrap items-center gap-3">
          <span className="rounded-full border border-black/10 bg-white px-4 py-2 text-sm font-semibold text-black/70">
            {creator.designCount} published designs
          </span>
          <span className="rounded-full border border-black/10 bg-white px-4 py-2 text-sm font-semibold text-black/70">
            Printed footwear collection
          </span>
        </div>
        <CatalogGrid
          products={creator.products}
          emptyTitle="This creator does not have published products yet."
          emptyDescription="The profile exists, but it is waiting on product publication before the catalog can render here."
          emptyAction={{ label: "Browse all products", href: "/shop" }}
        />
      </section>
    </>
  );
}
