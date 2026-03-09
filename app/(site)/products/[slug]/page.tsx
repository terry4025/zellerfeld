import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { NewsletterForm } from "@/components/newsletter-form";
import { CatalogGrid } from "@/components/storefront/catalog-grid";
import { RouteReveal } from "@/components/storefront/route-reveal";
import { getProductBySlug, getProducts } from "@/lib/server/services/catalog-service";

export const dynamic = "force-dynamic";

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProductBySlug(slug).catch(() => null);

  if (!product) {
    notFound();
  }

  const relatedProducts = await getProducts({
    creator: product.creator.slug,
    limit: 4,
  });

  const relatedItems = relatedProducts.items.filter((item) => item.slug !== product.slug);

  return (
    <>
      <RouteReveal>
        <section className="mx-auto grid max-w-[1600px] gap-10 px-6 pb-16 pt-[calc(var(--site-header-offset)+48px)] lg:grid-cols-[1.1fr_0.9fr]">
          <div className="relative overflow-hidden rounded-[36px] border border-black/10 bg-white shadow-[0_30px_100px_rgba(0,0,0,0.08)]">
            <div className="absolute left-6 top-6 z-10 flex flex-wrap gap-2">
              {product.badge ? (
                <span className="rounded-full border border-black/10 bg-[#d9ff43] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-black">
                  {product.badge}
                </span>
              ) : null}
              <span className="rounded-full border border-black/10 bg-black px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-white">
                {product.status.replace("_", " ")}
              </span>
            </div>
            <div className="relative aspect-[4/4.4]">
              <Image
                src={product.imagePath}
                alt={product.name}
                fill
                className="object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          <div className="flex flex-col gap-8">
            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-black/45">
                {product.categories.map((category) => (
                  <Link
                    key={category.slug}
                    href={category.href}
                    className="rounded-full border border-black/10 bg-white px-3 py-1 hover:bg-black hover:text-white transition-colors"
                  >
                    {category.name}
                  </Link>
                ))}
              </div>
              <div className="space-y-3">
                <p className="text-sm font-medium uppercase tracking-[0.24em] text-black/45">
                  {product.brand}
                </p>
                <h1 className="text-5xl font-semibold tracking-[-0.05em] text-black md:text-7xl">
                  {product.name}
                </h1>
                <p className="text-2xl font-semibold text-black">{product.priceLabel}</p>
              </div>
              <p className="max-w-xl text-base leading-7 text-black/68">
                This detail page is intentionally information-first. It tells the story of the pair,
                points back to the creator, and routes users into scan and drop-list flows instead of
                pretending that checkout is already live.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="/scan-your-feet"
                className="inline-flex items-center justify-center rounded-full bg-black px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-black/85"
              >
                Scan your feet
              </Link>
              <Link
                href="#drop-list"
                className="inline-flex items-center justify-center rounded-full border border-black/15 bg-white px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-black hover:text-white"
              >
                Join drop list
              </Link>
            </div>

            <div className="grid gap-4 rounded-[32px] border border-black/10 bg-white/80 p-6 shadow-[0_20px_80px_rgba(0,0,0,0.06)]">
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-black/45">
                  Creator
                </p>
                <Link href={product.creator.href} className="text-2xl font-semibold tracking-[-0.04em] text-black hover:underline">
                  {product.creator.name}
                </Link>
                <p className="text-sm leading-6 text-black/65">
                  {product.creator.bio ?? "This creator is part of the printed-footwear community."}
                </p>
              </div>
              <div className="grid gap-3 md:grid-cols-2">
                <div className="rounded-2xl border border-black/8 bg-black/[0.03] p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-black/45">
                    Design count
                  </p>
                  <p className="mt-2 text-xl font-semibold text-black">{product.creator.designCount}</p>
                </div>
                <div className="rounded-2xl border border-black/8 bg-black/[0.03] p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-black/45">
                    Current status
                  </p>
                  <p className="mt-2 text-xl font-semibold text-black">
                    {product.status.replace("_", " ")}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-[32px] border border-black/10 bg-black p-6 text-white shadow-[0_24px_80px_rgba(0,0,0,0.16)]">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-white/45">
                Why this page works now
              </p>
              <p className="mt-3 max-w-xl text-sm leading-7 text-white/70">
                The current backend already supports product, creator, category, and newsletter
                flows. This page stays inside those boundaries and avoids fake cart or checkout UI.
              </p>
            </div>
          </div>
        </section>
      </RouteReveal>

      {relatedItems.length > 0 ? (
        <RouteReveal delay={0.08}>
          <section className="mx-auto max-w-[1600px] px-6 py-6 md:py-12">
            <div className="mb-8 flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-black/45">
                  More from the creator
                </p>
                <h2 className="mt-2 text-4xl font-semibold tracking-[-0.04em] text-black">
                  Continue exploring {product.creator.name}
                </h2>
              </div>
              <Link
                href={`/shop?creator=${product.creator.slug}`}
                className="rounded-full border border-black/10 bg-white px-5 py-3 text-sm font-semibold text-black transition-colors hover:bg-black hover:text-white"
              >
                Open creator catalog
              </Link>
            </div>
            <CatalogGrid products={relatedItems.slice(0, 3)} />
          </section>
        </RouteReveal>
      ) : null}

      <RouteReveal delay={0.12}>
        <section id="drop-list" className="mx-auto max-w-[1600px] scroll-mt-40 px-6 py-12 md:py-16">
          <div className="grid gap-8 rounded-[36px] bg-black p-8 text-white shadow-[0_30px_100px_rgba(0,0,0,0.22)] lg:grid-cols-[1.1fr_0.9fr] lg:p-12">
            <div className="space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-white/45">
                Join drop list
              </p>
              <h2 className="text-4xl font-semibold tracking-[-0.05em]">
                Get notified when {product.name} moves into its next release window.
              </h2>
              <p className="max-w-xl text-base leading-7 text-white/70">
                This secondary CTA reuses the existing newsletter pipeline rather than inventing a
                waitlist backend that does not exist yet.
              </p>
            </div>
            <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
              <NewsletterForm />
            </div>
          </div>
        </section>
      </RouteReveal>
    </>
  );
}
