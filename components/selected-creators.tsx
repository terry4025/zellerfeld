import Image from 'next/image'
import Link from 'next/link'
import { shouldBypassImageOptimization } from '@/lib/shared/image-optimization'
import type { CreatorSummary } from '@/lib/server/types'

type SelectedCreatorsProps = {
  creators: CreatorSummary[]
}

export function SelectedCreators({ creators }: SelectedCreatorsProps) {
  if (!creators.length) {
    return (
      <section className="py-24 px-6 max-w-[1600px] mx-auto bg-black text-white">
        <h2 className="text-3xl font-medium mb-6">Selected Creators</h2>
        <p className="text-gray-400">Featured creators will appear once the catalog is seeded.</p>
      </section>
    )
  }

  return (
    <section className="py-24 px-6 max-w-[1600px] mx-auto bg-black text-white">
      <h2 className="text-3xl font-medium mb-12">Selected Creators</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {creators.map((creator, index) => (
          <div key={creator.id} className="flex flex-col gap-4">
            <Link href={creator.href} className="relative aspect-square rounded-2xl overflow-hidden bg-zinc-900 group cursor-pointer block">
              <div className="absolute top-4 left-4 z-10 text-xl font-bold text-white/50">
                {index + 1}
              </div>
              <Image
                src={creator.avatarPath}
                alt={creator.name}
                fill
                className="object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                referrerPolicy="no-referrer"
                unoptimized={shouldBypassImageOptimization(creator.avatarPath)}
              />
            </Link>

            <div className="flex justify-between items-baseline mt-2">
              <h3 className="font-bold text-lg">{creator.name}</h3>
              <span className="text-sm text-gray-400">{creator.designCount} designs</span>
            </div>

            <div className="flex flex-col gap-2 mt-2">
              {creator.products.map((shoe) => (
                <Link key={shoe.id} href={shoe.href} className="flex items-center gap-4 py-2 border-b border-white/10 last:border-0 group cursor-pointer">
                  <div className="relative w-12 h-8 bg-zinc-900 rounded overflow-hidden">
                    <Image
                      src={shoe.imagePath}
                      alt={shoe.name}
                      fill
                      className="object-cover opacity-70 group-hover:opacity-100 transition-opacity"
                      referrerPolicy="no-referrer"
                      unoptimized={shouldBypassImageOptimization(shoe.imagePath)}
                    />
                  </div>
                  <span className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors uppercase tracking-wider">
                    {shoe.name}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-16 flex justify-center">
        <Link
          href="/creators"
          className="bg-white/10 hover:bg-white/20 border border-white/20 text-white px-12 py-4 rounded-full font-bold transition-all backdrop-blur-sm w-full max-w-md text-center"
        >
          Discover all the Creators
        </Link>
      </div>
    </section>
  )
}
