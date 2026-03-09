import Link from 'next/link'
import { NewsletterForm } from '@/components/newsletter-form'
import type { CategorySummary } from '@/lib/server/types'

type FooterProps = {
  categories: CategorySummary[]
}

export function Footer({ categories }: FooterProps) {
  return (
    <footer className="bg-[#111111] text-white pt-24 pb-12 px-6">
      <div className="max-w-[1600px] mx-auto">
        <div id="newsletter" className="flex flex-col items-center text-center mb-32 scroll-mt-40">
          <h2 className="text-2xl font-medium mb-2">Subscribe for exclusive products, new arrivals</h2>
          <p className="text-2xl font-medium mb-8">and to be first on limited Drops</p>
          <NewsletterForm />
          <p className="text-xs text-gray-500 mt-4">
            By signing up you agree to our <Link href="/terms" className="underline">terms & conditions</Link>. You can unsubscribe at anytime you wish.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-24">
          <div className="md:col-span-4 text-sm text-gray-400">
            <p>Zellerfeld Shoe Company Inc.</p>
            <p>San Francisco - USA</p>
            <p>Hamburg - GERMANY</p>
          </div>
          
          <div className="md:col-span-8 grid grid-cols-2 md:grid-cols-4 gap-8 text-sm">
            <div className="flex flex-col gap-4">
              <h4 className="text-gray-500 font-medium mb-2">COMPANY</h4>
              <Link href="/careers" className="hover:text-gray-300 transition-colors">Careers</Link>
              <Link href="/help-center" className="hover:text-gray-300 transition-colors">Help-Center</Link>
              <Link href="/contact" className="hover:text-gray-300 transition-colors">Contact</Link>
            </div>
            <div className="flex flex-col gap-4">
              <h4 className="text-gray-500 font-medium mb-2">LEGAL</h4>
              <Link href="/terms" className="hover:text-gray-300 transition-colors">Terms of Service</Link>
              <Link href="/privacy" className="hover:text-gray-300 transition-colors">Privacy Policy</Link>
              <Link href="/shipping-info" className="hover:text-gray-300 transition-colors">Shipping Info</Link>
            </div>
            <div className="flex flex-col gap-4">
              <h4 className="text-gray-500 font-medium mb-2">SOCIAL</h4>
              <Link href="/submit-design" className="hover:text-gray-300 transition-colors">Submit your Design</Link>
              <Link href="/#community" className="hover:text-gray-300 transition-colors">Community</Link>
              <Link href="/scan-your-feet" className="hover:text-gray-300 transition-colors">Scan your Feet</Link>
            </div>
            <div className="flex flex-col gap-4">
              <h4 className="text-gray-500 font-medium mb-2">CATEGORIES</h4>
              {categories.slice(0, 3).map((category) => (
                <Link key={category.id} href={category.href} className="hover:text-gray-300 transition-colors">
                  {category.name}
                </Link>
              ))}
              <Link href="/gift-cards" className="hover:text-gray-300 transition-colors">Gift Cards</Link>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-white/10 pt-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl border-2 border-white flex items-center justify-center">
              <span className="font-bold text-3xl leading-none">Z</span>
            </div>
            <span className="font-bold text-4xl tracking-tight">zellerfeld</span>
          </div>
          <div className="text-sm text-gray-500 flex items-center gap-2">
            printed footwear for <span className="font-bold text-white">every foot</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
