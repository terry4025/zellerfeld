import { CreatorStrip } from "@/components/storefront/creator-strip";
import { RouteHero } from "@/components/storefront/route-hero";
import { getCreators } from "@/lib/server/services/catalog-service";

export const dynamic = "force-dynamic";

export default async function CreatorsPage() {
  const creators = await getCreators();

  return (
    <>
      <RouteHero
        eyebrow="Creators"
        title="Meet the studios pushing printed footwear into new territory."
        description="Creator pages are now real routes, backed by catalog data and linked directly from the homepage and navigation."
        primaryCta={{ label: "Browse all products", href: "/shop" }}
        secondaryCta={{ label: "Submit your design", href: "/submit-design" }}
      />
      <section className="mx-auto max-w-[1600px] px-6 py-12 md:py-16">
        <CreatorStrip creators={creators} />
      </section>
    </>
  );
}
