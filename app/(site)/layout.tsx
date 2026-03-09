import { AnnouncementBar } from "@/components/announcement-bar";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { InitialLoader } from "@/components/initial-loader";
import { readSessionTokenFromCookies } from "@/lib/server/auth/session";
import { getCurrentAccountUser } from "@/lib/server/services/auth-service";
import { getHomePageData } from "@/lib/server/services/home-service";

export const dynamic = "force-dynamic";

export default async function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [homeData, currentUser] = await Promise.all([
    getHomePageData(),
    (async () => {
      try {
        const sessionToken = await readSessionTokenFromCookies();
        return await getCurrentAccountUser(sessionToken);
      } catch {
        return null;
      }
    })(),
  ]);
  const featuredCollection =
    homeData.collections.find((collection) => collection.items.length > 0) ?? null;
  const featuredProduct = featuredCollection?.items[0] ?? null;

  return (
    <>
      <InitialLoader />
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
          currentUser={currentUser}
        />
        <main>{children}</main>
        <Footer categories={homeData.categories} />
      </div>
    </>
  );
}
