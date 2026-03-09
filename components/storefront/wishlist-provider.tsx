'use client'

import {
  createContext,
  startTransition,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'
import { useRouter } from 'next/navigation'

import type {
  StorefrontBootstrapResponse,
  WishlistResponse,
} from '@/lib/server/types'

type WishlistContextValue = {
  productIds: string[]
  count: number
  user: StorefrontBootstrapResponse['user']
  isSignedIn: boolean
  isPending: boolean
  isBootstrapping: boolean
  refreshSession: () => Promise<StorefrontBootstrapResponse>
  toggleWishlist: (productId: string) => Promise<void>
  isInWishlist: (productId: string) => boolean
}

const WishlistContext = createContext<WishlistContextValue | null>(null)

type WishlistProviderProps = {
  children: React.ReactNode
}

export function StorefrontSessionProvider({ children }: WishlistProviderProps) {
  const router = useRouter()
  const [user, setUser] = useState<StorefrontBootstrapResponse['user']>(null)
  const [productIds, setProductIds] = useState<string[]>([])
  const [isPending, setIsPending] = useState(false)
  const [isBootstrapping, setIsBootstrapping] = useState(true)

  const refreshSession = useCallback(async () => {
    const response = await fetch('/api/storefront/bootstrap', {
      cache: 'no-store',
    })
    const payload = (await response.json()) as StorefrontBootstrapResponse & { error?: string }

    if (!response.ok) {
      throw new Error(payload.error ?? 'Unable to restore the storefront session.')
    }

    setUser(payload.user)
    setProductIds(payload.wishlistProductIds)

    return payload
  }, [])

  useEffect(() => {
    let active = true

    void refreshSession()
      .catch(() => {
        if (!active) {
          return
        }

        setUser(null)
        setProductIds([])
      })
      .finally(() => {
        if (active) {
          setIsBootstrapping(false)
        }
      })

    return () => {
      active = false
    }
  }, [refreshSession])

  const value = useMemo<WishlistContextValue>(() => ({
    user,
    productIds,
    count: productIds.length,
    isSignedIn: Boolean(user),
    isPending,
    isBootstrapping,
    refreshSession,
    isInWishlist: (productId: string) => productIds.includes(productId),
    toggleWishlist: async (productId: string) => {
      if (isBootstrapping) {
        return
      }

      if (!user) {
        startTransition(() => {
          router.push('/account', { scroll: false })
        })
        return
      }

      setIsPending(true)

      try {
        const isSaved = productIds.includes(productId)
        const response = await fetch('/api/wishlist/items', {
          method: isSaved ? 'DELETE' : 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ productId }),
        })
        const payload = (await response.json()) as WishlistResponse & { error?: string }

        if (!response.ok) {
          if (response.status === 401) {
            setUser(null)
            setProductIds([])
          }

          throw new Error(payload.error ?? 'Unable to update wishlist.')
        }

        setProductIds(payload.productIds)
      } finally {
        setIsPending(false)
      }
    },
  }), [isBootstrapping, isPending, productIds, refreshSession, router, user])

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>
}

export const WishlistProvider = StorefrontSessionProvider

export function useStorefrontSession() {
  const context = useContext(WishlistContext)

  if (!context) {
    throw new Error('useStorefrontSession must be used inside StorefrontSessionProvider.')
  }

  return context
}

export function useWishlist() {
  return useStorefrontSession()
}
