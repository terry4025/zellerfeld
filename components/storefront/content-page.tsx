import Link from "next/link";

import type { InfoPageContent } from "@/lib/site-content";
import { RouteHero } from "@/components/storefront/route-hero";

type ContentPageProps = {
  content: InfoPageContent;
};

export function ContentPage({ content }: ContentPageProps) {
  return (
    <>
      <RouteHero
        eyebrow={content.eyebrow}
        title={content.title}
        description={content.description}
        primaryCta={content.primaryCta}
        secondaryCta={content.secondaryCta}
      />
      <section className="mx-auto grid max-w-[1600px] gap-10 px-6 py-16 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-6">
          {content.body.map((paragraph) => (
            <p key={paragraph} className="max-w-3xl text-lg leading-8 text-black/72">
              {paragraph}
            </p>
          ))}
        </div>
        <aside className="space-y-6 rounded-[32px] border border-black/10 bg-white/80 p-8 shadow-[0_20px_80px_rgba(0,0,0,0.08)]">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-black/45">
              What this page covers
            </p>
            <div className="space-y-3">
              {content.highlights.map((highlight) => (
                <div
                  key={highlight}
                  className="rounded-2xl border border-black/8 bg-black/[0.03] px-4 py-3 text-sm font-medium text-black/70"
                >
                  {highlight}
                </div>
              ))}
            </div>
          </div>
          <Link
            href={content.primaryCta.href}
            className="inline-flex rounded-full bg-black px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-black/85"
          >
            {content.primaryCta.label}
          </Link>
        </aside>
      </section>
    </>
  );
}
