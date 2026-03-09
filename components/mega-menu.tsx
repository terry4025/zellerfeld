'use client'

import { motion } from 'motion/react'
import Link from 'next/link'
import Image from 'next/image'

export function MegaMenu({ onClose }: { onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="fixed inset-0 z-30 pt-[100px] bg-black/95 text-white backdrop-blur-xl flex flex-col"
    >
      <div className="max-w-[1600px] mx-auto w-full px-6 grid grid-cols-12 gap-8 flex-1 pb-12">
        <div className="col-span-8 grid grid-cols-3 gap-8">
          {/* Shop Column */}
          <div className="flex flex-col gap-4">
            <h3 className="text-2xl font-light text-gray-400 mb-4">Shop</h3>
            <Link href="#" className="text-4xl font-medium hover:text-gray-300 transition-colors">By Category</Link>
            <Link href="#" className="text-4xl font-medium hover:text-gray-300 transition-colors">New in</Link>
            <Link href="#" className="text-4xl font-medium hover:text-gray-300 transition-colors">Trending</Link>
            <Link href="#" className="text-4xl font-medium hover:text-gray-300 transition-colors">Bestsellers</Link>
            <Link href="#" className="text-4xl font-medium hover:text-gray-300 transition-colors">All shoes</Link>
            <Link href="#" className="text-4xl font-medium hover:text-gray-300 transition-colors">Gift card</Link>
          </div>

          {/* Learn Column */}
          <div className="flex flex-col gap-4">
            <h3 className="text-2xl font-light text-gray-400 mb-4">Learn</h3>
            <Link href="#" className="text-xl font-medium hover:text-gray-300 transition-colors">FAQ</Link>
            <Link href="#" className="text-xl font-medium hover:text-gray-300 transition-colors">Why Zellerfeld</Link>
            <Link href="#" className="text-xl font-medium hover:text-gray-300 transition-colors">Submit design</Link>
            <Link href="#" className="text-xl font-medium hover:text-gray-300 transition-colors">How to scan your feet</Link>
          </div>

          {/* Community Column */}
          <div className="flex flex-col gap-4">
            <h3 className="text-2xl font-light text-gray-400 mb-4">Community</h3>
            <Link href="#" className="text-xl font-medium hover:text-gray-300 transition-colors">Contact us</Link>
            <Link href="#" className="text-xl font-medium hover:text-gray-300 transition-colors">Instagram</Link>
            <Link href="#" className="text-xl font-medium hover:text-gray-300 transition-colors">Discord</Link>
            <Link href="#" className="text-xl font-medium hover:text-gray-300 transition-colors">Careers</Link>
          </div>
        </div>

        {/* Right Section - Featured Product */}
        <div className="col-span-4 flex flex-col justify-end relative rounded-2xl overflow-hidden bg-zinc-900 group cursor-pointer">
          <Image
            src="/images/Header Mega Menu (우측 배너용 이미지).png"
            alt="Featured Shoe"
            fill
            className="object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500"
            referrerPolicy="no-referrer"
          />
          <div className="relative z-10 p-8 bg-gradient-to-t from-black/80 to-transparent">
            <div className="flex items-center gap-4 mb-2">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-black font-bold">
                SW
              </div>
              <div>
                <h4 className="text-xl font-bold">Sean Double U Sneaker</h4>
                <p className="text-sm text-gray-300">Sean Wotherspoon</p>
              </div>
            </div>
            <p className="text-lg font-medium">$189.00</p>
          </div>
        </div>
      </div>

      {/* Bottom Banner */}
      <div className="border-t border-white/10 bg-black/50 py-6">
        <div className="max-w-[1600px] mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 border border-white/20 rounded-full flex items-center justify-center">
              <span className="text-2xl">🦶</span>
            </div>
            <div>
              <h4 className="font-bold text-lg">Engineered for your feet only</h4>
              <p className="text-sm text-gray-400">Scan your feet and get the best of our 3D printed shoes experience.</p>
            </div>
          </div>
          <button className="bg-white text-black px-6 py-3 rounded-full font-bold hover:bg-gray-200 transition-colors">
            Learn more
          </button>
        </div>
      </div>
    </motion.div>
  )
}
