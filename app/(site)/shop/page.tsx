import { productListQuerySchema } from "@/lib/server/validators/public";
import { getCategories, getCreators, getProducts } from "@/lib/server/services/catalog-service";
import { getHomePageData } from "@/lib/server/services/home-service";
import { CatalogExplorer } from "@/components/storefront/catalog-explorer";
import { RouteHero } from "@/components/storefront/route-hero";

export const dynamic = "force-dynamic";

function getCatalogHeading(args: {
  collectionTitle?: string;
  categoryName?: string;
  creatorName?: string;
}) {
  if (args.creatorName) {
    return {
      title: `${args.creatorName} catalog`,
      description:
        "Explore the current product run from this creator, then open any pair to see the full detail view.",
    };
  }

  if (args.categoryName) {
    return {
      title: `${args.categoryName} made for the printed future`,
      description:
        "A filtered catalog view for this category, combining current releases, drop-ready pairs, and creator-led experiments.",
    };
  }

  if (args.collectionTitle) {
    return {
      title: `${args.collectionTitle} catalog`,
      description:
        "A curated storefront view powered by the backend collection data that now drives the homepage and catalog together.",
    };
  }

  return {
    title: "Explore the live Zellerfeld-style catalog",
    description:
      "Filter by collection, category, or creator and keep browsing without leaving the live product surface.",
  };
}

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const query = productListQuerySchema.parse({
    collection: typeof params.collection === "string" ? params.collection : undefined,
    category: typeof params.category === "string" ? params.category : undefined,
    creator: typeof params.creator === "string" ? params.creator : undefined,
    limit: typeof params.limit === "string" ? params.limit : 12,
    cursor: typeof params.cursor === "string" ? params.cursor : undefined,
  });

  const [products, categories, creators, homeData] = await Promise.all([
    getProducts(query),
    getCategories(),
    getCreators(),
    getHomePageData(),
  ]);

  const selectedCollection = homeData.collections.find((collection) => collection.slug === query.collection);
  const selectedCategory = categories.find((category) => category.slug === query.category);
  const selectedCreator = creators.find((creator) => creator.slug === query.creator);
  const heading = getCatalogHeading({
    collectionTitle: selectedCollection?.title,
    categoryName: selectedCategory?.name,
    creatorName: selectedCreator?.name,
  });

  return (
    <>
      <RouteHero
        eyebrow="Catalog"
        title={heading.title}
        description={heading.description}
        primaryCta={{ label: "Browse creators", href: "/creators" }}
        secondaryCta={{ label: "Browse categories", href: "/categories" }}
      />
      <section className="mx-auto max-w-[1600px] px-6 py-12 md:py-16">
        <CatalogExplorer
          initialProducts={products}
          collections={homeData.collections}
          categories={categories}
          creators={creators}
          activeFilters={{
            collection: query.collection,
            category: query.category,
            creator: query.creator,
          }}
        />
      </section>
    </>
  );
}
