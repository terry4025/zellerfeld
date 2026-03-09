'use client'

import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useMemo, useState } from 'react'

type LoaderMode = 'full' | 'compact' | 'reduced'

type LoaderSettings = {
  visibleMs: number
  exitMs: number
  stageDelay: number
  stageDuration: number
  chamberDelay: number
  chamberDuration: number
  beamDelay: number
  beamDuration: number
  wordmarkDelay: number
  taglineDelay: number
  progressDelay: number
  progressDuration: number
  ambientDuration: number
  exitLift: string
  exitBlur: string
  statusLabel: string
}

const SESSION_KEY = 'zellerfeld-loader-seen'
const LOADER_ASSET = '/images/Zellerfeld in the wild Image 1.png'
const EASE_OUT = [0.22, 1, 0.36, 1] as const
const EASE_SMOOTH = [0.16, 1, 0.3, 1] as const

const LOADER_SETTINGS: Record<LoaderMode, LoaderSettings> = {
  full: {
    visibleMs: 4320,
    exitMs: 1320,
    stageDelay: 0.08,
    stageDuration: 1.62,
    chamberDelay: 0.42,
    chamberDuration: 2.04,
    beamDelay: 0.52,
    beamDuration: 2.1,
    wordmarkDelay: 1.74,
    taglineDelay: 2.28,
    progressDelay: 0.38,
    progressDuration: 3.36,
    ambientDuration: 11.4,
    exitLift: '-17%',
    exitBlur: '18px',
    statusLabel: 'Initializing additive chamber',
  },
  compact: {
    visibleMs: 2220,
    exitMs: 912,
    stageDelay: 0.02,
    stageDuration: 0.94,
    chamberDelay: 0.12,
    chamberDuration: 1.1,
    beamDelay: 0.18,
    beamDuration: 1.15,
    wordmarkDelay: 0.65,
    taglineDelay: 0.98,
    progressDelay: 0.14,
    progressDuration: 1.58,
    ambientDuration: 8.64,
    exitLift: '-12%',
    exitBlur: '12px',
    statusLabel: 'Resuming fabrication flow',
  },
  reduced: {
    visibleMs: 912,
    exitMs: 504,
    stageDelay: 0,
    stageDuration: 0.42,
    chamberDelay: 0.08,
    chamberDuration: 0.48,
    beamDelay: 0,
    beamDuration: 0,
    wordmarkDelay: 0.14,
    taglineDelay: 0.22,
    progressDelay: 0,
    progressDuration: 0.5,
    ambientDuration: 0,
    exitLift: '-8%',
    exitBlur: '6px',
    statusLabel: 'Preparing experience',
  },
}

function LoaderBackground({ mode, settings }: { mode: LoaderMode; settings: LoaderSettings }) {
  const animated = mode !== 'reduced'

  return (
    <>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_32%),radial-gradient(circle_at_bottom,rgba(255,255,255,0.04),transparent_38%),linear-gradient(180deg,#020202_0%,#050505_42%,#0d0d0d_100%)]" />

      <motion.div
        className="absolute left-[-12%] top-[-8%] h-[42vw] w-[42vw] rounded-full bg-white/[0.08] blur-[120px]"
        animate={
          animated
            ? {
                x: [0, 36, -18, 0],
                y: [0, 18, -12, 0],
                opacity: [0.45, 0.7, 0.5, 0.45],
              }
            : undefined
        }
        transition={{
          duration: settings.ambientDuration || 0.01,
          repeat: animated ? Number.POSITIVE_INFINITY : 0,
          ease: 'easeInOut',
        }}
      />

      <motion.div
        className="absolute bottom-[-24%] right-[-14%] h-[38vw] w-[38vw] rounded-full bg-[#d7d1c0]/[0.13] blur-[140px]"
        animate={
          animated
            ? {
                x: [0, -28, 18, 0],
                y: [0, -12, 12, 0],
                opacity: [0.42, 0.62, 0.52, 0.42],
              }
            : undefined
        }
        transition={{
          duration: settings.ambientDuration * 0.82 || 0.01,
          repeat: animated ? Number.POSITIVE_INFINITY : 0,
          ease: 'easeInOut',
        }}
      />

      <div className="loader-grid-floor absolute inset-x-[-18%] bottom-[-42%] h-[120%] opacity-45" />
      <div className="loader-grid-noise absolute inset-0 opacity-35" />
      <div className="loader-vignette absolute inset-0" />
    </>
  )
}

function LoaderStatus({ settings, mode }: { settings: LoaderSettings; mode: LoaderMode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: settings.stageDelay, duration: 0.55, ease: EASE_OUT }}
      className="mb-7 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.42em] text-white/42 md:mb-8"
    >
      <span className="inline-flex h-2.5 w-2.5 rounded-full border border-white/20 bg-white/70 shadow-[0_0_12px_rgba(255,255,255,0.45)]" />
      <span>{settings.statusLabel}</span>
      <span className="text-white/22">/</span>
      <span>{mode === 'full' ? 'Cinematic Print' : mode === 'compact' ? 'Fast Resume' : 'Reduced Motion'}</span>
    </motion.div>
  )
}

