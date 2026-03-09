import { AccountExperience } from "@/components/storefront/account-experience";
import { RouteHero } from "@/components/storefront/route-hero";
import { RouteReveal } from "@/components/storefront/route-reveal";
import { readSessionTokenFromCookies } from "@/lib/server/auth/session";
import { getCurrentAccountUser } from "@/lib/server/services/auth-service";

export const dynamic = "force-dynamic";

export default async function AccountPage() {
  const currentUser = await getCurrentAccountUser(await readSessionTokenFromCookies()).catch(
    () => null,
  );

  return (
    <>
      <RouteHero
        eyebrow="Account"
        title="Identity now exists for the storefront."
        description="Create an account, sign in, and manage your basic profile through the storefront auth flow, with persistent storage in both connected and standalone environments."
        primaryCta={{ label: "Browse the catalog", href: "/shop" }}
      />
      <section className="mx-auto max-w-[1600px] px-6 py-12 md:py-16">
        <RouteReveal>
          <AccountExperience initialUser={currentUser} />
        </RouteReveal>
      </section>
    </>
  );
}
