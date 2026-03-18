'use client'

import { useCallback } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import Image from 'next/image'
import Link from 'next/link'
import { ChevronLeft, ChevronRight } from 'lucide-react'

import { WishlistButton } from '@/components/storefront/wishlist-button'
import { shouldBypassImageOptimization } from '@/lib/shared/image-optimization'
import type { ProductSummary } from '@/lib/server/types'

type FeaturedNewReleasesProps = {
  products: ProductSummary[]
}

export function FeaturedNewReleases({ products }: FeaturedNewReleasesProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: 'start', containScroll: 'trimSnaps' })

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev()
  }, [emblaApi])

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext()
  }, [emblaApi])

  if (!products.length) {
    return (
      <section className="mx-auto max-w-[1600px] bg-[#E6E6E6] px-6 py-24">
        <h2 className="mb-6 text-3xl font-medium">Featured New Releases</h2>
        <p className="text-gray-600">No featured releases are available yet.</p>
      </section>
    )
  }

  return (
    <section className="mx-auto max-w-[1600px] bg-[#E6E6E6] px-6 py-24">
      <div className="mb-12 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-black/42">
            Editorial spotlight
          </p>
          <h2 className="mt-4 text-4xl font-semibold tracking-[-0.06em] text-black md:text-5xl">
            Featured New Releases
          </h2>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-black/62 md:text-base">
            This section now behaves like a release spotlight rather than another card rail. Each
            slide gives one pair more space, stronger image presence, and a cleaner product story.
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={scrollPrev}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-black/12 bg-white transition-colors hover:bg-black hover:text-white"
            aria-label="Previous featured release"
          >
            <ChevronLeft size={22} />
          </button>
          <button
            onClick={scrollNext}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-black/12 bg-white transition-colors hover:bg-black hover:text-white"
            aria-label="Next featured release"
          >
            <ChevronRight size={22} />
          </button>
        </div>
      </div>

      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex gap-6">
          {products.map((product, index) => (
            <div key={product.id} className="min-w-0 flex-[0_0_100%] xl:flex-[0_0_86%]">
              <article className="overflow-hidden rounded-[36px] border border-black/10 bg-white shadow-[0_28px_100px_rgba(0,0,0,0.08)]">
                <div className="grid lg:grid-cols-[1.08fr_0.92fr]">
                  <Link
                    href={product.href}
                    className="group relative min-h-[420px] overflow-hidden border-b border-black/8 bg-[#f3efe9] lg:min-h-[560px] lg:border-b-0 lg:border-r"
                  >
                    <div
                      className="absolute left-[10%] top-[10%] h-56 w-56 rounded-full blur-3xl"
                      style={{
                        backgroundColor: `${product.accentColors[0] ?? '#d4d4d4'}88`,
                      }}
                    />
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.94),rgba(255,255,255,0.55)_38%,rgba(226,220,213,0.88)_100%)]" />

                    <div className="absolute left-5 top-5 z-20 flex flex-wrap gap-2">
                      <span className="rounded-full border border-black/10 bg-black px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white">
                        New release
                      </span>
                      {product.badge ? (
                        <span className="rounded-full border border-black/10 bg-white/88 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-black/70">
                          {product.badge}
                        </span>
                      ) : null}
                    </div>

                    <div className="absolute right-5 top-5 z-20">
                      <WishlistButton productId={product.id} size="sm" />
                    </div>

                    <div className="absolute bottom-8 left-6 z-20 text-[120px] font-semibold leading-none tracking-[-0.12em] text-black/[0.07] md:text-[160px]">
                      {String(index + 1).padStart(2, '0')}
                    </div>

                    <div className="relative h-full w-full px-8 pb-12 pt-20 md:px-12 md:pb-14">
                      <div className="relative h-full min-h-[320px] w-full">
                        <Image
                          src={product.imagePath}
                          alt={product.name}
                          fill
                          className="object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                          referrerPolicy="no-referrer"
                          priority={index === 0}
                          unoptimized={shouldBypassImageOptimization(product.imagePath)}
                        />
                      </div>
                    </div>
                  </Link>

                  <div className="flex flex-col justify-between p-6 md:p-8">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-black/42">
                        Release focus
                      </p>
                      <div className="mt-5 flex items-start justify-between gap-4">
                        <div className="min-w-0">
                          <p className="text-sm font-medium uppercase tracking-[0.24em] text-black/44">
                            {product.brand}
                          </p>
                          <h3 className="mt-3 text-4xl font-semibold tracking-[-0.06em] text-black md:text-5xl">
                            {product.name}
                          </h3>
                        </div>
                        <div className="shrink-0 rounded-[22px] border border-black/10 bg-black px-4 py-3 text-right text-white">
                          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/45">
                            Price
                          </p>
                          <p className="mt-1 text-lg font-semibold">{product.priceLabel}</p>
                        </div>
                      </div>

                      <p className="mt-5 text-base leading-8 text-black/66">
                        A cleaner release spotlight built around the object itself. This format puts
                        more weight on image presence, creator context, and palette fidelity instead
                        of repeating the same compact card treatment from other rails.
                      </p>

                      <div className="mt-6 flex flex-wrap gap-2">
                        {product.categories.map((category) => (
                          <span
                            key={`${product.id}-${category.slug}`}
                            className="rounded-full border border-black/10 bg-black/[0.03] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-black/58"
                          >
                            {category.name}
                          </span>
                        ))}
                      </div>

                      <div className="mt-8 grid gap-3 sm:grid-cols-3">
                        <div className="rounded-[24px] border border-black/8 bg-[#f5f1ea] p-4">
                          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-black/42">
                            Creator
                          </p>
                          <p className="mt-2 text-sm font-semibold text-black/78">{product.creatorName}</p>
                        </div>
                        <div className="rounded-[24px] border border-black/8 bg-[#f5f1ea] p-4">
                          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-black/42">
                            Status
                          </p>
                          <p className="mt-2 text-sm font-semibold text-black/78">
                            {product.status.replaceAll('_', ' ')}
                          </p>
                        </div>
                        <div className="rounded-[24px] border border-black/8 bg-[#f5f1ea] p-4">
                          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-black/42">
                            Palette
                          </p>
                          <div className="mt-2 flex gap-1.5">
                            {product.accentColors.slice(0, 4).map((color) => (
                              <span
                                key={`${product.id}-${color}`}
                                className="h-5 w-5 rounded-full border border-black/10"
                                style={{ backgroundColor: color }}
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                      <Link
                        href={product.href}
                        className="inline-flex min-h-12 items-center justify-center rounded-full bg-black px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-black/86"
                      >
                        Open product detail
                      </Link>
                      <Link
                        href="/shop?collection=featured-new-releases"
                        className="inline-flex min-h-12 items-center justify-center rounded-full border border-black/12 bg-white px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-black hover:text-white"
                      >
                        Browse new releases
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
