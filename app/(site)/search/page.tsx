import { CatalogSearchExperience } from "@/components/storefront/catalog-search-experience";
import { RouteHero } from "@/components/storefront/route-hero";
import { RouteReveal } from "@/components/storefront/route-reveal";
import { getCategories } from "@/lib/server/services/catalog-service";
import { getHomePageData } from "@/lib/server/services/home-service";
import { searchCatalog } from "@/lib/server/services/search-service";
import { catalogSearchQuerySchema } from "@/lib/server/validators/public";

export const dynamic = "force-dynamic";

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const query = typeof params.q === "string" ? params.q : "";
  const parsedQuery = query.trim()
    ? catalogSearchQuerySchema.parse({
        q: query,
        limit: typeof params.limit === "string" ? params.limit : 6,
      })
    : null;
  const [homeData, categories, initialResults] = await Promise.all([
    getHomePageData(),
    getCategories(),
    parsedQuery ? searchCatalog(parsedQuery.q, parsedQuery.limit) : Promise.resolve(null),
  ]);

  return (
    <>
      <RouteHero
        eyebrow="Search"
        title="Find products, creators, and categories without breaking the browsing flow."
        description="The header search now resolves to a real catalog discovery surface backed by the same live data as the storefront."
        primaryCta={{ label: "Open the shop", href: "/shop" }}
      />
      <section className="mx-auto max-w-[1600px] px-6 py-12 md:py-16">
        <RouteReveal>
          <CatalogSearchExperience
            key={parsedQuery?.q ?? ""}
            initialQuery={parsedQuery?.q ?? ""}
            initialResults={initialResults}
            categories={categories}
            collections={homeData.collections}
          />
        </RouteReveal>
      </section>
    </>
  );
}
