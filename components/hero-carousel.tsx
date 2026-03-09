'use client'

import { useState, useEffect, useRef } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import { motion } from 'motion/react'
import type { HeroSlideDto } from '@/lib/server/types'

type HeroCarouselProps = {
  slides: HeroSlideDto[]
}

export function HeroCarousel({ slides }: HeroCarouselProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true })
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const progressRefs = useRef<(HTMLDivElement | null)[]>([])
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([])

  useEffect(() => {
    if (!emblaApi || !slides.length) return

    const handleSelect = () => {
      const index = emblaApi.selectedScrollSnap()
      setSelectedIndex(index)

      videoRefs.current.forEach((video, i) => {
        if (video) {
          if (i === index) {
            video.currentTime = 0
            if (!isPaused) {
              video.play().catch(e => console.error("Playback failed", e))
            }
          } else {
            video.pause()
          }
        }
      })
    }

    handleSelect()
    emblaApi.on('select', handleSelect)
    return () => {
      emblaApi.off('select', handleSelect)
    }
  }, [emblaApi, isPaused, slides])

  useEffect(() => {
    const activeVideo = videoRefs.current[selectedIndex]

    if (!activeVideo) {
      return
    }

    if (isPaused) {
      activeVideo.pause()
    } else {
      activeVideo.play().catch((error) => console.error("Playback failed", error))
    }
  }, [isPaused, selectedIndex])

  useEffect(() => {
    if (!slides.length) return
    let animationFrameId: number;

    const updateProgress = () => {
      const video = videoRefs.current[selectedIndex];
      const progressBar = progressRefs.current[selectedIndex];

      if (!isPaused && video && progressBar && video.duration) {
        const percentage = (video.currentTime / video.duration) * 100;
        progressBar.style.width = `${percentage}%`;
      }

      // Ensure other progress bars are at 0
      progressRefs.current.forEach((bar, index) => {
        if (bar && index !== selectedIndex) {
          bar.style.width = '0%';
        }
      });

      animationFrameId = requestAnimationFrame(updateProgress);
    };

    animationFrameId = requestAnimationFrame(updateProgress);

    return () => cancelAnimationFrame(animationFrameId);
  }, [isPaused, selectedIndex, slides.length]);

  const handleVideoEnd = () => {
    if (emblaApi && !isPaused) {
      emblaApi.scrollNext()
    }
  }

  if (!slides.length) {
    return (
      <section className="relative h-screen w-full overflow-hidden bg-black text-white">
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-black/40" />
        <div className="absolute inset-0 flex flex-col justify-end pb-32 px-12 max-w-[1600px] mx-auto">
          <div className="max-w-2xl">
            <span className="inline-block px-3 py-1 bg-blue-600 text-white text-xs font-bold rounded-full mb-6 uppercase tracking-wider">
              Zellerfeld
            </span>
            <h1 className="text-7xl md:text-9xl font-bold tracking-tighter mb-4">
              Footwear
            </h1>
            <p className="text-xl md:text-2xl font-medium text-gray-200 mb-8">
              Catalog content will appear here once the database is seeded.
            </p>
          </div>
        </div>
      </section>
    )
  }

  return (
    <div className="relative h-screen w-full overflow-hidden bg-black text-white" ref={emblaRef}>
      <div className="flex h-full">
        {slides.map((slide, index) => (
          <div key={slide.id} className="relative flex-[0_0_100%] h-full min-w-0">
            <video
              ref={(el) => {
                videoRefs.current[index] = el
              }}
              autoPlay={index === 0}
              loop={false}
              muted
              playsInline
              onEnded={index === selectedIndex ? handleVideoEnd : undefined}
              className="absolute inset-0 w-full h-full object-cover"
            >
              <source src={slide.mediaPath} type="video/mp4" />
            </video>

            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />

            <div className="absolute inset-0 flex flex-col justify-end pb-32 px-12 max-w-[1600px] mx-auto">
              <div className="max-w-2xl">
                <span className="inline-block px-3 py-1 bg-blue-600 text-white text-xs font-bold rounded-full mb-6 uppercase tracking-wider">
                  {slide.badge}
                </span>
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  key={`title-${selectedIndex}`}
                  className="text-7xl md:text-9xl font-bold tracking-tighter mb-4"
                >
                  {slide.title}
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  key={`subtitle-${selectedIndex}`}
                  className="text-xl md:text-2xl font-medium text-gray-200 mb-8"
                >
                  {slide.subtitle}
                </motion.p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Progress Bar */}
      <div className="absolute bottom-12 left-0 right-0 px-12 z-20">
        <div className="max-w-[1600px] mx-auto flex gap-4 items-center">
          {slides.map((_, index) => (
            <div key={index} className="flex-1 flex flex-col gap-2">
              <span className={`text-xs font-bold ${index === selectedIndex ? 'text-white' : 'text-white/50'}`}>
                0{index + 1}
              </span>
              <div className="h-1 bg-white/20 rounded-full overflow-hidden">
                <div
                  ref={(el) => {
                    progressRefs.current[index] = el
                  }}
                  className="h-full bg-white"
                  style={{ width: '0%' }}
                />
              </div>
            </div>
          ))}
          <button
            type="button"
            onClick={() => setIsPaused((current) => !current)}
            className="w-8 h-8 flex items-center justify-center text-white/50 hover:text-white transition-colors ml-4 shrink-0"
            aria-label={isPaused ? 'Resume hero video' : 'Pause hero video'}
          >
            {isPaused ? (
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 2.5L11 7L3 11.5V2.5Z" fill="currentColor" />
              </svg>
            ) : (
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="3" height="10" fill="currentColor" />
                <rect x="9" y="2" width="3" height="10" fill="currentColor" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}
