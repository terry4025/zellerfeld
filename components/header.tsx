'use client'

import { useState, useEffect } from 'react'
import { Search, Heart, User, X, Grid2X2 } from 'lucide-react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'motion/react'
import { MegaMenu } from './mega-menu'

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <header
        className={`fixed top-8 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled || isMegaMenuOpen
            ? 'bg-black/90 backdrop-blur-md text-white py-4 -mt-8'
            : 'bg-transparent text-white py-6'
        }`}
      >
        <div className="max-w-[1600px] mx-auto px-6 flex items-center justify-between relative">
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
            <button className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors backdrop-blur-sm">
              <Search size={18} />
            </button>
            <button className="flex items-center gap-2 bg-white/10 hover:bg-white/20 transition-colors rounded-full px-4 py-2 text-sm font-medium backdrop-blur-sm">
              <User size={16} />
              <span>Account</span>
            </button>
            <button className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors backdrop-blur-sm">
              <Heart size={18} />
            </button>
          </div>
        </div>
      </header>
      
      <AnimatePresence>
        {isMegaMenuOpen && (
          <MegaMenu onClose={() => setIsMegaMenuOpen(false)} />
        )}
      </AnimatePresence>
    </>
  )
}
