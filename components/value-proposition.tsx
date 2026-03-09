import Image from 'next/image'
import Link from 'next/link'
import { Footprints, Feather, Droplets } from 'lucide-react'

export function ValueProposition() {
  return (
    <section id="why-zellerfeld" className="py-24 px-6 max-w-[1600px] mx-auto scroll-mt-40">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="relative aspect-square lg:aspect-[4/3] rounded-3xl overflow-hidden bg-zinc-900">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
          >
            <source src="/video/Custom fitted to the shape of your feet 섹션 비디오.mp4" type="video/mp4" />
          </video>
        </div>

        <div className="flex flex-col gap-12 max-w-xl">
          <h2 className="text-5xl md:text-6xl font-medium tracking-tight leading-tight">
            Custom fitted to the shape of your feet
          </h2>

          <div className="flex flex-col gap-8">
            <div className="flex gap-6">
              <div className="w-12 h-12 shrink-0 border border-gray-300 rounded-xl flex items-center justify-center">
                <Footprints size={24} strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Customisable feet</h3>
                <p className="text-gray-600">Adjust the fit and feel for your unique feet</p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="w-12 h-12 shrink-0 border border-gray-300 rounded-xl flex items-center justify-center">
                <Feather size={24} strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Incredible feel</h3>
                <p className="text-gray-600">Fused 3D lattice with no stitching, glue or weak points</p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="w-12 h-12 shrink-0 border border-gray-300 rounded-xl flex items-center justify-center">
                <Droplets size={24} strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Easy to clean</h3>
                <p className="text-gray-600">Machine washable, quick-drying and odor resistant</p>
              </div>
            </div>
          </div>

          <Link
            href="/scan-your-feet"
            className="bg-white border border-gray-200 hover:border-gray-300 text-black px-8 py-4 rounded-full font-bold transition-all shadow-sm hover:shadow-md w-fit"
          >
            How to Scan your feet
          </Link>
        </div>
      </div>
    </section>
  )
}
