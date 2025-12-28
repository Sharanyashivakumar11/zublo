const WhyZubloExistsSection = () => {
  const cards = [
    {
      label: 'FAST',
      boldSentence: 'We ship websites, landing pages, and campaigns in days.',
      supportingLine: 'No bottlenecks. No delays. Just execution.'
    },
    {
      label: 'AFFORDABLE',
      boldSentence: 'Startup-friendly pricing without agency overhead.',
      supportingLine: 'High-quality work, accessible to early-stage teams.'
    },
    {
      label: 'WHITE-LABEL READY',
      boldSentence: 'Your silent execution partner behind the scenes.',
      supportingLine: 'Agencies trust us to deliver work they can present as their own.'
    }
  ]

  return (
    <section className="w-full bg-zublo-bg py-20 md:py-28 lg:py-32">
      <div className="max-w-6xl mx-auto px-6 md:px-8 lg:px-12">
        {/* Intro Statement */}
        <h2 
          className="text-3xl md:text-4xl lg:text-5xl font-bold text-zublo-navy text-center max-w-3xl mx-auto leading-tight mb-16 md:mb-20"
          style={{
            fontFamily: "'Kamerik 105', sans-serif"
          }}
        >
          Because great marketing shouldn't take months — or cost a fortune.
        </h2>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {cards.map((card, index) => (
            <div
              key={index}
              className="bg-zublo-bg rounded-lg border border-zublo-beige/30 p-6 md:p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-zublo-beige/50"
            >
              {/* Label */}
              <div className="mb-4">
                <span className="text-xs md:text-sm font-semibold text-zublo-beige tracking-widest uppercase">
                  {card.label}
                </span>
              </div>

              {/* Bold Sentence */}
              <h3 
                className="text-lg md:text-xl font-bold text-zublo-navy mb-3 leading-snug"
                style={{
                  fontFamily: "'Kamerik 105', sans-serif"
                }}
              >
                {card.boldSentence}
              </h3>

              {/* Supporting Line */}
              <p className="text-sm md:text-base text-zublo-navy/70 leading-relaxed">
                {card.supportingLine}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default WhyZubloExistsSection