function LoaderBrandMark({ settings, mode }: { settings: LoaderSettings; mode: LoaderMode }) {
  const beamEnabled = mode !== 'reduced'

  return (
    <div className="relative flex w-full max-w-[min(86vw,820px)] flex-col items-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.935, y: 28 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ delay: settings.stageDelay, duration: settings.stageDuration, ease: EASE_OUT }}
        className="relative flex h-[420px] w-full items-center justify-center md:h-[500px]"
      >
        <motion.span
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: settings.stageDelay + 0.15, duration: settings.stageDuration + 0.2, ease: EASE_OUT }}
          className="pointer-events-none absolute text-[clamp(10rem,28vw,23rem)] font-black tracking-[-0.14em] text-white/[0.06] select-none"
        >
          Z
        </motion.span>

        <motion.div
          initial={{ opacity: 0, scale: 0.97, y: 14 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: settings.chamberDelay, duration: settings.chamberDuration, ease: EASE_SMOOTH }}
          className="relative h-[72%] w-[min(84vw,620px)] overflow-hidden rounded-[34px] border border-white/10 bg-white/[0.03] shadow-[0_30px_90px_rgba(0,0,0,0.38)]"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.16),transparent_42%),linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.02)_35%,rgba(255,255,255,0.06))]" />

          {/* Loader art is intentionally rendered as eager img to avoid optimizer latency on first reveal. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={LOADER_ASSET}
            alt=""
            aria-hidden="true"
            loading="eager"
            fetchPriority="high"
            decoding="sync"
            className="pointer-events-none absolute inset-0 h-full w-full scale-[1.04] object-cover object-center opacity-25 blur-xl saturate-0"
          />

          <motion.img
            initial={{ opacity: 0, scale: 1.08, filter: 'blur(16px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            transition={{ delay: settings.chamberDelay + 0.08, duration: settings.chamberDuration * 0.82, ease: EASE_SMOOTH }}
            src={LOADER_ASSET}
            alt="Zellerfeld silhouette"
            loading="eager"
            fetchPriority="high"
            decoding="sync"
            className="absolute inset-0 h-full w-full object-cover object-center grayscale brightness-[0.78] contrast-[1.18] saturate-0 will-change-transform"
            style={{ willChange: 'transform, opacity, filter' }}
          />

          <motion.div
            initial={{ scaleY: 1 }}
            animate={{ scaleY: 0 }}
            transition={{ delay: settings.chamberDelay + 0.02, duration: settings.chamberDuration * 0.88, ease: EASE_SMOOTH }}
            className="absolute inset-0 origin-bottom bg-[linear-gradient(180deg,#050505_0%,rgba(5,5,5,0.94)_62%,rgba(5,5,5,0.55)_100%)]"
          />

          <motion.div
            initial={{ opacity: 0.9 }}
            animate={{ opacity: 0 }}
            transition={{ delay: settings.chamberDelay + 0.16, duration: settings.chamberDuration * 0.52, ease: EASE_OUT }}
            className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.22),rgba(255,255,255,0.04)_32%,transparent_58%)] mix-blend-screen"
          />

          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.08),rgba(0,0,0,0.32))]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_28%,rgba(0,0,0,0.42)_100%)]" />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: settings.chamberDelay + 0.12, duration: settings.chamberDuration * 0.68, ease: EASE_OUT }}
            className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-[linear-gradient(180deg,transparent,rgba(0,0,0,0.42))]"
          />

          {beamEnabled ? (
            <>
              <motion.div
                initial={{ y: '118%', opacity: 0 }}
                animate={{ y: ['118%', '-12%'], opacity: [0, 1, 1, 0] }}
                transition={{
                  delay: settings.beamDelay,
                  duration: settings.beamDuration,
                  ease: EASE_SMOOTH,
                  times: [0, 0.08, 0.84, 1],
                }}
                className="pointer-events-none absolute left-[-8%] right-[-8%] h-[3px] rounded-full bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.98),transparent)] shadow-[0_0_22px_rgba(255,255,255,0.85)]"
              />
              <motion.div
                initial={{ x: '-42%', opacity: 0 }}
                animate={{ x: ['-42%', '142%'], opacity: [0, 0.55, 0] }}
                transition={{
                  delay: settings.beamDelay + 0.18,
                  duration: settings.beamDuration * 0.86,
                  ease: EASE_SMOOTH,
                }}
                className="pointer-events-none absolute inset-y-0 w-[36%] bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.24),transparent)] mix-blend-screen"
              />
            </>
          ) : null}

          <motion.div
            initial={{ clipPath: 'inset(100% 0 0 0)' }}
            animate={{ clipPath: 'inset(0% 0 0 0)' }}
            transition={{ delay: settings.chamberDelay + 0.15, duration: settings.chamberDuration * 0.86, ease: EASE_SMOOTH }}
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
          >
            <span className="text-[clamp(8rem,22vw,17rem)] font-black tracking-[-0.14em] text-white/[0.12] mix-blend-screen">
              Z
            </span>
          </motion.div>

        </motion.div>

        <motion.div
          initial={{ opacity: 0, scaleX: 0.84 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ delay: settings.chamberDelay + 0.12, duration: settings.chamberDuration, ease: EASE_OUT }}
          className="pointer-events-none absolute bottom-[14%] h-px w-[min(78vw,680px)] bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.3),transparent)]"
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: settings.wordmarkDelay, duration: 0.85, ease: EASE_OUT }}
        className="flex flex-col items-center text-center"
      >
        <p className="text-[clamp(2rem,4vw,3.6rem)] font-semibold uppercase tracking-[0.24em] text-white">
          Zellerfeld
        </p>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: settings.taglineDelay, duration: 0.75, ease: EASE_OUT }}
          className="mt-4 max-w-[36rem] text-xs font-medium uppercase tracking-[0.42em] text-white/42 md:text-sm"
        >
          Printed shoes on every foot
        </motion.p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: settings.progressDelay, duration: 0.45 }}
        className="mt-12 flex w-[min(68vw,360px)] flex-col gap-3"
      >
        <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.34em] text-white/34">
          <span>Materializing</span>
          <span>{mode === 'full' ? '01/01' : 'Resume'}</span>
        </div>
        <div className="h-[2px] overflow-hidden rounded-full bg-white/10">
          <motion.div
            initial={{ scaleX: 0, opacity: 0.72 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ delay: settings.progressDelay, duration: settings.progressDuration, ease: EASE_OUT }}
            className="h-full origin-left bg-[linear-gradient(90deg,rgba(255,255,255,0.36),rgba(255,255,255,1)_42%,rgba(255,255,255,0.4))]"
          />
        </div>
      </motion.div>
    </div>
  )
}

export function InitialLoader() {
  const [mode, setMode] = useState<LoaderMode | null>(null)
  const [isPresent, setIsPresent] = useState(true)
  const [isExiting, setIsExiting] = useState(false)

  const settings = useMemo(
    () => (mode ? LOADER_SETTINGS[mode] : LOADER_SETTINGS.full),
    [mode],
  )

  useEffect(() => {
    if (typeof window === 'undefined') {
      return
    }

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const nextMode: LoaderMode = mediaQuery.matches
      ? 'reduced'
      : window.sessionStorage.getItem(SESSION_KEY) === '1'
        ? 'compact'
        : 'full'

    if (nextMode === 'full') {
      window.sessionStorage.setItem(SESSION_KEY, '1')
    }

    const modeFrame = window.requestAnimationFrame(() => {
      setMode(nextMode)
    })

    const nextSettings = LOADER_SETTINGS[nextMode]
    const exitTimer = window.setTimeout(() => {
      setIsExiting(true)
    }, nextSettings.visibleMs)
    const removeTimer = window.setTimeout(() => {
      setIsPresent(false)
    }, nextSettings.visibleMs + nextSettings.exitMs)

    return () => {
      window.cancelAnimationFrame(modeFrame)
      window.clearTimeout(exitTimer)
      window.clearTimeout(removeTimer)
    }
  }, [])

  useEffect(() => {
    const html = document.documentElement
    const body = document.body

    if (isPresent) {
      html.style.overflow = 'hidden'
      body.style.overflow = 'hidden'
    } else {
      html.style.overflow = ''
      body.style.overflow = ''
    }

    return () => {
      html.style.overflow = ''
      body.style.overflow = ''
    }
  }, [isPresent])

  if (!isPresent) {
    return null
  }

  return (
    <AnimatePresence>
      <motion.div
        key={`loader-${mode ?? 'boot'}`}
        initial={{ opacity: 1 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.22 }}
        data-loader-root="true"
        data-loader-mode={mode ?? 'boot'}
        className="fixed inset-0 z-[100] overflow-hidden bg-[#050505] text-white"
      >
        <motion.div
          animate={
            isExiting
              ? {
                  opacity: 0,
                  y: settings.exitLift,
                  scale: 1.02,
                  filter: `blur(${settings.exitBlur})`,
                }
              : {
                  opacity: 1,
                  y: '0%',
                  scale: 1,
                  filter: 'blur(0px)',
                }
          }
          transition={{ duration: settings.exitMs / 1000, ease: EASE_OUT }}
          className="absolute inset-0"
        >
          <LoaderBackground mode={mode ?? 'full'} settings={settings} />

          <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 pb-14 pt-16">
            {mode ? (
              <>
                <LoaderStatus settings={settings} mode={mode} />
                <LoaderBrandMark settings={settings} mode={mode} />
              </>
            ) : (
              <div className="h-[560px] w-full" />
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
