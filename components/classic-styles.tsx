'use client'

import { useCallback } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import Image from 'next/image'
import Link from 'next/link'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { WishlistButton } from '@/components/storefront/wishlist-button'
import { shouldBypassImageOptimization } from '@/lib/shared/image-optimization'
import type { ProductSummary } from '@/lib/server/types'

type ClassicStylesProps = {
  products: ProductSummary[]
}

export function ClassicStyles({ products }: ClassicStylesProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: 'start', containScroll: 'trimSnaps' })

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev()
  }, [emblaApi])

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext()
  }, [emblaApi])

  if (!products.length) {
    return (
      <section className="py-24 px-6 max-w-[1600px] mx-auto bg-[#E6E6E6]">
        <h2 className="text-3xl font-medium mb-6">Classic Styles</h2>
        <p className="text-gray-600">No classic styles are available yet.</p>
      </section>
    )
  }

  return (
    <section className="py-24 px-6 max-w-[1600px] mx-auto bg-[#E6E6E6]">
      <div className="flex items-center justify-between mb-12">
        <h2 className="text-3xl font-medium">Classic Styles</h2>
        <div className="flex gap-2">
          <button
            onClick={scrollPrev}
            className="w-12 h-12 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-200 transition-colors"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={scrollNext}
            className="w-12 h-12 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-200 transition-colors"
          >
            <ChevronRight size={24} />
          </button>
        </div>
      </div>

      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex gap-6">
          {products.map((product) => (
            <div key={product.id} className="flex-[0_0_100%] sm:flex-[0_0_50%] lg:flex-[0_0_25%] min-w-0">
              <Link href={product.href} className="bg-white rounded-[24px] h-[400px] flex flex-col group cursor-pointer overflow-hidden shadow-sm hover:shadow-md transition-shadow relative">

                <div className="relative w-full h-[65%] overflow-hidden bg-[#F5F5F5]">
                  <Image
                    src={product.imagePath}
                    alt={product.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500 z-10"
                    referrerPolicy="no-referrer"
                    unoptimized={shouldBypassImageOptimization(product.imagePath)}
                  />
                  {product.badge && (
                    <div className="absolute top-4 left-4 z-20">
                      <span className="px-3 py-1 rounded-full text-xs font-bold text-black bg-white uppercase tracking-wider shadow-sm">
                        {product.badge}
                      </span>
                    </div>
                  )}
                  <div className="absolute right-4 top-4 z-20">
                    <WishlistButton productId={product.id} size="sm" />
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-end bg-white relative z-20">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-black text-white rounded-lg flex items-center justify-center font-bold text-sm shrink-0">
                      {product.logoText ?? product.brand.slice(0, 1)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-lg leading-tight truncate text-black">{product.name}</h3>
                      <p className="text-sm text-gray-500 truncate">By {product.creatorName}</p>
                      <p className="font-medium mt-1 text-black">{product.priceLabel}</p>
                    </div>
                  </div>
                </div>

              </Link>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-12 flex justify-center">
        <Link
          href="/shop?collection=classic-styles"
          className="bg-white border border-gray-200 hover:border-gray-300 text-black px-12 py-4 rounded-full font-bold transition-all shadow-sm hover:shadow-md w-full max-w-md text-center"
        >
          See All
        </Link>
      </div>
    </section>
  )
}
