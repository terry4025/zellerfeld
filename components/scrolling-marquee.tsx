export function ScrollingMarquee() {
  const text = "PRINTED SHOES ON EVERY FOOT! • "

  return (
    <section className="bg-[#111111] py-4 overflow-hidden">
      <div className="flex w-max animate-marquee">
        <div className="flex whitespace-nowrap">
          {Array(20).fill(text).map((t, i) => (
            <span key={`first-${i}`} className="text-white text-sm font-bold tracking-widest uppercase px-2">
              {t}
            </span>
          ))}
        </div>
        <div className="flex whitespace-nowrap" aria-hidden="true">
          {Array(20).fill(text).map((t, i) => (
            <span key={`second-${i}`} className="text-white text-sm font-bold tracking-widest uppercase px-2">
              {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
