const ThingsWeveBuiltSection = () => {
  const tiles = [
    {
      id: 'ecommerce',
      title: 'E-commerce Website Build',
      description: 'A conversion-focused online store designed to sell from day one.',
      meta: '14 days · E-commerce website',
      cta: 'View case',
      accentColor: '#FF5A1F',
      colSpan: 'col-span-4',
      rowSpan: ''
    },
    {
      id: 'landing',
      title: 'Campaign Landing Page',
      description: 'A focused page designed to support signups and paid traffic.',
      meta: '72 hours · Landing page',
      cta: 'View build',
      accentColor: '#06B6D4',
      colSpan: 'col-span-2',
      rowSpan: ''
    },
    {
      id: 'content',
      title: 'Content System Setup',
      description: 'A simple structure to publish consistently without burnout.',
      meta: '2 weeks · Content system',
      cta: 'See how it works',
      accentColor: '#22C55E',
      colSpan: 'col-span-2',
      rowSpan: 'row-span-2'
    },
    {
      id: 'meta',
      title: 'Built for speed',
      description: 'Every project here shipped on a tight timeline.',
      meta: '',
      cta: '',
      accentColor: '#6D5EF3',
      colSpan: 'col-span-4',
      rowSpan: ''
    },
    {
      id: 'more',
      title: 'More coming soon',
      description: 'We move fast. This wall keeps growing.',
      meta: '',
      cta: '',
      accentColor: '#FB7185',
      colSpan: 'col-span-6',
      rowSpan: ''
    }
  ]

  return (
    <section className="w-full py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-6 md:px-8 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#0F172A] mb-4 leading-tight"
            style={{
              fontFamily: "'Kamerik 105', sans-serif",
              fontWeight: 700
            }}
          >
            THINGS WE'VE BUILT
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-[#64748B] max-w-2xl mx-auto leading-relaxed">
            A few projects we've shipped recently.
          </p>
        </div>

        {/* Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-8 md:gap-10">
          {tiles.map((tile) => (
            <div
              key={tile.id}
              className={`${tile.colSpan} ${tile.rowSpan} flex flex-col`}
            >
              {/* Accent marker - vertical line */}
              <div className="flex items-start gap-4 mb-3">
                <div 
                  className="w-0.5 h-6 mt-1 flex-shrink-0"
                  style={{ backgroundColor: tile.accentColor }}
                />
                <h3 
                  className="text-xl sm:text-2xl md:text-3xl font-bold text-[#0F172A] leading-tight"
                  style={{
                    fontFamily: "'Kamerik 105', sans-serif",
                    fontWeight: 700
                  }}
                >
                  {tile.title}
                </h3>
              </div>

              {/* Description */}
              <p className="text-base md:text-lg text-[#1F2937] leading-relaxed mb-3 ml-5">
                {tile.description}
              </p>

              {/* Meta line */}
              {tile.meta && (
                <p className="text-sm text-[#64748B] mb-4 ml-5">
                  {tile.meta}
                </p>
              )}

              {/* CTA Link */}
              {tile.cta && (
                <div className="mt-auto ml-5">
                  <a
                    href="#"
                    className="inline-flex items-center gap-2 text-base font-medium text-[#0F172A] transition-all duration-300 ease-out hover:gap-3 hover:underline underline-offset-4 decoration-[#0F172A]/20 focus:outline-none focus:ring-2 focus:ring-[#0F172A] focus:ring-offset-2 focus:ring-offset-transparent rounded"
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
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ThingsWeveBuiltSection


