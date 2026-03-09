'use client'

import { FormEvent, startTransition, useEffect, useMemo, useState } from 'react'
import { Loader2, LogOut, UserRound } from 'lucide-react'
import { useRouter } from 'next/navigation'

import type { AccountUser } from '@/lib/server/types'

type AccountExperienceProps = {
  initialUser: AccountUser | null
  authAvailable: boolean
}

type SubmissionState =
  | { type: 'idle' }
  | { type: 'success'; message: string }
  | { type: 'error'; message: string }

export function AccountExperience({ initialUser, authAvailable }: AccountExperienceProps) {
  const router = useRouter()
  const [user, setUser] = useState(initialUser)
  const [mode, setMode] = useState<'sign-in' | 'sign-up'>('sign-in')
  const [displayName, setDisplayName] = useState(initialUser?.displayName ?? '')
  const [email, setEmail] = useState(initialUser?.email ?? '')
  const [password, setPassword] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submissionState, setSubmissionState] = useState<SubmissionState>({ type: 'idle' })

  useEffect(() => {
    setUser(initialUser)
    setDisplayName(initialUser?.displayName ?? '')
    setEmail(initialUser?.email ?? '')
  }, [initialUser])

  const memberSince = useMemo(() => {
    if (!user) {
      return null
    }

    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(new Date(user.createdAt))
  }, [user])

  async function handleAuthSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    setIsSubmitting(true)
    setSubmissionState({ type: 'idle' })

    try {
      const response = await fetch(mode === 'sign-up' ? '/api/auth/sign-up' : '/api/auth/sign-in', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(
          mode === 'sign-up'
            ? {
                displayName,
                email,
                password,
              }
            : {
                email,
                password,
              },
        ),
      })
      const payload = await response.json()

      if (!response.ok) {
        throw new Error(payload.error ?? 'Unable to complete this request.')
      }

      setUser(payload.user)
      setDisplayName(payload.user.displayName)
      setEmail(payload.user.email)
      setPassword('')
      setSubmissionState({
        type: 'success',
        message: mode === 'sign-up' ? 'Account created and signed in.' : 'Signed in successfully.',
      })
      startTransition(() => {
        router.refresh()
      })
    } catch (submitError) {
      setSubmissionState({
        type: 'error',
        message: submitError instanceof Error ? submitError.message : 'Unable to complete this request.',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  async function handleProfileSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    setIsSubmitting(true)
    setSubmissionState({ type: 'idle' })

    try {
      const response = await fetch('/api/account/me', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ displayName }),
      })
      const payload = await response.json()

      if (!response.ok) {
        throw new Error(payload.error ?? 'Unable to save your profile.')
      }

      setUser(payload.user)
      setSubmissionState({ type: 'success', message: 'Profile saved.' })
      startTransition(() => {
        router.refresh()
      })
    } catch (submitError) {
      setSubmissionState({
        type: 'error',
        message: submitError instanceof Error ? submitError.message : 'Unable to save your profile.',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  async function handleSignOut() {
    setIsSubmitting(true)
    setSubmissionState({ type: 'idle' })

    try {
      const response = await fetch('/api/auth/sign-out', {
        method: 'POST',
      })
      const payload = await response.json()

      if (!response.ok) {
        throw new Error(payload.error ?? 'Unable to sign out right now.')
      }

      setUser(null)
      setDisplayName('')
      setEmail('')
      setPassword('')
      setSubmissionState({ type: 'success', message: 'Signed out.' })
      startTransition(() => {
        router.refresh()
      })
    } catch (submitError) {
      setSubmissionState({
        type: 'error',
        message: submitError instanceof Error ? submitError.message : 'Unable to sign out right now.',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  if (!authAvailable) {
    return (
      <div className="rounded-[32px] border border-black/10 bg-white/80 p-8 shadow-[0_20px_80px_rgba(0,0,0,0.06)]">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-black/45">
          Account unavailable
        </p>
        <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-black">
          Account features need the database connection.
        </h2>
        <p className="mt-3 max-w-2xl text-base leading-7 text-black/65">
          The storefront can still run on fallback catalog data, but sign-in and profile features
          require a live database because they create users and sessions.
        </p>
      </div>
    )
  }

  if (user) {
    return (
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-[32px] border border-black/10 bg-black p-8 text-white shadow-[0_24px_80px_rgba(0,0,0,0.16)]">
          <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/10 bg-white/10 text-2xl font-semibold">
            {user.initials || 'U'}
          </div>
          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.22em] text-white/45">
            Signed in
          </p>
          <h2 className="mt-3 text-4xl font-semibold tracking-[-0.05em]">{user.displayName}</h2>
          <p className="mt-3 text-base text-white/72">{user.email}</p>
          <p className="mt-8 text-sm font-medium text-white/55">Member since {memberSince}</p>
          <button
            type="button"
            onClick={handleSignOut}
            disabled={isSubmitting}
            className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/10 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-black disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? <Loader2 size={16} className="animate-spin" /> : <LogOut size={16} />}
            Sign out
          </button>
        </div>

        <form
          onSubmit={handleProfileSave}
          className="rounded-[32px] border border-black/10 bg-white/80 p-8 shadow-[0_20px_80px_rgba(0,0,0,0.06)]"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-black/45">
            Profile
          </p>
          <div className="mt-6 grid gap-5">
            <label className="space-y-2">
              <span className="text-sm font-semibold text-black/65">Display name</span>
              <input
                type="text"
                value={displayName}
                onChange={(event) => setDisplayName(event.target.value)}
                className="w-full rounded-3xl border border-black/10 bg-black/[0.03] px-5 py-3 text-black outline-none transition-colors focus:border-black/30"
              />
            </label>
            <label className="space-y-2">
              <span className="text-sm font-semibold text-black/65">Email</span>
              <input
                type="email"
                value={email}
                readOnly
                className="w-full rounded-3xl border border-black/10 bg-black/[0.03] px-5 py-3 text-black/55 outline-none"
              />
            </label>
          </div>

          {submissionState.type !== 'idle' ? (
            <p
              className={`mt-5 text-sm font-medium ${
                submissionState.type === 'success' ? 'text-green-600' : 'text-red-600'
              }`}
            >
              {submissionState.message}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-8 inline-flex items-center justify-center rounded-full bg-black px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-black/85 disabled:cursor-not-allowed disabled:bg-black/45"
          >
            {isSubmitting ? 'Saving...' : 'Save profile'}
          </button>
        </form>
      </div>
    )
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
      <div className="rounded-[32px] border border-black/10 bg-black p-8 text-white shadow-[0_24px_80px_rgba(0,0,0,0.16)]">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-white/65">
          <UserRound size={16} />
          Account access
        </div>
        <h2 className="mt-6 text-4xl font-semibold tracking-[-0.05em]">
          Sign in to keep your profile ready for future scan-based flows.
        </h2>
        <p className="mt-4 max-w-xl text-base leading-7 text-white/72">
          This is a real account system backed by Prisma, password hashing, and cookie sessions. It
          stays intentionally narrow for now: identity and profile only.
        </p>
      </div>

      <div className="rounded-[32px] border border-black/10 bg-white/80 p-8 shadow-[0_20px_80px_rgba(0,0,0,0.06)]">
        <div className="flex gap-2 rounded-full border border-black/10 bg-black/[0.03] p-1">
          {(['sign-in', 'sign-up'] as const).map((entry) => (
            <button
              key={entry}
              type="button"
              onClick={() => {
                setMode(entry)
                setSubmissionState({ type: 'idle' })
              }}
              className={`flex-1 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                mode === entry ? 'bg-black text-white' : 'text-black/65 hover:bg-white'
              }`}
            >
              {entry === 'sign-in' ? 'Sign in' : 'Create account'}
            </button>
          ))}
        </div>

        <form onSubmit={handleAuthSubmit} className="mt-8 grid gap-5">
          {mode === 'sign-up' ? (
            <label className="space-y-2">
              <span className="text-sm font-semibold text-black/65">Display name</span>
              <input
                type="text"
                value={displayName}
                onChange={(event) => setDisplayName(event.target.value)}
                className="w-full rounded-3xl border border-black/10 bg-black/[0.03] px-5 py-3 text-black outline-none transition-colors focus:border-black/30"
              />
            </label>
          ) : null}
          <label className="space-y-2">
            <span className="text-sm font-semibold text-black/65">Email</span>
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="w-full rounded-3xl border border-black/10 bg-black/[0.03] px-5 py-3 text-black outline-none transition-colors focus:border-black/30"
              autoComplete="email"
            />
          </label>
          <label className="space-y-2">
            <span className="text-sm font-semibold text-black/65">Password</span>
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="w-full rounded-3xl border border-black/10 bg-black/[0.03] px-5 py-3 text-black outline-none transition-colors focus:border-black/30"
              autoComplete={mode === 'sign-up' ? 'new-password' : 'current-password'}
            />
          </label>

          {submissionState.type !== 'idle' ? (
            <p
              className={`text-sm font-medium ${
                submissionState.type === 'success' ? 'text-green-600' : 'text-red-600'
              }`}
            >
              {submissionState.message}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center justify-center rounded-full bg-black px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-black/85 disabled:cursor-not-allowed disabled:bg-black/45"
          >
            {isSubmitting ? (
              <span className="inline-flex items-center gap-2">
                <Loader2 size={16} className="animate-spin" />
                Working...
              </span>
            ) : mode === 'sign-up' ? (
              'Create account'
            ) : (
              'Sign in'
            )}
          </button>
        </form>
      </div>
    </div>
  )
}
