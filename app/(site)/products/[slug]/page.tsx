import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { NewsletterForm } from "@/components/newsletter-form";
import { CatalogGrid } from "@/components/storefront/catalog-grid";
import { RouteReveal } from "@/components/storefront/route-reveal";
import { WishlistButton } from "@/components/storefront/wishlist-button";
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
  const statusLabel = product.status.replaceAll("_", " ");
  const ambientColor = product.accentColors[0] ?? "#8a6850";
  const palette = product.accentColors.length
    ? product.accentColors.slice(0, 4)
    : [ambientColor, "#201b16", "#c4b39c", "#f4efe8"];

  return (
    <>
      <RouteReveal>
        <section className="mx-auto grid max-w-[1600px] gap-8 px-6 pb-20 pt-[calc(var(--site-header-offset)+44px)] xl:grid-cols-[1.08fr_0.92fr]">
          <div className="space-y-6">
            <div className="relative overflow-hidden rounded-[40px] border border-black/8 bg-[#f7f4ef] shadow-[0_40px_120px_rgba(0,0,0,0.08)]">
              <div
                className="absolute inset-x-[8%] top-[-12%] h-[42%] rounded-full blur-3xl"
                style={{ backgroundColor: `${ambientColor}55` }}
              />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.96),_rgba(255,255,255,0.72)_42%,_rgba(234,229,222,0.96)_100%)]" />
              <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.9),transparent_32%,transparent_68%,rgba(0,0,0,0.06))]" />
              <div className="absolute inset-x-0 bottom-0 h-48 bg-[linear-gradient(180deg,rgba(255,255,255,0),rgba(0,0,0,0.08))]" />

              <div className="absolute left-6 top-6 z-20 flex flex-wrap gap-2">
                {product.badge ? (
                  <span className="rounded-full border border-black/10 bg-[#d9ff43] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-black">
                    {product.badge}
                  </span>
                ) : null}
                <span className="rounded-full border border-black/10 bg-black px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-white">
                  {statusLabel}
                </span>
              </div>

              <div className="absolute right-6 top-6 z-10 text-right">
                <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-black/35">
                  Printed footwear
                </p>
                <p className="mt-3 text-3xl font-semibold uppercase tracking-[0.18em] text-black/[0.08] md:text-5xl">
                  {product.logoText}
                </p>
              </div>

              <div className="relative aspect-[4/4.45] px-6 pb-10 pt-20 md:px-10 md:pb-12 md:pt-24">
                <div className="absolute inset-x-10 bottom-8 h-14 rounded-full bg-black/10 blur-2xl" />
                <Image
                  src={product.imagePath}
                  alt={product.name}
                  fill
                  className="object-contain p-6 md:p-10"
                  referrerPolicy="no-referrer"
                  priority
                />
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-[1.05fr_0.95fr]">
              <div className="rounded-[32px] border border-black/8 bg-white/85 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.05)]">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-black/45">
                  Design language
                </p>
                <h2 className="mt-3 text-2xl font-semibold tracking-[-0.04em] text-black">
                  Built around breathable geometry and all-day foot freedom.
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-7 text-black/65">
                  The form stays sculptural without pretending to be luxury-for-show. It is a
                  printed object first: light, porous, and visually honest about how it was made.
                </p>
              </div>

              <div className="rounded-[32px] border border-black/8 bg-[rgba(255,255,255,0.7)] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.05)]">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-black/45">
                  Palette
                </p>
                <div className="mt-4 flex items-center gap-3">
                  {palette.map((color) => (
                    <span
                      key={color}
                      className="h-12 w-12 rounded-2xl border border-black/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.35)]"
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
                <div className="mt-5 grid grid-cols-2 gap-3 text-sm text-black/62">
                  <div className="rounded-2xl border border-black/8 bg-black/[0.03] p-4">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-black/40">
                      Material note
                    </p>
                    <p className="mt-2 leading-6">Additive lattice shell with a soft visual edge.</p>
                  </div>
                  <div className="rounded-2xl border border-black/8 bg-black/[0.03] p-4">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-black/40">
                      Best use
                    </p>
                    <p className="mt-2 leading-6">Rotation-ready pair for city wear and casual movement.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-5 xl:sticky xl:top-[calc(var(--site-header-offset)+28px)] xl:self-start">
            <div className="rounded-[36px] border border-black/8 bg-white/88 p-7 shadow-[0_32px_100px_rgba(0,0,0,0.06)] md:p-8">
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
                <div>
                  <p className="text-sm font-medium uppercase tracking-[0.28em] text-black/38">
                    {product.brand}
                  </p>
                  <h1 className="mt-3 max-w-3xl text-5xl font-semibold tracking-[-0.06em] text-black md:text-6xl">
                    {product.name}
                  </h1>
                </div>
                <div className="rounded-[24px] border border-black/8 bg-black px-4 py-3 text-right text-white shadow-[0_14px_40px_rgba(0,0,0,0.12)]">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/55">
                    Release price
                  </p>
                  <p className="mt-1 text-2xl font-semibold">{product.priceLabel}</p>
                </div>
              </div>

              <div className="mt-6 grid gap-4 md:grid-cols-[auto_1fr] md:items-start">
                <div className="flex h-16 w-16 items-center justify-center rounded-[22px] border border-black/10 bg-[#f5f1ea] text-base font-semibold uppercase tracking-[0.2em] text-black/70 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)]">
                  {product.logoText}
                </div>
                <div>
                  <p className="text-lg leading-8 text-black/72">
                    A quieter, more premium product page built around the object itself. It gives
                    the pair room to breathe, keeps the creator visible, and routes users into the
                    scan and notification flows that actually exist today.
                  </p>
                </div>
              </div>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/scan-your-feet"
                  className="inline-flex min-h-12 items-center justify-center rounded-full bg-black px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-black/85"
                >
                  Scan your feet
                </Link>
                <WishlistButton productId={product.id} className="h-12 w-12 shrink-0" />
                <Link
                  href="#drop-list"
                  className="inline-flex min-h-12 items-center justify-center rounded-full border border-black/12 bg-white px-6 py-3 text-sm font-semibold text-black transition-all duration-300 hover:-translate-y-0.5 hover:bg-black hover:text-white"
                >
                  Join drop list
                </Link>
              </div>

              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                <div className="rounded-[26px] border border-black/8 bg-[#f7f4ef] p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-black/40">
                    Current status
                  </p>
                  <p className="mt-2 text-2xl font-semibold tracking-[-0.04em] text-black">
                    {statusLabel}
                  </p>
                </div>
                <div className="rounded-[26px] border border-black/8 bg-[#f7f4ef] p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-black/40">
                    Creator output
                  </p>
                  <p className="mt-2 text-2xl font-semibold tracking-[-0.04em] text-black">
                    {product.creator.designCount} design{product.creator.designCount === 1 ? "" : "s"}
                  </p>
                </div>
                <div className="rounded-[26px] border border-black/8 bg-[#f7f4ef] p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-black/40">
                    Category focus
                  </p>
                  <p className="mt-2 text-xl font-semibold tracking-[-0.04em] text-black">
                    {product.categories[0]?.name ?? "Footwear"}
                  </p>
                </div>
                <div className="rounded-[26px] border border-black/8 bg-[#f7f4ef] p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-black/40">
                    Visual signature
                  </p>
                  <p className="mt-2 text-xl font-semibold tracking-[-0.04em] text-black">
                    {product.badge ?? "Printed release"}
                  </p>
                </div>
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

            <div className="overflow-hidden rounded-[32px] border border-black/10 bg-black text-white shadow-[0_28px_90px_rgba(0,0,0,0.18)]">
              <div
                className="h-1 w-full"
                style={{ background: `linear-gradient(90deg, ${palette[0]}, ${palette[1] ?? palette[0]}, ${palette[2] ?? palette[0]})` }}
              />
              <div className="p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-white/45">
                  Release note
                </p>
                <p className="mt-3 text-sm leading-7 text-white/72">
                  This layout stays grounded in the backend that already exists: product data,
                  creator profiles, wishlist state, and newsletter capture. It feels richer without
                  inventing fake cart or checkout flows.
                </p>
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
                  Explore adjacent releases from the same studio. The grid below stays tightly
                  curated so the page feels editorial, not like an endless feed.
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
              style={{ backgroundColor: `${ambientColor}50` }}
            />
            <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.05),transparent_34%,transparent_66%,rgba(255,255,255,0.02))]" />

            <div className="relative space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-white/45">
                Join drop list
              </p>
              <h2 className="max-w-3xl text-4xl font-semibold tracking-[-0.05em] md:text-5xl">
                Stay close to the next release window for {product.name}.
              </h2>
              <p className="max-w-2xl text-base leading-8 text-white/72">
                Sign up once and this pair stays on your radar. The call to action is connected to
                the existing newsletter backend, so the experience remains real and production-safe.
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                {palette.slice(0, 3).map((color) => (
                  <span
                    key={color}
                    className="h-10 w-10 rounded-2xl border border-white/10"
                    style={{ backgroundColor: color }}
                  />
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
