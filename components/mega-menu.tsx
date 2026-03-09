'use client'

import { motion } from 'motion/react'
import Link from 'next/link'
import Image from 'next/image'
import { Footprints } from 'lucide-react'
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

export function MegaMenu({ onClose, categories, collections, featuredProduct }: MegaMenuProps) {
  const shopLinks = [
    { label: 'All Shoes', href: '/shop' },
    ...collections.map((collection) => ({
      label: collection.title,
      href: `/shop?collection=${collection.slug}`,
    })),
    { label: 'Gift Cards', href: '/gift-cards' },
  ]

  const learnLinks = [
    { label: 'FAQ', href: '/#faq' },
    { label: 'Why Zellerfeld', href: '/#why-zellerfeld' },
    { label: 'Submit Design', href: '/submit-design' },
    { label: 'How to scan your feet', href: '/scan-your-feet' },
  ]

  const communityLinks = [
    { label: 'Contact us', href: '/contact' },
    { label: 'Help-Center', href: '/help-center' },
    { label: 'Careers', href: '/careers' },
    { label: 'Selected Creators', href: '/creators' },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="fixed inset-0 z-30 flex flex-col bg-black/95 pt-[calc(var(--site-header-offset)+12px)] text-white backdrop-blur-xl"
    >
      <div className="max-w-[1600px] mx-auto w-full px-6 grid grid-cols-12 gap-8 flex-1 pb-12">
        <div className="col-span-8 grid grid-cols-3 gap-8">
          <div className="flex flex-col gap-4">
            <h3 className="text-2xl font-light text-gray-400 mb-4">Shop</h3>
            {shopLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-4xl font-medium hover:text-gray-300 transition-colors"
                onClick={onClose}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-2xl font-light text-gray-400 mb-4">Categories</h3>
            <div className="flex flex-col gap-3">
              {categories.slice(0, 6).map((category) => (
                <Link
                  key={category.id}
                  href={category.href}
                  className="text-xl font-medium hover:text-gray-300 transition-colors"
                  onClick={onClose}
                >
                  {category.name}
                </Link>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-2xl font-light text-gray-400 mb-4">Learn</h3>
            {learnLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-xl font-medium hover:text-gray-300 transition-colors"
                onClick={onClose}
              >
                {link.label}
              </Link>
            ))}
            <h3 className="text-2xl font-light text-gray-400 mb-2 mt-6">Community</h3>
            {communityLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-xl font-medium hover:text-gray-300 transition-colors"
                onClick={onClose}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        {featuredProduct ? (
          <Link
            href={featuredProduct.href}
            onClick={onClose}
            className="col-span-4 flex flex-col justify-end relative rounded-2xl overflow-hidden bg-zinc-900 group cursor-pointer"
          >
            <Image
              src={featuredProduct.imagePath}
              alt={featuredProduct.name}
              fill
              className="object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500"
              referrerPolicy="no-referrer"
            />
            <div className="relative z-10 p-8 bg-gradient-to-t from-black/80 to-transparent">
              <div className="flex items-center gap-4 mb-2">
                <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-black font-bold">
                  {featuredProduct.logoText ?? featuredProduct.brand.slice(0, 1)}
                </div>
                <div>
                  <h4 className="text-xl font-bold">{featuredProduct.name}</h4>
                  <p className="text-sm text-gray-300">{featuredProduct.creatorName}</p>
                </div>
              </div>
              <p className="text-lg font-medium">{featuredProduct.priceLabel}</p>
            </div>
          </Link>
        ) : (
          <div className="col-span-4 rounded-2xl border border-white/10 bg-zinc-900/80 p-8 text-white/70">
            Featured catalog items will appear here as soon as products are published.
          </div>
        )}
      </div>

      <div className="border-t border-white/10 bg-black/50 py-6">
        <div className="max-w-[1600px] mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 border border-white/20 rounded-full flex items-center justify-center">
              <Footprints size={22} />
            </div>
            <div>
              <h4 className="font-bold text-lg">Engineered for your feet only</h4>
              <p className="text-sm text-gray-400">Scan your feet and get the best of our 3D printed shoes experience.</p>
            </div>
          </div>
          <Link
            href="/scan-your-feet"
            onClick={onClose}
            className="bg-white text-black px-6 py-3 rounded-full font-bold hover:bg-gray-200 transition-colors"
          >
            Learn more
          </Link>
        </div>
      </div>
    </motion.div>
  )
}
