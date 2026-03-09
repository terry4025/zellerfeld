import { Suspense } from "react";

import { AnnouncementBar } from "@/components/announcement-bar";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { InitialLoader } from "@/components/initial-loader";
import { SitePageTransition } from "@/components/storefront/site-page-transition";
import { StorefrontSessionProvider } from "@/components/storefront/wishlist-provider";
import { getHomePageData } from "@/lib/server/services/home-service";

export default async function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const homeData = await getHomePageData();
  const featuredCollection =
    homeData.collections.find((collection) => collection.items.length > 0) ?? null;
  const featuredProduct = featuredCollection?.items[0] ?? null;

  return (
    <>
      <InitialLoader />
      <StorefrontSessionProvider>
        <div className="min-h-screen bg-[#E6E6E6] text-black font-sans">
          <AnnouncementBar />
          <Header
            categories={homeData.categories}
            collections={homeData.collections.map(({ id, slug, kind, title }) => ({
              id,
              slug,
              kind,
              title,
            }))}
            featuredProduct={featuredProduct}
          />
          <main className="relative overflow-x-clip">
            <Suspense fallback={<div className="relative">{children}</div>}>
              <SitePageTransition>{children}</SitePageTransition>
            </Suspense>
          </main>
          <Footer categories={homeData.categories} />
        </div>
      </StorefrontSessionProvider>
    </>
  );
}
