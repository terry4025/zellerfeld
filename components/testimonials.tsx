'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Star } from 'lucide-react'
import type { Swiper as SwiperInstance } from 'swiper'
import { Swiper, SwiperSlide } from 'swiper/react'
import { EffectCoverflow, Pagination } from 'swiper/modules'
import type { TestimonialDto } from '@/lib/server/types'

import 'swiper/css'
import 'swiper/css/effect-coverflow'
import 'swiper/css/pagination'

type TestimonialsProps = {
  testimonials: TestimonialDto[]
}

export function Testimonials({ testimonials }: TestimonialsProps) {
  const [swiper, setSwiper] = useState<SwiperInstance | null>(null)

  if (!testimonials.length) {
    return (
      <section className="py-32 px-6 max-w-[1600px] mx-auto bg-[#E6E6E6] relative overflow-hidden">
        <p className="text-gray-600">Testimonials will appear once content is available.</p>
      </section>
    )
  }

  return (
    <section className="py-32 px-6 max-w-[1600px] mx-auto bg-[#E6E6E6] relative overflow-hidden">
      <Swiper
        onSwiper={setSwiper}
        effect={'coverflow'}
        grabCursor={true}
        centeredSlides={true}
        slidesPerView={'auto'}
        loop={true}
        coverflowEffect={{
          rotate: 35,
          stretch: 0,
          depth: 100,
          modifier: 1,
          slideShadows: false,
          scale: 0.85,
        }}
        modules={[EffectCoverflow, Pagination]}
        className="w-full py-12"
      >
        {testimonials.map((testimonial, index) => (
          <SwiperSlide key={testimonial.id} className="!w-[85%] sm:!w-[60%] lg:!w-[40%]">
            {({ isActive }) => (
              <div
                onClick={() => swiper?.slideToLoop(index)}
                className={`relative aspect-square md:aspect-[4/5] rounded-3xl overflow-hidden p-6 md:p-12 flex items-center justify-center shadow-2xl transition-opacity duration-500 ease-out ${isActive ? 'opacity-100' : 'opacity-70'}`}
                role="button"
                tabIndex={0}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault()
                    swiper?.slideToLoop(index)
                  }
                }}
              >
                {/* Card Wrapper with unique macro-texture background */}
                <Image
                  src={testimonial.imagePath}
                  alt="Texture"
                  fill
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/30" /> {/* Darken overlay for texture */}

                {/* Inner Content Box */}
                <div className="relative z-10 bg-white p-8 md:p-10 rounded-2xl w-full max-w-md shadow-xl flex flex-col justify-between min-h-[60%]">
                  <div>
                    <p className="text-xs text-gray-500 font-medium mb-4 uppercase tracking-wider">
                      {testimonial.company}
                    </p>
                    <h3 className="text-xl md:text-2xl font-bold text-black leading-snug">
                      &quot;{testimonial.quote}&quot;
                    </h3>
                  </div>

                  <div className="flex items-center mt-8">
                    <div className="flex gap-1 items-center">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} size={16} className="fill-black text-black" />
                      ))}
                    </div>
                    <span className="text-sm text-gray-700 ml-2 font-medium">{testimonial.author}</span>
                  </div>
                </div>
              </div>
            )}
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  )
}
