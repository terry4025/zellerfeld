'use client'

import { FormEvent, useState } from 'react'

type SubmissionState =
  | { type: 'idle' }
  | { type: 'success'; message: string }
  | { type: 'error'; message: string }

export function NewsletterForm() {
  const [email, setEmail] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submissionState, setSubmissionState] = useState<SubmissionState>({ type: 'idle' })

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!email.trim()) {
      setSubmissionState({ type: 'error', message: 'Please enter an email address.' })
      return
    }

    setIsSubmitting(true)
    setSubmissionState({ type: 'idle' })

    try {
      const response = await fetch('/api/newsletter/subscribe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      })

      const payload = await response.json()

      if (!response.ok) {
        setSubmissionState({
          type: 'error',
          message: payload.error ?? 'Unable to subscribe right now.',
        })
        return
      }

      setSubmissionState({
        type: 'success',
        message:
          payload.status === 'already_subscribed'
            ? 'You are already subscribed.'
            : 'Thanks. You are now subscribed.',
      })
      setEmail('')
    } catch {
      setSubmissionState({
        type: 'error',
        message: 'Unable to subscribe right now.',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form className="w-full max-w-md" onSubmit={handleSubmit}>
      <div className="flex w-full gap-2">
        <input
          type="email"
          name="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Email"
          className="flex-1 bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder:text-gray-400 focus:outline-none focus:border-white/40 transition-colors"
          autoComplete="email"
          disabled={isSubmitting}
        />
        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-900 disabled:text-white/70 text-white px-8 py-3 rounded-lg font-medium transition-colors"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Saving...' : 'Subscribe'}
        </button>
      </div>

      {submissionState.type !== 'idle' ? (
        <p
          className={`mt-3 text-sm ${
            submissionState.type === 'success' ? 'text-green-400' : 'text-red-400'
          }`}
        >
          {submissionState.message}
        </p>
      ) : null}
    </form>
  )
}
