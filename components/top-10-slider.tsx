'use client'

import { useCallback } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import Image from 'next/image'
import Link from 'next/link'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { WishlistButton } from '@/components/storefront/wishlist-button'
import type { ProductSummary } from '@/lib/server/types'

type Top10SliderProps = {
  products: ProductSummary[]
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
      <section className="py-24 px-6 max-w-[1600px] mx-auto">
        <h2 className="text-3xl font-medium mb-6">Top 10</h2>
        <p className="text-gray-600">No catalog items are available yet.</p>
      </section>
    )
  }

  return (
    <section className="py-24 px-6 max-w-[1600px] mx-auto">
      <div className="flex items-center justify-between mb-12">
        <h2 className="text-3xl font-medium">Top 10</h2>
        <div className="flex gap-2">
          <button
            onClick={scrollPrev}
            className="w-12 h-12 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition-colors"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={scrollNext}
            className="w-12 h-12 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition-colors"
          >
            <ChevronRight size={24} />
          </button>
        </div>
      </div>

      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex gap-6">
          {products.map((product, index) => (
            <div key={product.id} className="flex-[0_0_100%] sm:flex-[0_0_50%] lg:flex-[0_0_25%] min-w-0">
              <Link href={product.href} className="bg-white rounded-[24px] h-[400px] flex flex-col group cursor-pointer overflow-hidden shadow-sm hover:shadow-md transition-shadow relative">

                <div className="relative w-full h-[65%] overflow-hidden bg-[#F5F5F5]">
                  <div className="absolute -top-10 -left-6 text-[300px] font-bold text-black/[0.05] leading-none select-none z-0 pointer-events-none tracking-tighter">
                    {index + 1}
                  </div>

                  <Image
                    src={product.imagePath}
                    alt={product.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500 z-10"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 z-20">
                    <span className={`px-4 py-1.5 rounded-md text-[11px] font-black uppercase tracking-[0.15em] shadow-sm backdrop-blur-md ${product.badge === 'Sold Out'
                        ? 'bg-black/60 text-white border border-white/20'
                        : 'bg-[#C6FF00] text-black border border-black/10'
                      }`}>
                      {product.badge}
                    </span>
                  </div>
                  <div className="absolute right-4 top-4 z-20">
                    <WishlistButton productId={product.id} size="sm" />
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-end bg-white relative z-20">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center font-bold text-sm overflow-hidden relative shrink-0">
                      {product.logoImagePath ? (
                        <Image src={product.logoImagePath} alt={product.brand} fill className="object-cover" referrerPolicy="no-referrer" />
                      ) : (
                        <span>{product.logoText ?? product.brand.slice(0, 1)}</span>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-lg leading-tight truncate">{product.name}</h3>
                      <p className="text-sm text-gray-500 truncate">By {product.creatorName}</p>
                      <p className="font-medium mt-1">{product.priceLabel}</p>
                    </div>
                  </div>

                  {product.accentColors.length > 0 && (
                    <div className="absolute bottom-6 right-6 flex gap-1">
                      {product.accentColors.map((color, i) => (
                        <div
                          key={i}
                          className="w-4 h-4 rounded-full border border-gray-300 shadow-sm"
                          style={{ backgroundColor: color }}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-12 flex justify-center">
        <Link
          href="/shop?collection=top-10"
          className="bg-white border border-gray-200 hover:border-gray-300 text-black px-12 py-4 rounded-full font-bold transition-all shadow-sm hover:shadow-md w-full max-w-md text-center"
        >
          See All
        </Link>
      </div>
    </section>
  )
}
