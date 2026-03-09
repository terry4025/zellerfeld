'use client'

import { useEffect, useState } from 'react'

export function AnnouncementBar() {
  const [isAtTop, setIsAtTop] = useState(true)

  useEffect(() => {
    const handleScroll = () => {
      setIsAtTop(window.scrollY <= 4)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div
      className={`fixed inset-x-0 top-0 z-50 flex min-h-[var(--announcement-height)] items-center justify-center bg-[#111111] px-4 text-center text-xs font-medium tracking-wide text-white transition-all duration-300 ease-out ${
        isAtTop
          ? 'pointer-events-auto translate-y-0 opacity-100'
          : 'pointer-events-none -translate-y-full opacity-0'
      }`}
      aria-hidden={!isAtTop}
    >
      Join the footwear revolution
    </div>
  )
}
