'use client'

import { useState, useEffect } from 'react'
import { Search, Heart, User, X, Grid2X2 } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'motion/react'
import { MegaMenu } from './mega-menu'
import type { AccountUser, CategorySummary, ProductSummary } from '@/lib/server/types'
import type { CollectionKindValue } from '@/lib/shared/catalog'

type HeaderProps = {
  categories: CategorySummary[]
  collections: Array<{
    id: string
    slug: string
    kind: CollectionKindValue
    title: string
  }>
  featuredProduct: ProductSummary | null
  currentUser: AccountUser | null
}

export function Header({ categories, collections, featuredProduct, currentUser }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false)
  const pathname = usePathname()
  const isHomePage = pathname === '/'

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const useSolidHeader = !isHomePage || isScrolled || isMegaMenuOpen

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-[var(--announcement-height)] z-40 transition-all duration-300 ${
          useSolidHeader
            ? 'bg-black/92 backdrop-blur-md text-white'
            : 'bg-transparent text-white'
        }`}
      >
        <div className="mx-auto flex min-h-[var(--site-header-height)] max-w-[1600px] items-center justify-between px-6 relative">
          <div className="flex items-center">
            <button
              onClick={() => setIsMegaMenuOpen(!isMegaMenuOpen)}
              className="flex items-center gap-2 bg-white/10 hover:bg-white/20 transition-colors rounded-full px-4 py-2 text-sm font-medium backdrop-blur-sm"
            >
              {isMegaMenuOpen ? <X size={16} /> : <Grid2X2 size={16} />}
              <span>Shop</span>
            </button>
          </div>

          <Link href="/" className="absolute left-1/2 -translate-x-1/2 flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg border-2 border-current flex items-center justify-center">
              <span className="font-bold text-lg leading-none">Z</span>
            </div>
            <span className="font-bold text-xl tracking-tight">zellerfeld</span>
          </Link>

          <div className="flex items-center gap-3">
            <Link
              href="/search"
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors backdrop-blur-sm"
            >
              <Search size={18} />
            </Link>
            <Link
              href="/account"
              className="flex max-w-[180px] items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-medium backdrop-blur-sm transition-colors hover:bg-white/20"
            >
              <User size={16} />
              <span className="truncate">{currentUser?.displayName ?? 'Account'}</span>
            </Link>
            <Link
              href="/wishlist"
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors backdrop-blur-sm"
            >
              <Heart size={18} />
            </Link>
          </div>
        </div>
      </header>
      
      <AnimatePresence>
        {isMegaMenuOpen && (
          <MegaMenu
            categories={categories}
            collections={collections}
            featuredProduct={featuredProduct}
            onClose={() => setIsMegaMenuOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  )
}
