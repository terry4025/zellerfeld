import { RouteHero } from "@/components/storefront/route-hero";
import { RouteReveal } from "@/components/storefront/route-reveal";
import { WishlistPageClient } from "@/components/storefront/wishlist-page-client";
import { readSessionTokenFromCookies } from "@/lib/server/auth/session";
import { getCurrentAccountUser } from "@/lib/server/services/auth-service";
import { getWishlist } from "@/lib/server/services/wishlist-service";

export const dynamic = "force-dynamic";

export default async function WishlistPage() {
  const sessionToken = await readSessionTokenFromCookies().catch(() => null);
  const currentUser = await getCurrentAccountUser(sessionToken).catch(() => null);
  const wishlist = currentUser
    ? await getWishlist(sessionToken).catch(() => ({ items: [], productIds: [] }))
    : { items: [], productIds: [] };

  return (
    <>
      <RouteHero
        eyebrow="Wishlist"
        title="Your saved products now persist against your account."
        description="Tap the heart button on any product card or detail page to save it, then return here to review everything in one place across connected and standalone runs."
        primaryCta={{ label: "Browse the catalog", href: "/shop" }}
      />
      <section className="mx-auto max-w-[1600px] px-6 py-12 md:py-16">
        <RouteReveal>
          <WishlistPageClient
            initialItems={wishlist.items}
            signedIn={Boolean(currentUser)}
          />
        </RouteReveal>
      </section>
    </>
  );
}
