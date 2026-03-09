'use client'

import { useMemo } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { usePathname, useSearchParams } from 'next/navigation'

type SitePageTransitionProps = {
  children: React.ReactNode
}

const EASE_SMOOTH = [0.22, 1, 0.36, 1] as const

export function SitePageTransition({ children }: SitePageTransitionProps) {
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const shouldReduceMotion = useReducedMotion()

  const routeKey = useMemo(() => {
    const query = searchParams.toString()
    return query ? `${pathname}?${query}` : pathname
  }, [pathname, searchParams])

  if (shouldReduceMotion) {
    return <div className="relative">{children}</div>
  }

  return (
    <div className="relative overflow-x-clip">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={routeKey}
          initial={{ opacity: 0, y: 28, scale: 0.992, filter: 'blur(10px)' }}
          animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: -22, scale: 1.008, filter: 'blur(12px)' }}
          transition={{ duration: 0.52, ease: EASE_SMOOTH }}
          className="relative will-change-transform"
        >
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, x: '-18%' }}
            animate={{ opacity: [0, 0.08, 0], x: ['-18%', '0%', '10%'] }}
            exit={{ opacity: [0, 0.06, 0], x: ['0%', '8%', '18%'] }}
            transition={{ duration: 0.68, ease: EASE_SMOOTH, times: [0, 0.38, 1] }}
            className="pointer-events-none absolute inset-0 z-10 bg-[linear-gradient(120deg,transparent_0%,rgba(255,255,255,0.14)_46%,transparent_72%)] mix-blend-screen"
          />
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 1, opacity: 0.18 }}
            animate={{ scaleX: 0, opacity: [0.18, 0.08, 0] }}
            exit={{ scaleX: 1, opacity: [0, 0.08, 0.18] }}
            transition={{ duration: 0.58, ease: EASE_SMOOTH, times: [0, 0.42, 1] }}
            className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px origin-left bg-[linear-gradient(90deg,transparent,rgba(0,0,0,0.45),transparent)]"
          />
          {children}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
