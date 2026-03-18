import { notFound } from "next/navigation";

import { CatalogGrid } from "@/components/storefront/catalog-grid";
import { RouteReveal } from "@/components/storefront/route-reveal";
import { RouteHero } from "@/components/storefront/route-hero";
import { getCategories, getProducts } from "@/lib/server/services/catalog-service";

export const dynamic = "force-dynamic";

export default async function CategoryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [categories, products] = await Promise.all([
    getCategories(),
    getProducts({ category: slug, limit: 24 }),
  ]);

  const category = categories.find((entry) => entry.slug === slug);

  if (!category) {
    notFound();
  }

  return (
    <>
      <RouteHero
        eyebrow="Category"
        title={category.name}
        description={`Browse the current ${category.name.toLowerCase()} selection in one focused view, with every published pair gathered into a cleaner category story.`}
        primaryCta={{ label: "Open filtered shop view", href: `/shop?category=${category.slug}` }}
        secondaryCta={{ label: "Browse all categories", href: "/categories" }}
      />
      <RouteReveal>
        <section className="mx-auto max-w-[1600px] px-6 py-12 md:py-16">
          <CatalogGrid
            products={products.items}
            emptyTitle={`No ${category.name.toLowerCase()} are published right now.`}
            emptyDescription="This category is ready, but there are no live releases in it at the moment."
            emptyAction={{ label: "Browse the full catalog", href: "/shop" }}
          />
        </section>
      </RouteReveal>
    </>
  );
}
