'use client'

import { motion, useReducedMotion } from 'motion/react'

import { cn } from '@/lib/utils'

type RouteRevealProps = {
  children: React.ReactNode
  className?: string
  delay?: number
}

export function RouteReveal({ children, className, delay = 0 }: RouteRevealProps) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.div
      className={cn(className)}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.45,
        ease: [0.22, 1, 0.36, 1],
        delay,
      }}
    >
      {children}
    </motion.div>
  )
}
