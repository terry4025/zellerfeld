import { NewsletterForm } from "@/components/newsletter-form";
import { RouteHero } from "@/components/storefront/route-hero";

type ComingSoonPageProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function ComingSoonPage({
  eyebrow,
  title,
  description,
}: ComingSoonPageProps) {
  return (
    <>
      <RouteHero
        eyebrow={eyebrow}
        title={title}
        description={description}
        primaryCta={{ label: "Browse the catalog", href: "/shop" }}
        secondaryCta={{ label: "Join the community", href: "/#community" }}
      />
      <section className="mx-auto max-w-[1600px] px-6 py-16">
        <div className="grid gap-6 rounded-[32px] border border-black/10 bg-black p-8 text-white shadow-[0_30px_100px_rgba(0,0,0,0.2)] lg:grid-cols-[1.2fr_0.8fr] lg:p-12">
          <div className="space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-white/45">
              In progress
            </p>
            <h2 className="text-3xl font-semibold tracking-[-0.05em]">
              This surface is intentionally held until the supporting backend exists.
            </h2>
            <p className="max-w-xl text-base leading-7 text-white/70">
              Rather than pretending the flow works, this page keeps the navigation coherent and
              gives visitors a real action they can take today.
            </p>
          </div>
          <div id="newsletter" className="rounded-[28px] border border-white/10 bg-white/5 p-6">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-white/45">
              Stay in the loop
            </p>
            <h3 className="mb-3 text-2xl font-semibold">Subscribe for launch updates</h3>
            <p className="mb-6 text-sm leading-6 text-white/65">
              We will use the existing newsletter flow to notify you when this area moves from
              placeholder to live product surface.
            </p>
            <NewsletterForm />
          </div>
        </div>
      </section>
    </>
  );
}
