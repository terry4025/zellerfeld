import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { NewsletterForm } from "@/components/newsletter-form";
import { CatalogGrid } from "@/components/storefront/catalog-grid";
import { RouteReveal } from "@/components/storefront/route-reveal";
import { WishlistButton } from "@/components/storefront/wishlist-button";
import { shouldBypassImageOptimization } from "@/lib/shared/image-optimization";
import { getProducts, getProductBySlug } from "@/lib/server/services/catalog-service";
import {
  getDisplayPalette,
  getProductDetailPresentation,
} from "@/lib/shared/product-detail-presentation";

export const dynamic = "force-dynamic";

const paletteRoles = ["Ambient", "Core", "Shadow", "Highlight"] as const;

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
  const statusLabel = product.status.replaceAll("_", " ");
  const palette = getDisplayPalette(product);
  const presentation = getProductDetailPresentation(product, palette);
  const ambientColor = palette[0];

  return (
    <>
      <RouteReveal>
        <section className="mx-auto grid max-w-[1600px] gap-7 px-6 pb-14 pt-[calc(var(--site-header-offset)+36px)] xl:grid-cols-[1.06fr_0.94fr] xl:gap-8">
          <div className="space-y-6">
            <div className="relative overflow-hidden rounded-[42px] border border-black/8 bg-[#f4efe8] shadow-[0_45px_140px_rgba(0,0,0,0.08)]">
              <div
                className="absolute left-[12%] top-[8%] h-56 w-56 rounded-full blur-3xl"
                style={{ backgroundColor: `${ambientColor}50` }}
              />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.98),_rgba(255,255,255,0.72)_38%,_rgba(232,226,219,0.92)_100%)]" />
              <div className="absolute inset-0 bg-[linear-gradient(140deg,rgba(255,255,255,0.7),transparent_34%,transparent_68%,rgba(0,0,0,0.08))]" />
              <div className="absolute inset-x-12 bottom-8 h-12 rounded-full bg-black/12 blur-[34px]" />

              <div className="absolute left-6 top-6 z-20 flex flex-wrap gap-2">
                {product.badge ? (
                  <span className="rounded-full border border-black/10 bg-[#d9ff43] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-black">
                    {product.badge}
                  </span>
                ) : null}
                <span className="rounded-full border border-black/10 bg-white/86 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-black/75 backdrop-blur-sm">
                  {statusLabel}
                </span>
              </div>

              <div className="absolute right-6 top-6 z-20 max-w-[220px] text-right">
                <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-black/38">
                  Printed footwear
                </p>
                <p className="mt-3 text-3xl font-semibold uppercase tracking-[0.18em] text-black/[0.1] md:text-5xl">
                  {product.logoText ?? product.brand.slice(0, 1)}
                </p>
              </div>

              <div className="relative aspect-[4/4.35] px-6 pb-10 pt-20 md:px-10 md:pb-12 md:pt-24">
                <Image
                  src={product.imagePath}
                  alt={product.name}
                  fill
                  className="object-contain p-5 md:p-10"
                  referrerPolicy="no-referrer"
                  priority
                  unoptimized={shouldBypassImageOptimization(product.imagePath)}
                />
              </div>

              <div className="relative z-20 border-t border-black/8 bg-white/48 px-6 py-5 backdrop-blur-xl md:px-8">
                <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-black/42">
                      Color story
                    </p>
                    <p className="mt-2 max-w-2xl text-sm leading-7 text-black/65">
                      {presentation.paletteStory}
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {palette.map((color, index) => (
                      <div key={`${product.slug}-${color}-${paletteRoles[index]}`} className="space-y-2">
                        <span
                          className="block h-14 w-full rounded-[20px] border border-black/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.32)]"
                          style={{ backgroundColor: color }}
                        />
                        <div className="space-y-0.5">
                          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-black/42">
                            {paletteRoles[index]}
                          </p>
                          <p className="text-xs font-medium text-black/68">{color}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-[1.08fr_0.92fr]">
              <div className="rounded-[32px] border border-black/8 bg-white/88 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.05)]">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-black/45">
                  Design language
                </p>
                <h2 className="mt-3 text-2xl font-semibold tracking-[-0.04em] text-black">
                  {presentation.designHeading}
                </h2>
                <p className="mt-3 text-sm leading-7 text-black/67">{presentation.designBody}</p>
              </div>

              <div className="rounded-[32px] border border-black/8 bg-[rgba(255,255,255,0.78)] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.05)]">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-black/45">
                  Wear notes
                </p>
                <div className="mt-4 space-y-3 text-sm text-black/66">
                  <div className="rounded-[24px] border border-black/8 bg-black/[0.03] p-4">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-black/42">
                      Material feel
                    </p>
                    <p className="mt-2 leading-6">{presentation.materialNote}</p>
                  </div>
                  <div className="rounded-[24px] border border-black/8 bg-black/[0.03] p-4">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-black/42">
                      Best use
                    </p>
                    <p className="mt-2 leading-6">{presentation.bestUse}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-5 xl:sticky xl:top-[calc(var(--site-header-offset)+20px)] xl:self-start">
            <div className="overflow-hidden rounded-[38px] border border-black/8 bg-white/90 shadow-[0_32px_110px_rgba(0,0,0,0.06)]">
              <div
                className="h-1.5 w-full"
                style={{
                  background: `linear-gradient(90deg, ${palette[0]}, ${palette[1] ?? palette[0]}, ${palette[2] ?? palette[1] ?? palette[0]})`,
                }}
              />
              <div className="p-7 md:p-8">
                <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-black/45">
                  {product.categories.map((category) => (
                    <Link
                      key={category.slug}
                      href={category.href}
                      className="rounded-full border border-black/10 bg-black/[0.03] px-3 py-1.5 transition-colors hover:bg-black hover:text-white"
                    >
                      {category.name}
                    </Link>
                  ))}
                </div>

                <div className="mt-6 flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-sm font-medium uppercase tracking-[0.28em] text-black/38">
                      {product.brand}
                    </p>
                    <h1 className="mt-3 text-5xl font-semibold tracking-[-0.06em] text-black md:text-6xl">
                      {product.name}
                    </h1>
                  </div>
                  <div className="rounded-[26px] border border-black/8 bg-black px-4 py-3 text-right text-white shadow-[0_16px_40px_rgba(0,0,0,0.12)]">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/55">
                      Release price
                    </p>
                    <p className="mt-1 text-2xl font-semibold">{product.priceLabel}</p>
                  </div>
                </div>

                <div className="mt-6 grid gap-4 md:grid-cols-[auto_1fr] md:items-start">
                  <div className="flex h-16 w-16 items-center justify-center rounded-[22px] border border-black/10 bg-[#f5f1ea] text-base font-semibold uppercase tracking-[0.2em] text-black/70 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)]">
                    {product.logoText ?? product.brand.slice(0, 1)}
                  </div>
                  <p className="text-base leading-8 text-black/72">{presentation.intro}</p>
                </div>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <Link
                    href="/scan-your-feet"
                    className="inline-flex min-h-12 items-center justify-center rounded-full bg-black px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-black/85"
                  >
                    Scan your feet
                  </Link>
                  <Link
                    href="#drop-list"
                    className="inline-flex min-h-12 items-center justify-center rounded-full border border-black/12 bg-white px-6 py-3 text-sm font-semibold text-black transition-all duration-300 hover:-translate-y-0.5 hover:bg-black hover:text-white"
                  >
                    Join drop list
                  </Link>
                  <WishlistButton productId={product.id} className="h-12 w-12 shrink-0" />
                </div>

                <div className="mt-7 grid gap-3 sm:grid-cols-3">
                  <div className="rounded-[24px] border border-black/8 bg-[#f7f4ef] p-5">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-black/40">
                      Current status
                    </p>
                    <p className="mt-2 text-2xl font-semibold tracking-[-0.04em] text-black">
                      {statusLabel}
                    </p>
                  </div>
                  <div className="rounded-[24px] border border-black/8 bg-[#f7f4ef] p-5">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-black/40">
                      Creator output
                    </p>
                    <p className="mt-2 text-2xl font-semibold tracking-[-0.04em] text-black">
                      {product.creator.designCount} design{product.creator.designCount === 1 ? "" : "s"}
                    </p>
                  </div>
                  <div className="rounded-[24px] border border-black/8 bg-[#f7f4ef] p-5">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-black/40">
                      Visual signature
                    </p>
                    <p className="mt-2 text-xl font-semibold tracking-[-0.04em] text-black">
                      {product.badge ?? "Printed release"}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-[32px] border border-black/10 bg-black text-white shadow-[0_28px_90px_rgba(0,0,0,0.18)]">
              <div
                className="h-1 w-full"
                style={{
                  background: `linear-gradient(90deg, ${palette[0]}, ${palette[1] ?? palette[0]}, ${palette[2] ?? palette[0]})`,
                }}
              />
              <div className="p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-white/45">
                  Release note
                </p>
                <p className="mt-3 text-sm leading-7 text-white/76">{presentation.releaseNote}</p>
              </div>
            </div>

            <div className="rounded-[32px] border border-black/8 bg-white/88 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.05)]">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-black/45">
                Creator
              </p>
              <div className="mt-4 flex items-start gap-4">
                <div className="relative h-16 w-16 overflow-hidden rounded-[22px] border border-black/10 bg-[#f0ece6]">
                  {product.creator.avatarPath ? (
                    <Image
                      src={product.creator.avatarPath}
                      alt={product.creator.name}
                      fill
                      className="object-cover"
                      referrerPolicy="no-referrer"
                      unoptimized={shouldBypassImageOptimization(product.creator.avatarPath)}
                    />
                  ) : null}
                </div>
                <div className="min-w-0 flex-1">
                  <Link
                    href={product.creator.href}
                    className="text-3xl font-semibold tracking-[-0.05em] text-black transition-opacity hover:opacity-70"
                  >
                    {product.creator.name}
                  </Link>
                  <p className="mt-2 text-sm leading-7 text-black/65">
                    {product.creator.bio ?? "This creator is part of the printed-footwear community."}
                  </p>
                </div>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                <span className="rounded-full border border-black/10 bg-black/[0.03] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-black/55">
                  {product.brand}
                </span>
                {product.categories.slice(0, 2).map((category) => (
                  <span
                    key={category.slug}
                    className="rounded-full border border-black/10 bg-black/[0.03] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-black/55"
                  >
                    {category.name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>
      </RouteReveal>

      {relatedItems.length > 0 ? (
        <RouteReveal delay={0.08}>
          <section className="mx-auto max-w-[1600px] px-6 py-6 md:py-12">
            <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-black/45">
                  Continue the story
                </p>
                <h2 className="mt-2 text-4xl font-semibold tracking-[-0.05em] text-black md:text-5xl">
                  More from {product.creator.name}
                </h2>
                <p className="mt-3 max-w-2xl text-base leading-7 text-black/62">
                  Explore adjacent releases from the same studio. The selection stays tight so the
                  page still feels curated, not like an endless feed.
                </p>
              </div>
              <Link
                href={`/shop?creator=${product.creator.slug}`}
                className="inline-flex items-center justify-center rounded-full border border-black/10 bg-white px-5 py-3 text-sm font-semibold text-black transition-all duration-300 hover:-translate-y-0.5 hover:bg-black hover:text-white"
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
          <div className="relative overflow-hidden rounded-[40px] border border-black/10 bg-black p-8 text-white shadow-[0_34px_110px_rgba(0,0,0,0.22)] lg:grid lg:grid-cols-[1.02fr_0.98fr] lg:gap-10 lg:p-12">
            <div
              className="absolute left-[-8%] top-[-25%] h-[320px] w-[320px] rounded-full blur-3xl"
              style={{ backgroundColor: `${ambientColor}55` }}
            />
            <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.05),transparent_34%,transparent_66%,rgba(255,255,255,0.02))]" />

            <div className="relative space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-white/45">
                Join drop list
              </p>
              <h2 className="max-w-3xl text-4xl font-semibold tracking-[-0.05em] md:text-5xl">
                {presentation.dropListTitle}
              </h2>
              <p className="max-w-2xl text-base leading-8 text-white/72">
                {presentation.dropListBody}
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                {palette.slice(0, 4).map((color, index) => (
                  <div key={`${product.slug}-drop-${color}`} className="space-y-2">
                    <span
                      className="block h-10 w-10 rounded-2xl border border-white/10"
                      style={{ backgroundColor: color }}
                    />
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/45">
                      {paletteRoles[index]}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative mt-8 rounded-[30px] border border-white/10 bg-white/6 p-6 backdrop-blur-xl lg:mt-0 lg:p-8">
              <p className="mb-4 text-sm font-medium text-white/60">
                Release updates, new drops, and creator-led launches.
              </p>
              <NewsletterForm />
            </div>
          </div>
        </section>
      </RouteReveal>
    </>
  );
}
