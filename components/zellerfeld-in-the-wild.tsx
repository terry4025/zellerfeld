import Image from 'next/image'

export function ZellerfeldInTheWild() {
  return (
    <section className="py-24 px-6 max-w-[1600px] mx-auto bg-[#E6E6E6]">
      <h2 className="text-3xl font-medium mb-12">Zellerfeld in the wild</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-auto md:h-[600px]">
        {/* Left Image */}
        <div className="relative rounded-3xl overflow-hidden h-[400px] md:h-full group cursor-pointer">
          <Image
            src="/images/Zellerfeld in the wild Image 1.png"
            alt="Zellerfeld in the wild 1"
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-700"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Center Image (Taller) */}
        <div className="relative rounded-3xl overflow-hidden h-[500px] md:h-[110%] md:-mt-[5%] group cursor-pointer z-10">
          <Image
            src="/images/Zellerfeld in the wild Image 2.png"
            alt="Zellerfeld in the wild 2"
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-700"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Right Image */}
        <div className="relative rounded-3xl overflow-hidden h-[400px] md:h-[80%] md:mt-[10%] group cursor-pointer">
          <Image
            src="/images/Zellerfeld in the wild Image 3.png"
            alt="Zellerfeld in the wild 3"
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-700"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>
    </section>
  )
}
