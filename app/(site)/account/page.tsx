import { AccountExperience } from "@/components/storefront/account-experience";
import { RouteHero } from "@/components/storefront/route-hero";
import { RouteReveal } from "@/components/storefront/route-reveal";
import { readSessionTokenFromCookies } from "@/lib/server/auth/session";
import { getCurrentAccountUser } from "@/lib/server/services/auth-service";
import { isDatabaseConfigured } from "@/lib/server/env";

export const dynamic = "force-dynamic";

export default async function AccountPage() {
  const authAvailable = isDatabaseConfigured();
  const currentUser = authAvailable
    ? await getCurrentAccountUser(await readSessionTokenFromCookies()).catch(() => null)
    : null;

  return (
    <>
      <RouteHero
        eyebrow="Account"
        title="Identity now exists for the storefront."
        description="Create an account, sign in, and manage your basic profile through a real Prisma-backed auth flow."
        primaryCta={{ label: "Browse the catalog", href: "/shop" }}
      />
      <section className="mx-auto max-w-[1600px] px-6 py-12 md:py-16">
        <RouteReveal>
          <AccountExperience initialUser={currentUser} authAvailable={authAvailable} />
        </RouteReveal>
      </section>
    </>
  );
}
