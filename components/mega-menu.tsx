'use client'

import { motion } from 'motion/react'
import Link from 'next/link'
import Image from 'next/image'
import { ChevronRight, Footprints } from 'lucide-react'

import { shouldBypassImageOptimization } from '@/lib/shared/image-optimization'
import type { CategorySummary, ProductSummary } from '@/lib/server/types'
import type { CollectionKindValue } from '@/lib/shared/catalog'

type MegaMenuProps = {
  onClose: () => void
  categories: CategorySummary[]
  collections: Array<{
    id: string
    slug: string
    kind: CollectionKindValue
    title: string
  }>
  featuredProduct: ProductSummary | null
}

function getCollectionHref(slug: string) {
  return `/shop?collection=${slug}`
}

function getCollectionLabel(title: string) {
  if (title === 'Featured New Releases') {
    return 'New in'
  }

  if (title === 'Top 10') {
    return 'Trending'
  }

  return title
}

export function MegaMenu({ onClose, categories, collections, featuredProduct }: MegaMenuProps) {
  const shopLinks = [
    { label: 'By Category', href: '/categories', tone: 'muted' as const, withArrow: true },
    ...collections.slice(0, 3).map((collection, index) => ({
      label: index === 0 ? getCollectionLabel(collection.title) : getCollectionLabel(collection.title),
      href: getCollectionHref(collection.slug),
      tone: 'default' as const,
      withArrow: false,
    })),
    { label: 'All shoes', href: '/shop', tone: 'default' as const, withArrow: false },
    { label: 'Gift card', href: '/gift-cards', tone: 'default' as const, withArrow: false },
  ]

  const learnLinks = [
    { label: 'FAQ', href: '/#faq' },
    { label: 'Why Zellerfeld', href: '/#why-zellerfeld' },
    { label: 'Submit design', href: '/submit-design' },
    { label: 'How to scan your feet', href: '/scan-your-feet' },
  ]

  const communityLinks = [
    { label: 'Contact us', href: '/contact' },
    { label: 'Instagram', href: '/creators' },
    { label: 'Discord', href: '/submit-design' },
    { label: 'Careers', href: '/careers' },
  ]

  const categoryChips = categories.slice(0, 6)

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-30 bg-[linear-gradient(180deg,rgba(10,10,10,0.76),rgba(10,10,10,0.28))] pt-[calc(var(--site-header-offset)+14px)] backdrop-blur-[18px]"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: -22, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -16, scale: 0.985 }}
        transition={{ duration: 0.22, ease: 'easeOut' }}
        className="mx-auto flex w-[calc(100%-2rem)] max-w-[1880px] flex-col overflow-hidden rounded-[28px] border border-black/10 bg-[#d9d6d5] text-black shadow-[0_40px_120px_rgba(0,0,0,0.22)]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="grid min-h-[540px] grid-cols-1 lg:grid-cols-[1.55fr_1fr]">
          <div className="grid grid-cols-1 border-black/12 lg:grid-cols-3 lg:border-r">
            <div className="border-black/12 px-6 py-10 lg:border-r lg:px-5 xl:px-8">
              <h3 className="text-[clamp(2.1rem,2.8vw,3rem)] font-medium tracking-[-0.06em] text-black">
                Shop
              </h3>
              <div className="mt-6 space-y-3">
                {shopLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={onClose}
                    className={`flex items-center gap-2 text-[1.02rem] transition-colors hover:text-black ${
                      link.tone === 'muted' ? 'text-black/44' : 'text-black/58'
                    }`}
                  >
                    <span>{link.label}</span>
                    {link.withArrow ? <ChevronRight size={14} className="text-black/28" /> : null}
                  </Link>
                ))}
              </div>
            </div>

            <div className="border-t border-black/12 px-6 py-10 lg:border-r lg:border-t-0 lg:px-5 xl:px-8">
              <h3 className="text-[clamp(2.1rem,2.8vw,3rem)] font-medium tracking-[-0.06em] text-black">
                Learn
              </h3>
              <div className="mt-6 space-y-3">
                {learnLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={onClose}
                    className="block text-[1.02rem] text-black/58 transition-colors hover:text-black"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>

              <div className="mt-10">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-black/35">
                  Categories
                </p>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  {categoryChips.map((category) => (
                    <Link
                      key={category.id}
                      href={category.href}
                      onClick={onClose}
                      className="rounded-full border border-black/10 px-3 py-1.5 text-xs font-semibold text-black/55 transition-colors hover:border-black/25 hover:text-black"
                    >
                      {category.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="border-t border-black/12 px-6 py-10 lg:border-t-0 lg:px-5 xl:px-8">
              <h3 className="text-[clamp(2.1rem,2.8vw,3rem)] font-medium tracking-[-0.06em] text-black">
                Community
              </h3>
              <div className="mt-6 space-y-3">
                {communityLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={onClose}
                    className="block text-[1.02rem] text-black/58 transition-colors hover:text-black"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="relative min-h-[340px] bg-black/10">
            {featuredProduct ? (
              <Link href={featuredProduct.href} onClick={onClose} className="group absolute inset-0">
                <Image
                  src={featuredProduct.imagePath}
                  alt={featuredProduct.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  referrerPolicy="no-referrer"
                  unoptimized={shouldBypassImageOptimization(featuredProduct.imagePath)}
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.04),rgba(0,0,0,0.5))]" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-5 p-6 text-white">
                  <div className="flex items-start gap-4">
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-[18px] bg-white/86 text-xl font-semibold text-black shadow-[0_10px_30px_rgba(0,0,0,0.2)]">
                      {featuredProduct.logoText ?? featuredProduct.brand.slice(0, 1)}
                    </div>
                    <div>
                      <p className="text-[1.45rem] font-medium tracking-[-0.04em]">
                        {featuredProduct.name}
                      </p>
                      <p className="mt-1 text-[1.1rem] text-white/84">{featuredProduct.creatorName}</p>
                      <p className="mt-1.5 text-[1.1rem] font-medium text-white">
                        {featuredProduct.priceLabel}
                      </p>
                    </div>
                  </div>
                </div>
              </Link>
            ) : (
              <div className="flex h-full items-end p-8 text-black/55">
                Featured catalog items will appear here as soon as products are published.
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-6 border-t border-black/10 bg-white/16 px-6 py-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-black/14 bg-white/50">
              <Footprints size={22} className="text-black/82" />
            </div>
            <div>
              <h4 className="text-lg font-semibold tracking-[-0.03em] text-black">
                Engineered for your feet only
              </h4>
              <p className="text-sm text-black/62">
                Scan your feet and get the best of our 3D printed shoes experience.
              </p>
            </div>
          </div>
          <Link
            href="/scan-your-feet"
            onClick={onClose}
            className="inline-flex items-center justify-center rounded-2xl bg-black px-7 py-4 text-base font-semibold text-white transition-transform hover:-translate-y-0.5"
          >
            Learn more
          </Link>
        </div>
      </motion.div>
    </motion.div>
  )
}
