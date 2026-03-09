'use client'

import Link from 'next/link'

import { CatalogGrid } from '@/components/storefront/catalog-grid'
import { useWishlist } from '@/components/storefront/wishlist-provider'
import type { ProductSummary } from '@/lib/server/types'

type WishlistPageClientProps = {
  initialItems: ProductSummary[]
  signedIn: boolean
}

export function WishlistPageClient({ initialItems, signedIn }: WishlistPageClientProps) {
  const { count, isBootstrapping, productIds } = useWishlist()
  const displayCount = signedIn && isBootstrapping ? initialItems.length : count
  const items =
    signedIn && !isBootstrapping
      ? initialItems.filter((item) => productIds.includes(item.id))
      : initialItems

  if (!signedIn) {
    return (
      <div className="rounded-[32px] border border-black/10 bg-white/80 p-8 shadow-[0_20px_80px_rgba(0,0,0,0.06)]">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-black/45">
          Sign in required
        </p>
        <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-black">
          Your saved products live inside your account.
        </h2>
        <p className="mt-3 max-w-2xl text-base leading-7 text-black/65">
          Sign in first, then tap the heart button on any product card or detail page to save it.
        </p>
        <div className="mt-6">
          <Link
            href="/account"
            className="inline-flex items-center justify-center rounded-full bg-black px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-black/85"
          >
            Open account
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="rounded-[32px] border border-black/10 bg-white/80 px-6 py-5 shadow-[0_20px_80px_rgba(0,0,0,0.05)]">
        <p className="text-sm font-medium text-black/55">
          Saved products: <span className="font-semibold text-black">{displayCount}</span>
        </p>
      </div>
      <CatalogGrid
        products={items}
        emptyTitle="Your wishlist is still empty."
        emptyDescription="Tap the heart button on any product card or detail page to save it here."
        emptyAction={{ label: "Browse the catalog", href: "/shop" }}
      />
    </div>
  )
}
