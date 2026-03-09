'use client'

import { startTransition, useDeferredValue, useEffect, useState } from 'react'
import { Loader2, Search } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

import { CatalogGrid } from '@/components/storefront/catalog-grid'
import type {
  CatalogSearchResponse,
  CategorySummary,
  ProductCollectionDto,
} from '@/lib/server/types'

type CatalogSearchExperienceProps = {
  initialQuery: string
  initialResults: CatalogSearchResponse | null
  categories: CategorySummary[]
  collections: ProductCollectionDto[]
}

export function CatalogSearchExperience({
  initialQuery,
  initialResults,
  categories,
  collections,
}: CatalogSearchExperienceProps) {
  const router = useRouter()
  const [query, setQuery] = useState(initialQuery)
  const [results, setResults] = useState<CatalogSearchResponse | null>(initialResults)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const deferredQuery = useDeferredValue(query)

  useEffect(() => {
    setQuery(initialQuery)
    setResults(initialResults)
    setError(null)
  }, [initialQuery, initialResults])

  useEffect(() => {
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
        startTransition(() => {
          router.replace('/search', { scroll: false })
        })
        return
      }

      setIsLoading(true)

      try {
        const response = await fetch(`/api/search?q=${encodeURIComponent(normalized)}&limit=6`, {
          cache: 'no-store',
          signal: controller.signal,
        })
        const payload = (await response.json()) as CatalogSearchResponse & { error?: string }

        if (!response.ok) {
          throw new Error(payload.error ?? 'Unable to search right now.')
        }

        setResults(payload)
        setError(null)
        startTransition(() => {
          router.replace(`/search?q=${encodeURIComponent(normalized)}`, { scroll: false })
        })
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
  }, [deferredQuery, initialQuery, initialResults, router])

  const hasQuery = query.trim().length > 0
  const hasResults =
    (results?.products.length ?? 0) +
      (results?.creators.length ?? 0) +
      (results?.categories.length ?? 0) >
    0

  return (
    <div className="space-y-10">
      <div className="rounded-[32px] border border-black/10 bg-white/80 p-6 shadow-[0_20px_80px_rgba(0,0,0,0.06)] md:p-8">
        <div className="flex flex-col gap-4">
          <label className="space-y-3">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-black/45">
              Search the catalog
            </span>
            <div className="flex items-center gap-3 rounded-[28px] border border-black/10 bg-black/[0.03] px-5 py-4">
              <Search size={18} className="text-black/45" />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search products, creators, or categories"
                className="w-full bg-transparent text-base text-black outline-none placeholder:text-black/35"
                autoFocus
              />
              {isLoading ? <Loader2 size={18} className="animate-spin text-black/45" /> : null}
            </div>
          </label>
          <p className="text-sm leading-6 text-black/60">
            Search is live across products, creators, and categories. Results update without
            kicking you back to the top of the page.
          </p>
          {error ? <p className="text-sm font-medium text-red-600">{error}</p> : null}
        </div>
      </div>

      {!hasQuery ? (
        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="rounded-[32px] border border-black/10 bg-white/75 p-6 shadow-[0_20px_80px_rgba(0,0,0,0.05)]">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-black/45">
              Suggested categories
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              {categories.map((category) => (
                <Link
                  key={category.id}
                  href={category.href}
                  className="rounded-full border border-black/10 bg-black/[0.03] px-4 py-2 text-sm font-semibold text-black transition-colors hover:bg-black hover:text-white"
                >
                  {category.name}
                </Link>
              ))}
            </div>
          </div>
          <div className="rounded-[32px] border border-black/10 bg-black p-6 text-white shadow-[0_24px_80px_rgba(0,0,0,0.16)]">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/45">
              Curated jump-in
            </p>
            <div className="mt-5 space-y-3">
              {collections.map((collection) => (
                <Link
                  key={collection.id}
                  href={`/shop?collection=${collection.slug}`}
                  className="flex items-center justify-between rounded-3xl border border-white/10 bg-white/5 px-4 py-4 text-sm font-semibold transition-colors hover:bg-white/10"
                >
                  <span>{collection.title}</span>
                  <span className="text-white/45">{collection.items.length} items</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      ) : null}

      {hasQuery && !hasResults && !isLoading ? (
        <div className="rounded-[32px] border border-dashed border-black/15 bg-white/60 px-6 py-12 text-center shadow-[0_20px_70px_rgba(0,0,0,0.04)]">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-black/45">
            No matches
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-black">
            Nothing matched &quot;{query.trim()}&quot;.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-base leading-7 text-black/65">
            Try a broader creator name, a simpler product term, or jump back into one of the live
            shop collections below.
          </p>
        </div>
      ) : null}

      {results?.products.length ? (
        <section className="space-y-5">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-black/45">
                Products
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-[-0.04em] text-black">
                Product results
              </h2>
            </div>
            <p className="text-sm font-medium text-black/45">{results.products.length} results</p>
          </div>
          <CatalogGrid products={results.products} animateKey={`search:${results.query}`} />
        </section>
      ) : null}

      {results?.creators.length ? (
        <section className="space-y-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-black/45">
              Creators
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-[-0.04em] text-black">
              Creator results
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {results.creators.map((creator) => (
              <Link
                key={creator.id}
                href={creator.href}
                className="rounded-[28px] border border-black/10 bg-white/80 p-6 shadow-[0_18px_60px_rgba(0,0,0,0.05)] transition-transform duration-300 hover:-translate-y-1"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-black/45">
                  Creator
                </p>
                <h3 className="mt-4 text-2xl font-semibold tracking-[-0.04em] text-black">
                  {creator.name}
                </h3>
                <p className="mt-3 line-clamp-3 text-sm leading-6 text-black/65">
                  {creator.bio ?? 'This creator is part of the printed-footwear catalog.'}
                </p>
                <p className="mt-6 text-sm font-semibold text-black/55">
                  {creator.designCount} published designs
                </p>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      {results?.categories.length ? (
        <section className="space-y-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-black/45">
              Categories
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-[-0.04em] text-black">
              Category results
            </h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {results.categories.map((category) => (
              <Link
                key={category.id}
                href={category.href}
                className="rounded-[28px] border border-black/10 bg-white/80 p-6 shadow-[0_18px_60px_rgba(0,0,0,0.05)] transition-transform duration-300 hover:-translate-y-1"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-black/45">
                  Category
                </p>
                <h3 className="mt-4 text-2xl font-semibold tracking-[-0.04em] text-black">
                  {category.name}
                </h3>
                <p className="mt-3 text-sm leading-6 text-black/65">
                  {category.description ?? 'Live category route connected to the storefront.'}
                </p>
                <p className="mt-6 text-sm font-semibold text-black/55">
                  {category.productCount} products
                </p>
              </Link>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  )
}
