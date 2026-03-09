export function FeaturedIn() {
  const logos = [
    'WIRED', 'COMPLEX', 'POPULAR ', 'VOGUE', 'WIRED', 'COMPLEX'
  ]

  return (
    <section className="bg-[#111111] py-16 overflow-hidden">
      <div className="max-w-[1600px] mx-auto px-6 mb-8">
        <h2 className="text-white text-center text-xl font-medium">Featured in</h2>
      </div>
      
      <div className="flex w-[200%] animate-marquee">
        <div className="flex w-1/2 justify-around items-center">
          {logos.map((logo, index) => (
            <div key={index} className="text-white/50 hover:text-white transition-colors text-4xl font-bold tracking-tighter uppercase px-8">
              {logo}
            </div>
          ))}
        </div>
        <div className="flex w-1/2 justify-around items-center">
          {logos.map((logo, index) => (
            <div key={`duplicate-${index}`} className="text-white/50 hover:text-white transition-colors text-4xl font-bold tracking-tighter uppercase px-8">
              {logo}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
