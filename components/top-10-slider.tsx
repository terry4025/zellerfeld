'use client'

import { useCallback } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import Image from 'next/image'
import Link from 'next/link'
import { ChevronLeft, ChevronRight } from 'lucide-react'

import { WishlistButton } from '@/components/storefront/wishlist-button'
import { shouldBypassImageOptimization } from '@/lib/shared/image-optimization'
import type { ProductSummary } from '@/lib/server/types'

type Top10SliderProps = {
  products: ProductSummary[]
}

function getStatusTone(product: ProductSummary) {
  if (product.status === 'SOLD_OUT') {
    return 'border-white/15 bg-white/10 text-white'
  }

  return 'border-lime-300/30 bg-lime-300 text-black'
}

export function Top10Slider({ products }: Top10SliderProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: 'start', containScroll: 'trimSnaps' })

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev()
  }, [emblaApi])

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext()
  }, [emblaApi])

  if (!products.length) {
    return (
      <section className="mx-auto max-w-[1600px] px-6 py-24">
        <h2 className="mb-6 text-3xl font-medium">Top 10</h2>
        <p className="text-gray-600">No catalog items are available yet.</p>
      </section>
    )
  }

  return (
    <section className="mx-auto max-w-[1600px] px-6 py-24">
      <div className="overflow-hidden rounded-[40px] border border-white/10 bg-[#050505] text-white shadow-[0_40px_120px_rgba(0,0,0,0.28)]">
        <div className="grid gap-8 border-b border-white/10 px-6 py-8 md:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/45">
              Ranked now
            </p>
            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.06em] md:text-5xl">
              Top 10
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-white/65 md:text-base">
              This section now reads like a live leaderboard. It is built for the strongest
              silhouettes in the catalog right now, with ranking, visual identity, and palette
              cues doing more of the work than a generic product grid.
            </p>
          </div>

          <div className="flex items-center justify-between gap-4 lg:justify-end">
            <div className="grid grid-cols-2 gap-3 text-sm text-white/62 sm:max-w-[320px]">
              <div className="rounded-[22px] border border-white/10 bg-white/5 px-4 py-4">
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/40">
                  Read
                </p>
                <p className="mt-2 leading-6">Ranking-first, darker, sharper, less like a storefront rail.</p>
              </div>
              <div className="rounded-[22px] border border-white/10 bg-white/5 px-4 py-4">
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/40">
                  Focus
                </p>
                <p className="mt-2 leading-6">The most dominant products get the strongest visual presence.</p>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={scrollPrev}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-white/12 bg-white/5 transition-colors hover:bg-white hover:text-black"
                aria-label="Previous ranked products"
              >
                <ChevronLeft size={22} />
              </button>
              <button
                onClick={scrollNext}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-white/12 bg-white/5 transition-colors hover:bg-white hover:text-black"
                aria-label="Next ranked products"
              >
                <ChevronRight size={22} />
              </button>
            </div>
          </div>
        </div>

        <div className="overflow-hidden px-6 py-6 md:px-8 md:py-8" ref={emblaRef}>
          <div className="flex gap-5">
            {products.map((product, index) => (
              <div
                key={product.id}
                className="min-w-0 flex-[0_0_88%] sm:flex-[0_0_52%] xl:flex-[0_0_33%]"
              >
                <Link
                  href={product.href}
                  className="group block h-full overflow-hidden rounded-[32px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.03))] transition-all duration-300 hover:border-white/18 hover:bg-[linear-gradient(180deg,rgba(255,255,255,0.12),rgba(255,255,255,0.04))]"
                >
                  <div className="relative min-h-[440px]">
                    <div
                      className="absolute inset-x-0 top-0 h-52 opacity-90 blur-3xl"
                      style={{
                        background: `radial-gradient(circle at top, ${product.accentColors[0] ?? '#7f7f7f'}88, transparent 68%)`,
                      }}
                    />

                    <div className="relative flex items-start justify-between px-5 pt-5">
                      <div className="rounded-full border border-white/12 bg-white/8 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/72">
                        Rank {String(index + 1).padStart(2, '0')}
                      </div>
                      <WishlistButton productId={product.id} size="sm" />
                    </div>

                    <div className="relative flex justify-center px-6 pb-2 pt-4">
                      <div className="absolute left-5 top-2 text-[140px] font-semibold leading-none tracking-[-0.1em] text-white/[0.06]">
                        {String(index + 1).padStart(2, '0')}
                      </div>
                      <div className="relative h-[240px] w-full max-w-[360px]">
                        <Image
                          src={product.imagePath}
                          alt={product.name}
                          fill
                          className="object-contain transition-transform duration-500 group-hover:scale-[1.04]"
                          referrerPolicy="no-referrer"
                          unoptimized={shouldBypassImageOptimization(product.imagePath)}
                        />
                      </div>
                    </div>

                    <div className="relative mt-2 border-t border-white/10 bg-black/24 px-5 py-5">
                      <div className="flex items-start justify-between gap-4">
                        <div className="min-w-0">
                          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-white/42">
                            {product.brand}
                          </p>
                          <h3 className="mt-2 truncate text-2xl font-semibold tracking-[-0.05em] text-white">
                            {product.name}
                          </h3>
                          <p className="mt-2 truncate text-sm text-white/58">
                            By {product.creatorName}
                          </p>
                        </div>
                        <div className="shrink-0 rounded-[18px] border border-white/10 bg-white/6 px-3 py-2 text-right">
                          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/40">
                            Price
                          </p>
                          <p className="mt-1 text-sm font-semibold text-white">{product.priceLabel}</p>
                        </div>
                      </div>

                      <div className="mt-5 flex items-center justify-between gap-4">
                        <span
                          className={`inline-flex rounded-full border px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] ${getStatusTone(product)}`}
                        >
                          {product.badge ?? product.status.replaceAll('_', ' ')}
                        </span>

                        {product.accentColors.length > 0 ? (
                          <div className="flex items-center gap-1.5">
                            {product.accentColors.slice(0, 4).map((color) => (
                              <span
                                key={`${product.id}-${color}`}
                                className="h-4 w-4 rounded-full border border-white/18 shadow-[inset_0_1px_0_rgba(255,255,255,0.25)]"
                                style={{ backgroundColor: color }}
                              />
                            ))}
                          </div>
                        ) : null}
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-white/10 px-6 py-6 md:px-8">
          <Link
            href="/shop?collection=top-10"
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/14 bg-white px-7 py-3 text-sm font-semibold text-black transition-colors hover:bg-white/88"
          >
            Browse the ranked set
          </Link>
        </div>
      </div>
    </section>
  )
}
