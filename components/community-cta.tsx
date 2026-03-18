import Image from 'next/image'
import Link from 'next/link'
import { shouldBypassImageOptimization } from '@/lib/shared/image-optimization'

export function CommunityCTA() {
  return (
    <section id="community" className="relative h-screen w-full overflow-hidden bg-black text-white mb-4 md:mb-8 scroll-mt-40">
      <Image
        src="/images/Community CTA (Section 10 크리에이터 메인 이미지).png"
        alt="Community Background"
        fill
        className="object-cover opacity-60"
        referrerPolicy="no-referrer"
        unoptimized={shouldBypassImageOptimization("/images/Community CTA (Section 10 크리에이터 메인 이미지).png")}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/20" />

      <div className="absolute inset-0 flex flex-col justify-between py-32 px-6 max-w-[1600px] mx-auto">
        <div className="max-w-3xl">
          <span className="inline-block px-4 py-1 bg-blue-600 text-white text-sm font-bold rounded-full mb-8 uppercase tracking-wider">
            Creators
          </span>
          <h2 className="text-6xl md:text-8xl font-bold tracking-tighter mb-6 leading-none">
            Be a part of the footwear revolution
          </h2>
          <p className="text-xl md:text-2xl font-medium text-gray-300">
            Come and join a <span className="text-white font-bold">+300 designers</span> community
          </p>
        </div>

        <div className="flex flex-col md:flex-row items-end justify-between gap-8">
          <div className="max-w-md">
            <p className="text-gray-300 text-lg leading-relaxed">
              Join our Discord channel where you can access and contribute to a playground of imagination and create radical ideas that will shape the future of footwear.
            </p>
          </div>
          <Link
            href="/submit-design"
            className="bg-white/10 hover:bg-white/20 border border-white/20 text-white px-8 py-4 rounded-full font-bold transition-all backdrop-blur-sm shrink-0"
          >
            Learn more
          </Link>
        </div>
      </div>
    </section>
  )
}
