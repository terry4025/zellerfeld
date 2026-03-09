'use client'

import { useDeferredValue, useEffect, useState } from 'react'

import type { CatalogSearchResponse } from '@/lib/server/types'

type UseCatalogSearchOptions = {
  query: string
  initialQuery: string
  initialResults: CatalogSearchResponse | null
  limit: number
  enabled?: boolean
  onResolvedQuery?: (query: string) => void
  onClearedQuery?: () => void
}

export function useCatalogSearch({
  query,
  initialQuery,
  initialResults,
  limit,
  enabled = true,
  onResolvedQuery,
  onClearedQuery,
}: UseCatalogSearchOptions) {
  const [results, setResults] = useState<CatalogSearchResponse | null>(initialResults)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const deferredQuery = useDeferredValue(query)

  useEffect(() => {
    setResults(initialResults)
    setError(null)
    setIsLoading(false)
  }, [initialQuery, initialResults])

  useEffect(() => {
    if (!enabled) {
      setIsLoading(false)
      return
    }

    const normalized = deferredQuery.trim()
    const initialNormalized = initialQuery.trim()

    if (normalized === initialNormalized) {
      setResults(initialResults)
      setIsLoading(false)
      setError(null)
      return
    }

    const controller = new AbortController()
    const timer = window.setTimeout(async () => {
      if (!normalized) {
        setResults(null)
        setError(null)
        setIsLoading(false)
        onClearedQuery?.()
        return
      }

      setIsLoading(true)

      try {
        const response = await fetch(`/api/search?q=${encodeURIComponent(normalized)}&limit=${limit}`, {
          cache: 'no-store',
          signal: controller.signal,
        })
        const payload = (await response.json()) as CatalogSearchResponse & { error?: string }

        if (!response.ok) {
          throw new Error(payload.error ?? 'Unable to search right now.')
        }

        setResults(payload)
        setError(null)
        onResolvedQuery?.(normalized)
      } catch (fetchError) {
        if ((fetchError as Error).name === 'AbortError') {
          return
        }

        setError(fetchError instanceof Error ? fetchError.message : 'Unable to search right now.')
      } finally {
        setIsLoading(false)
      }
    }, 180)

    return () => {
      controller.abort()
      window.clearTimeout(timer)
    }
  }, [deferredQuery, enabled, initialQuery, initialResults, limit, onClearedQuery, onResolvedQuery])

  return {
    results,
    isLoading,
    error,
  }
}
