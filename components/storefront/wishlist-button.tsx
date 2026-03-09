'use client'

import { Heart } from 'lucide-react'

import { useWishlist } from '@/components/storefront/wishlist-provider'
import { cn } from '@/lib/utils'

type WishlistButtonProps = {
  productId: string
  className?: string
  size?: 'sm' | 'md'
}

export function WishlistButton({
  productId,
  className,
  size = 'md',
}: WishlistButtonProps) {
  const { isBootstrapping, isInWishlist, isPending, isSignedIn, toggleWishlist } = useWishlist()
  const active = isInWishlist(productId)

  return (
    <button
      type="button"
      aria-label={active ? 'Remove from wishlist' : 'Save to wishlist'}
      aria-pressed={active}
      onClick={(event) => {
        event.preventDefault()
        event.stopPropagation()
        void toggleWishlist(productId)
      }}
      disabled={isPending || isBootstrapping}
      className={cn(
        'inline-flex items-center justify-center rounded-full border border-black/10 bg-white/90 text-black shadow-sm backdrop-blur-md transition-colors hover:bg-black hover:text-white disabled:cursor-not-allowed disabled:opacity-70',
        size === 'sm' ? 'h-10 w-10' : 'h-12 w-12',
        active ? 'bg-black text-white hover:bg-black/85' : '',
        !isSignedIn ? 'border-white/15 bg-black/60 text-white hover:bg-black/75' : '',
        className,
      )}
    >
      <Heart size={size === 'sm' ? 16 : 18} className={active ? 'fill-current' : ''} />
    </button>
  )
}
