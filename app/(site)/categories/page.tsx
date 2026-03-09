import { BrowseByCategories } from "@/components/browse-by-categories";
import { RouteReveal } from "@/components/storefront/route-reveal";
import { RouteHero } from "@/components/storefront/route-hero";
import { getCategories } from "@/lib/server/services/catalog-service";

export const dynamic = "force-dynamic";

export default async function CategoriesPage() {
  const categories = await getCategories();

  return (
    <>
      <RouteHero
        eyebrow="Categories"
        title="Browse the catalog through shape, mood, and use case."
        description="The category directory stays backed by the same live data used on the homepage and throughout the shop."
        primaryCta={{ label: "Open the full shop", href: "/shop" }}
      />
      <RouteReveal>
        <BrowseByCategories categories={categories} />
      </RouteReveal>
    </>
  );
}
