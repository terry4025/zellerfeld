'use client'

import { useEffect, useRef, useState } from 'react'
import { Search, Heart, User, X, Grid2X2 } from 'lucide-react'
import Link from 'next/link'
import dynamic from 'next/dynamic'
import { AnimatePresence } from 'motion/react'
import { useWishlist } from '@/components/storefront/wishlist-provider'
import type { CategorySummary, ProductSummary } from '@/lib/server/types'
import type { CollectionKindValue } from '@/lib/shared/catalog'

const MegaMenu = dynamic(() => import('./mega-menu').then((module) => module.MegaMenu), {
  loading: () => null,
})

const SearchOverlay = dynamic(
  () => import('./search-overlay').then((module) => module.SearchOverlay),
  {
    loading: () => null,
  },
)

type HeaderProps = {
  categories: CategorySummary[]
  collections: Array<{
    id: string
    slug: string
    kind: CollectionKindValue
    title: string
  }>
  featuredProduct: ProductSummary | null
}

export function Header({ categories, collections, featuredProduct }: HeaderProps) {
  const [isAtTop, setIsAtTop] = useState(true)
  const [isHeaderVisible, setIsHeaderVisible] = useState(true)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const lastScrollYRef = useRef(0)
  const { count, user } = useWishlist()
  const isOverlayOpen = isMenuOpen || isSearchOpen
  const isVisible = isHeaderVisible || isOverlayOpen

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      const previousScrollY = lastScrollYRef.current
      const atTop = currentScrollY <= 4

      setIsAtTop(atTop)

      if (atTop) {
        setIsHeaderVisible(true)
      } else if (currentScrollY < previousScrollY) {
        setIsHeaderVisible(true)
      } else if (currentScrollY > previousScrollY) {
        setIsHeaderVisible(false)
      }

      lastScrollYRef.current = currentScrollY
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const html = document.documentElement
    const body = document.body

    if (isOverlayOpen) {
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
  }, [isOverlayOpen])

  const toggleMenu = () => {
    setIsMenuOpen((current) => {
      const next = !current
      if (next) {
        setIsSearchOpen(false)
      }
      return next
    })
  }

  const toggleSearch = () => {
    setIsSearchOpen((current) => {
      const next = !current
      if (next) {
        setIsMenuOpen(false)
      }
      return next
    })
  }

  return (
    <>
      <header
        className={`fixed left-0 right-0 z-40 text-white transition-[top,opacity,filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isVisible ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
        style={{
          top: isAtTop ? 'var(--announcement-height)' : '0px',
          opacity: isVisible ? 1 : 0,
          filter: isVisible ? 'blur(0px)' : 'blur(10px)',
        }}
      >
        <div
          className="mx-auto grid min-h-[var(--site-header-height)] max-w-[1600px] grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center px-6 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            transform: isVisible
              ? 'translate3d(0, 0px, 0) scale(1)'
              : 'translate3d(0, -26px, 0) scale(0.985)',
          }}
        >
          <div
            className="flex min-w-0 items-center gap-2.5 justify-self-start transition-[transform,opacity,filter] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translate3d(0, 0px, 0)' : 'translate3d(-18px, -10px, 0)',
              filter: isVisible ? 'blur(0px)' : 'blur(8px)',
              transitionDelay: isVisible ? '30ms' : '0ms',
            }}
          >
            <button
              type="button"
              onClick={toggleMenu}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/72 text-black backdrop-blur-md transition-colors hover:bg-white"
              aria-label={isMenuOpen ? 'Close menu overlay' : 'Open menu overlay'}
            >
              {isMenuOpen ? <X size={17} /> : <Grid2X2 size={17} />}
            </button>
            <Link
              href="/shop"
              className="rounded-full bg-white/72 px-4 py-2.5 text-sm font-medium text-black backdrop-blur-md transition-colors hover:bg-white"
            >
              Shop
            </Link>
          </div>

          <Link
            href="/"
            className="flex items-center justify-self-center gap-2 opacity-90 transition-[transform,opacity,filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:opacity-100"
            style={{
              opacity: isVisible ? 0.9 : 0,
              transform: isVisible
                ? 'translate3d(0, 0px, 0)'
                : 'translate3d(0, -18px, 0) scale(0.96)',
              filter: isVisible ? 'blur(0px)' : 'blur(10px)',
              transitionDelay: isVisible ? '80ms' : '0ms',
            }}
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-lg border-2 border-current">
              <span className="font-bold text-lg leading-none">Z</span>
            </div>
            <span className="font-bold text-xl tracking-tight">zellerfeld</span>
          </Link>

          <div
            className="flex min-w-0 items-center gap-3 justify-self-end transition-[transform,opacity,filter] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translate3d(0, 0px, 0)' : 'translate3d(18px, -10px, 0)',
              filter: isVisible ? 'blur(0px)' : 'blur(8px)',
              transitionDelay: isVisible ? '55ms' : '0ms',
            }}
          >
            <button
              type="button"
              onClick={toggleSearch}
              className={`flex h-10 w-10 items-center justify-center rounded-full transition-colors ${
                isSearchOpen
                  ? 'bg-black text-white'
                  : 'bg-white/72 text-black backdrop-blur-md hover:bg-white'
              }`}
              aria-label={isSearchOpen ? 'Close search overlay' : 'Open search overlay'}
            >
              {isSearchOpen ? <X size={17} /> : <Search size={18} />}
            </button>
            <Link
              href="/account"
              className="flex max-w-[180px] items-center gap-2 rounded-full bg-white/72 px-4 py-2.5 text-sm font-medium text-black backdrop-blur-md transition-colors hover:bg-white"
            >
              <User size={16} />
              <span className="truncate">{user?.displayName ?? 'Account'}</span>
            </Link>
            <Link
              href="/wishlist"
              className="relative flex h-10 w-10 items-center justify-center rounded-full bg-white/72 text-black transition-colors backdrop-blur-md hover:bg-white"
            >
              <Heart size={18} />
              {count > 0 ? (
                <span className="absolute -right-1 -top-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#d9ff43] px-1 text-[10px] font-bold text-black">
                  {count}
                </span>
              ) : null}
            </Link>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {isMenuOpen ? (
          <MegaMenu
            categories={categories}
            collections={collections}
            featuredProduct={featuredProduct}
            onClose={() => setIsMenuOpen(false)}
          />
        ) : null}
      </AnimatePresence>

      <SearchOverlay
        key={isSearchOpen ? 'search-open' : 'search-closed'}
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        categories={categories}
        collections={collections}
      />
    </>
  )
}
