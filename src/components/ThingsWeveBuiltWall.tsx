import { useRef } from 'react'

const ThingsWeveBuiltWall = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null)

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      // Scroll by one tile width + gap (360px tile + 32px gap on md)
      const scrollAmount = window.innerWidth >= 768 ? 392 : 296 // 320px tile + 24px gap on mobile
      scrollContainerRef.current.scrollBy({
        left: -scrollAmount,
        behavior: 'smooth'
      })
    }
  }

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      // Scroll by one tile width + gap
      const scrollAmount = window.innerWidth >= 768 ? 392 : 296
      scrollContainerRef.current.scrollBy({
        left: scrollAmount,
        behavior: 'smooth'
      })
    }
  }

  const tiles = [
    {
      id: 'ecommerce',
      label: 'E-COMMERCE',
      title: 'Storefront Build',
      meta: '14 days',
      cta: 'Read more',
      link: '#case-ecommerce',
      accentColor: '#FF5A1F'
    },
    {
      id: 'landing',
      label: 'LANDING PAGE',
      title: 'Campaign Page',
      meta: '72 hours',
      cta: 'Read more',
      link: '#case-landing',
      accentColor: '#06B6D4'
    },
    {
      id: 'content',
      label: 'CONTENT SYSTEM',
      title: 'Content Engine',
      meta: '2 weeks',
      cta: 'Read more',
      link: '#case-content',
      accentColor: '#22C55E'
    },
    {
      id: 'next',
      label: 'NEXT',
      title: 'Coming Soon',
      meta: 'New builds monthly',
      cta: "Let's talk",
      link: '#contact',
      accentColor: '#6D5EF3'
    },
    {
      id: 'whitelabel',
      label: 'WHITE-LABEL',
      title: 'Behind the Scenes',
      meta: 'For agencies',
      cta: 'Ask us',
      link: '#contact',
      accentColor: '#FB7185'
    }
  ]

  return (
    <section className="w-full bg-zublo-bg py-12 sm:py-16 md:py-20 lg:py-24">
      <div className="max-w-6xl mx-auto px-4 xs:px-5 sm:px-6 md:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 md:mb-12">
          <div className="mb-4 sm:mb-0">
            <h2 
              className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#0F172A] mb-2 leading-tight"
              style={{
                fontFamily: "'Kamerik 105', sans-serif",
                fontWeight: 700
              }}
            >
              THINGS WE'VE BUILT
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-[#64748B] leading-relaxed">
              A few projects we've shipped recently.
            </p>
          </div>
          {/* Scroll hint - desktop only */}
          <div className="hidden md:block">
            <span className="text-sm text-[#64748B]">Scroll →</span>
          </div>
        </div>

        {/* Horizontal Scroll Container */}
        <div className="relative -mx-6 md:-mx-8 px-6 md:px-8">
          {/* Left Navigation Arrow */}
          <button
            onClick={scrollLeft}
            className="absolute left-2 sm:left-4 md:left-6 top-1/2 -translate-y-1/2 z-20 min-h-[44px] min-w-[44px] p-3 flex items-center justify-center hover:opacity-70 transition-opacity duration-200 focus:outline-none focus:ring-2 focus:ring-zublo-navy focus:ring-offset-2 focus:ring-offset-zublo-bg rounded"
            aria-label="Scroll left"
          >
            <svg 
              width="24" 
              height="24" 
              viewBox="0 0 16 16" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
            >
              <path 
                d="M10 12L6 8L10 4" 
                stroke="#0F172A" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              />
            </svg>
          </button>

          {/* Right Navigation Arrow */}
          <button
            onClick={scrollRight}
            className="absolute right-2 sm:right-4 md:right-6 top-1/2 -translate-y-1/2 z-20 min-h-[44px] min-w-[44px] p-3 flex items-center justify-center hover:opacity-70 transition-opacity duration-200 focus:outline-none focus:ring-2 focus:ring-zublo-navy focus:ring-offset-2 focus:ring-offset-zublo-bg rounded"
            aria-label="Scroll right"
          >
            <svg 
              width="24" 
              height="24" 
              viewBox="0 0 16 16" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
            >
              <path 
                d="M6 12L10 8L6 4" 
                stroke="#0F172A" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              />
            </svg>
          </button>

          {/* Left fade gradient */}
          <div className="absolute left-0 top-0 bottom-0 w-8 sm:w-12 md:w-16 bg-gradient-to-r from-zublo-bg to-transparent z-10 pointer-events-none" />
          
          {/* Right fade gradient */}
          <div className="absolute right-0 top-0 bottom-0 w-8 sm:w-12 md:w-16 bg-gradient-to-l from-zublo-bg to-transparent z-10 pointer-events-none" />

          {/* Scrollable Row */}
          <div 
            ref={scrollContainerRef}
            className="flex gap-6 md:gap-8 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-4"
            style={{
              scrollbarWidth: 'none',
              msOverflowStyle: 'none'
            }}
          >
            {tiles.map((tile) => (
              <div
                key={tile.id}
                className="flex-shrink-0 w-[280px] sm:w-[320px] md:w-[360px] snap-center"
              >
                <div className="bg-white border border-black/10 rounded-xl shadow-sm h-full flex flex-col hover:shadow-md transition-shadow duration-200">
                  {/* Visual Block - Top */}
                  <div 
                    className="w-full h-48 sm:h-56 md:h-64 rounded-t-xl relative"
                    style={{ backgroundColor: tile.accentColor }}
                  >
                    {/* Small accent corner mark */}
                    <div className="absolute bottom-4 right-4">
                      <div className="w-2 h-2 rounded-full bg-white/30" />
                    </div>
                  </div>

                  {/* Text Area */}
                  <div className="p-6 flex flex-col flex-grow">
                    {/* Label */}
                    <p className="text-xs sm:text-sm font-semibold text-[#64748B] tracking-widest uppercase mb-2">
                      {tile.label}
                    </p>

                    {/* Title */}
                    <h3 
                      className="text-xl sm:text-2xl font-bold text-[#0F172A] mb-2 leading-tight"
                      style={{
                        fontFamily: "'Kamerik 105', sans-serif",
                        fontWeight: 700
                      }}
                    >
                      {tile.title}
                    </h3>

                    {/* Meta */}
                    <p className="text-sm sm:text-base text-[#64748B] mb-4">
                      {tile.meta}
                    </p>

                    {/* CTA Link */}
                    <div className="mt-auto">
                      <a
                        href={tile.link}
                        className="inline-flex items-center gap-2 text-base font-medium text-[#0F172A] transition-all duration-200 ease-out hover:gap-3 hover:underline underline-offset-4 decoration-[#0F172A]/20 focus:outline-none focus:ring-2 focus:ring-[#0F172A] focus:ring-offset-2 focus:ring-offset-white rounded min-h-[44px]"
                        style={{
                          fontFamily: "'Kamerik 105', sans-serif"
                        }}
                      >
                        {tile.cta}
                        <svg 
                          width="16" 
                          height="16" 
                          viewBox="0 0 16 16" 
                          fill="none" 
                          xmlns="http://www.w3.org/2000/svg"
                          className="transition-transform duration-200"
                          aria-hidden="true"
                        >
                          <path 
                            d="M6 12L10 8L6 4" 
                            stroke="currentColor" 
                            strokeWidth="2" 
                            strokeLinecap="round" 
                            strokeLinejoin="round"
                          />
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  )
}

export default ThingsWeveBuiltWall

