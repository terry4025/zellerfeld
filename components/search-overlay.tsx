'use client'

import { startTransition, useEffect, useMemo, useRef, useState } from 'react'
import { Loader2 } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useRouter } from 'next/navigation'

import { useCatalogSearch } from '@/lib/client/use-catalog-search'
import type {
  CategorySummary,
} from '@/lib/server/types'
import type { CollectionKindValue } from '@/lib/shared/catalog'

type SearchOverlayProps = {
  isOpen: boolean
  onClose: () => void
  categories: CategorySummary[]
  collections: Array<{
    id: string
    slug: string
    kind: CollectionKindValue
    title: string
  }>
}

function toCollectionLabel(title: string) {
  if (title === 'Featured New Releases') {
    return 'Featured New Releases catalog'
  }

  if (title === 'Top 10') {
    return 'Top 10 catalog'
  }

  return `${title} catalog`
}

export function SearchOverlay({ isOpen, onClose, categories, collections }: SearchOverlayProps) {
  const router = useRouter()
  const inputRef = useRef<HTMLInputElement | null>(null)
  const [query, setQuery] = useState('')

  const emptySuggestions = useMemo(() => {
    const pageSuggestions = [
      { label: 'Catalog', href: '/shop' },
      ...collections.slice(0, 3).map((collection) => ({
        label: toCollectionLabel(collection.title),
        href: `/shop?collection=${collection.slug}`,
      })),
    ]
    const categorySuggestions = categories.slice(0, 2).map((category) => ({
      label: `${category.name} category`,
      href: category.href,
    }))

    return [...pageSuggestions, ...categorySuggestions]
  }, [categories, collections])

  const { results, isLoading, error } = useCatalogSearch({
    query,
    initialQuery: '',
    initialResults: null,
    limit: 5,
    enabled: isOpen,
  })

  useEffect(() => {
    if (!isOpen) return

    const timer = window.setTimeout(() => {
      inputRef.current?.focus()
    }, 120)

    return () => window.clearTimeout(timer)
  }, [isOpen])

  const navigateTo = (href: string) => {
    startTransition(() => {
      router.push(href)
    })
    onClose()
  }

  const submitSearch = () => {
    const normalized = query.trim()
    if (!normalized) {
      return
    }

    navigateTo(`/search?q=${encodeURIComponent(normalized)}`)
  }

  const topProduct = results?.products[0] ?? null

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-30 bg-[linear-gradient(180deg,rgba(10,10,10,0.78),rgba(10,10,10,0.35))] pt-[calc(var(--site-header-offset)+18px)] backdrop-blur-[18px]"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: -24, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -18, scale: 0.985 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="mx-auto w-[calc(100%-2rem)] max-w-[1880px] overflow-hidden rounded-[28px] border border-black/10 bg-[#d9d6d5] text-black shadow-[0_40px_120px_rgba(0,0,0,0.22)]"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="px-5 pb-10 pt-10 md:px-9 md:pb-12 md:pt-12">
              <div className="flex items-start gap-4">
                <div className="min-w-0 flex-1">
                  <input
                    ref={inputRef}
                    type="search"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter') {
                        event.preventDefault()
                        submitSearch()
                      }
                    }}
                    placeholder="Type what you're looking for"
                    className="w-full border-none bg-transparent text-[clamp(2rem,3vw,3.35rem)] font-light tracking-[-0.05em] text-black outline-none placeholder:text-black/38"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setQuery('')
                    inputRef.current?.focus()
                  }}
                  className="pt-3 text-base font-semibold text-black/82 transition-opacity hover:opacity-60"
                >
                  Clear
                </button>
              </div>

              <div className="mt-4 h-px bg-black/45" />

              <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(280px,0.48fr)]">
                <div className="space-y-7">
                  <div className="flex items-center gap-3">
                    <h2 className="text-[2rem] font-medium tracking-[-0.05em]">Suggestions</h2>
                    {isLoading ? <Loader2 size={18} className="animate-spin text-black/55" /> : null}
                  </div>

                  {!query.trim() ? (
                    <div className="space-y-3 text-[1.2rem] text-black/44">
                      {emptySuggestions.map((suggestion) => (
                        <button
                          key={suggestion.href}
                          type="button"
                          onClick={() => navigateTo(suggestion.href)}
                          className="block text-left transition-colors hover:text-black"
                        >
                          {suggestion.label}
                        </button>
                      ))}
                    </div>
                  ) : null}

                  {error ? <p className="text-sm font-medium text-red-700">{error}</p> : null}

                  {query.trim() && results ? (
                    <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">
                      <div className="space-y-3">
                        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-black/42">
                          Pages
                        </p>
                        <div className="space-y-3">
                          {results.pages.length ? (
                            results.pages.map((page) => (
                              <button
                                key={page.id}
                                type="button"
                                onClick={() => navigateTo(page.href)}
                                className="block text-left"
                              >
                                <span className="block text-[1.02rem] font-medium tracking-[-0.02em] text-black transition-colors hover:text-black/58">
                                  {page.title}
                                </span>
                                <span className="block text-sm text-black/44">{page.description}</span>
                              </button>
                            ))
                          ) : (
                            <p className="text-sm text-black/44">No page matches.</p>
                          )}
                        </div>
                      </div>

                      <div className="space-y-3">
                        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-black/42">
                          Products
                        </p>
                        <div className="space-y-3">
                          {results.products.length ? (
                            results.products.map((product) => (
                              <button
                                key={product.id}
                                type="button"
                                onClick={() => navigateTo(product.href)}
                                className="block text-left"
                              >
                                <span className="block text-[1.02rem] font-medium tracking-[-0.02em] text-black transition-colors hover:text-black/58">
                                  {product.name}
                                </span>
                                <span className="block text-sm text-black/44">{product.creatorName}</span>
                              </button>
                            ))
                          ) : (
                            <p className="text-sm text-black/44">No product matches.</p>
                          )}
                        </div>
                      </div>

                      <div className="space-y-3">
                        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-black/42">
                          Creators
                        </p>
                        <div className="space-y-3">
                          {results.creators.length ? (
                            results.creators.map((creator) => (
                              <button
                                key={creator.id}
                                type="button"
                                onClick={() => navigateTo(creator.href)}
                                className="block text-left"
                              >
                                <span className="block text-[1.02rem] font-medium tracking-[-0.02em] text-black transition-colors hover:text-black/58">
                                  {creator.name}
                                </span>
                                <span className="block text-sm text-black/44">
                                  {creator.designCount} designs
                                </span>
                              </button>
                            ))
                          ) : (
                            <p className="text-sm text-black/44">No creator matches.</p>
                          )}
                        </div>
                      </div>

                      <div className="space-y-3">
                        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-black/42">
                          Categories
                        </p>
                        <div className="space-y-3">
                          {results.categories.length ? (
                            results.categories.map((category) => (
                              <button
                                key={category.id}
                                type="button"
                                onClick={() => navigateTo(category.href)}
                                className="block text-left"
                              >
                                <span className="block text-[1.02rem] font-medium tracking-[-0.02em] text-black transition-colors hover:text-black/58">
                                  {category.name}
                                </span>
                                <span className="block text-sm text-black/44">
                                  {category.productCount} products
                                </span>
                              </button>
                            ))
                          ) : (
                            <p className="text-sm text-black/44">No category matches.</p>
                          )}
                        </div>
                      </div>
                    </div>
                  ) : null}

                  {query.trim() && results && results.total === 0 && !isLoading ? (
                    <p className="text-base text-black/54">
                      No live matches for &quot;{query.trim()}&quot;.
                    </p>
                  ) : null}
                </div>

                <div className="rounded-[26px] border border-black/10 bg-black/[0.04] p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-black/42">
                    Live search
                  </p>
                  <h3 className="mt-4 text-[1.6rem] font-medium tracking-[-0.05em] text-black">
                    Search overlay is connected to the same catalog backend as `/search`.
                  </h3>
                  <p className="mt-4 text-sm leading-6 text-black/55">
                    Type to fetch direct page routes plus product, creator, and category
                    suggestions from the live API, then continue into the full discovery page when
                    needed.
                  </p>

                  {topProduct ? (
                    <button
                      type="button"
                      onClick={() => navigateTo(topProduct.href)}
                      className="mt-8 block w-full rounded-[24px] bg-white p-5 text-left shadow-[0_18px_40px_rgba(0,0,0,0.08)] transition-transform hover:-translate-y-0.5"
                    >
                      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-black/40">
                        Top hit
                      </p>
                      <p className="mt-3 text-xl font-medium tracking-[-0.04em] text-black">
                        {topProduct.name}
                      </p>
                      <p className="mt-1 text-sm text-black/48">{topProduct.creatorName}</p>
                      <p className="mt-6 text-sm font-semibold text-black">{topProduct.priceLabel}</p>
                    </button>
                  ) : (
                    <div className="mt-8 rounded-[24px] bg-white/75 p-5">
                      <p className="text-sm text-black/55">
                        Press Enter to open the full search page with your current query.
                      </p>
                    </div>
                  )}

                  {query.trim() ? (
                    <button
                      type="button"
                      onClick={submitSearch}
                      className="mt-5 rounded-full bg-black px-5 py-3 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
                    >
                      Open full results
                    </button>
                  ) : null}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
