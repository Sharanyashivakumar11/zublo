import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import WhatWeHelpWithSection from './WhatWeHelpWithSection'
import ThingsWeveBuiltWall from './ThingsWeveBuiltWall'
import TestimonialsSection from './TestimonialsSection'

const ExplorePage = () => {
  const [flippedCards, setFlippedCards] = useState<{ [key: string]: boolean }>({
    fast: false,
    affordable: false,
    whiteLabel: false
  })

  const navigate = useNavigate()

  const toggleCard = (cardId: string) => {
    setFlippedCards(prev => ({
      ...prev,
      [cardId]: !prev[cardId]
    }))
  }

  const cards = [
    {
      id: 'fast',
      label: 'FAST',
      microLine: 'Tap to see how fast',
      boldSentence: 'We ship websites, landing pages, and campaigns in days.',
      supportingLine: 'No bottlenecks. No delays. Just execution.',
      backgroundColor: '#FFF2EB',
      labelColor: '#FF5A1F',
      hasAccent: false
    },
    {
      id: 'affordable',
      label: 'AFFORDABLE',
      microLine: 'Tap to see how we price',
      boldSentence: 'Agency-quality work — without agency math.',
      supportingLine: 'You pay for output, not overhead.',
      backgroundColor: '#FFFBEB',
      labelColor: '#FFD400',
      hasAccent: false
    },
    {
      id: 'whiteLabel',
      label: 'WHITE-LABEL READY',
      microLine: 'Tap to see how it works',
      boldSentence: 'Your silent execution partner behind the scenes.',
      supportingLine: 'Agencies trust us to deliver work they can present as their own.',
      backgroundColor: '#FFF0F3',
      labelColor: '#FF3D5A',
      hasAccent: false
    }
  ]

  return (
    <div 
      className="min-h-screen"
      style={{
        background: `linear-gradient(rgba(0,0,0,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.02) 1px, transparent 1px), radial-gradient(1200px 600px at 20% -10%, #f8ede3 0%, transparent 60%), radial-gradient(1000px 500px at 90% 20%, #eef2ff 0%, transparent 55%), #faf7f2`,
        backgroundSize: '40px 40px, 40px 40px, auto, auto, auto'
      }}
    >
      <style>{`
        .flip-card {
          perspective: 1000px;
        }
        .flip-card-inner {
          position: relative;
          width: 100%;
          height: 100%;
          transition: transform 0.6s;
          transform-style: preserve-3d;
        }
        .flip-card.flipped .flip-card-inner {
          transform: rotateY(180deg);
        }
        .flip-card-front,
        .flip-card-back {
          position: absolute;
          width: 100%;
          height: 100%;
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
        }
        .flip-card-back {
          transform: rotateY(180deg);
        }
      `}</style>

      {/* Back Button */}
      <button
        onClick={() => navigate('/')}
        className="group absolute top-6 left-6 sm:top-8 sm:left-8 flex items-center gap-1 text-zublo-navy hover:text-zublo-navy/70 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-zublo-navy focus:ring-offset-2 focus:ring-offset-transparent rounded px-3 py-2 min-h-[44px]"
        aria-label="Go back to home"
      >
        <svg 
          width="16" 
          height="16" 
          viewBox="0 0 16 16" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className="transition-transform duration-200 group-hover:-translate-x-0.5"
          aria-hidden="true"
        >
          <path 
            d="M10 12L6 8L10 4" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          />
        </svg>
        <span className="text-sm sm:text-base font-medium" style={{ fontFamily: "'Kamerik 105', sans-serif" }}>
          Back
        </span>
      </button>

      <div className="max-w-6xl mx-auto px-4 xs:px-5 sm:px-6 md:px-8 lg:px-12 pt-16 sm:pt-20 md:pt-24 lg:pt-28 pb-12 sm:pb-16 md:pb-20 lg:pb-24">
        {/* Section Intro */}
        <div className="animate-fade-in">
          <h2 
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-zublo-navy text-center max-w-[60ch] mx-auto mb-6 leading-tight"
            style={{
              fontFamily: "'Kamerik 105', sans-serif",
              fontWeight: 700,
              hyphens: 'auto'
            }}
          >
            Because great marketing shouldn't take months — or cost a fortune.
          </h2>
          <p 
            className="text-sm sm:text-base md:text-lg text-center max-w-[60ch] mx-auto leading-relaxed tracking-wide mb-3 md:mb-4"
            style={{
              color: '#475569',
              fontFamily: "'Playfair Display', serif",
              fontStyle: 'italic',
              fontWeight: 400
            }}
          >
            Built fast. Built smart. Built to last.
          </p>
        </div>

        {/* Divider Line */}
        <div className="flex justify-center mb-10 md:mb-12">
          <div className="w-16 h-px bg-zublo-beige"></div>
        </div>

        {/* Flip Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6 mb-12 sm:mb-16 lg:mb-20 justify-items-center lg:justify-items-stretch max-w-5xl mx-auto">
          {cards.map((card) => {
            const isFlipped = flippedCards[card.id]
            return (
              <div
                key={card.id}
                className={`flip-card w-full min-h-[240px] sm:min-h-[260px] md:h-[280px] lg:h-[320px] cursor-pointer touch-manipulation group ${isFlipped ? 'flipped' : ''}`}
                onClick={() => toggleCard(card.id)}
                onTouchStart={(e) => e.stopPropagation()}
                role="button"
                tabIndex={0}
                aria-label={`${card.label} - Click to ${isFlipped ? 'hide' : 'show'} details`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    toggleCard(card.id)
                  }
                }}
              >
                <div className="flip-card-inner">
                  {/* Front Side - Only Label */}
                  <div 
                    className={`flip-card-front rounded-xl border border-[#e5ded3] p-6 sm:p-7 md:p-8 lg:p-10 transition-all duration-300 flex flex-col items-center justify-center relative ${
                      card.id === 'fast' ? 'shadow-md' : 'shadow-sm'
                    } group-hover:shadow-lg group-hover:scale-[1.02]`}
                    style={{ backgroundColor: card.backgroundColor }}
                  >
                    {/* Hover hint */}
                    <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-50 transition-opacity duration-300 pointer-events-none">
                      <span className="text-xs text-zublo-navy/50">Click to flip</span>
                    </div>
                    <span 
                      className={`text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold uppercase text-center w-full mb-2 sm:mb-3 px-1 sm:px-2 ${
                        card.label.includes('WHITE-LABEL') ? '' : 'whitespace-nowrap'
                      }`}
                      style={{ 
                        color: card.labelColor,
                        letterSpacing: 'clamp(0.05em, 0.1em, 0.15em)'
                      }}
                    >
                      {card.label}
                    </span>
                    <p 
                      className="text-xs sm:text-sm md:text-base text-center px-2"
                      style={{ 
                        color: card.labelColor,
                        opacity: 0.6
                      }}
                    >
                      {card.microLine}
                    </p>
                  </div>

                  {/* Back Side - Bold Sentence + Supporting Line */}
                  <div 
                    className={`flip-card-back rounded-xl border border-[#e5ded3] p-6 sm:p-7 md:p-8 lg:p-10 flex flex-col justify-center ${
                      card.id === 'fast' ? 'shadow-md' : 'shadow-sm'
                    }`}
                    style={{ backgroundColor: card.backgroundColor }}
                  >
                    <h3 
                      className="text-lg sm:text-xl md:text-2xl font-bold text-zublo-navy leading-tight mb-3 sm:mb-4"
                      style={{
                        fontFamily: "'Kamerik 105', sans-serif"
                      }}
                    >
                      {card.boldSentence}
                    </h3>
                    <p className="text-sm sm:text-base md:text-lg text-zublo-navy/80 leading-relaxed">
                      {card.supportingLine}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* CTA - See how we do it */}
        <div className="mt-4 text-center">
          <a
            href="#solutions"
            className="inline-flex items-center gap-2 text-base font-medium text-[#0F172A] transition-all duration-300 ease-out hover:gap-3 hover:underline underline-offset-4 decoration-[#0F172A]/20 focus:outline-none focus:ring-2 focus:ring-zublo-navy focus:ring-offset-2 focus:ring-offset-transparent rounded px-2 py-1"
            style={{
              fontFamily: "'Kamerik 105', sans-serif"
            }}
          >
            See how we do it 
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

      {/* Spacer / Gradient Bleed */}
      <div className="w-full h-1 md:h-2 relative overflow-hidden">
        <div 
          className="absolute inset-0"
          style={{
            background: `linear-gradient(to bottom, transparent, rgba(248, 237, 227, 0.3), rgba(238, 242, 255, 0.2), transparent)`
          }}
        ></div>
      </div>

      {/* What We Help With Section */}
      <WhatWeHelpWithSection />

      {/* Things We've Built Wall */}
      <ThingsWeveBuiltWall />

      {/* Testimonials Section */}
      <TestimonialsSection />

      {/* Soft Divider / Curve */}
      <div className="w-full py-12 md:py-16 relative">
        <div className="max-w-6xl mx-auto px-6 md:px-8 lg:px-12">
          <div className="flex justify-center">
            <svg 
              width="120" 
              height="40" 
              viewBox="0 0 120 40" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
              className="opacity-30"
            >
              <path 
                d="M0 20 Q30 0, 60 20 T120 20" 
                stroke="#D9C1A5" 
                strokeWidth="1.5" 
                fill="none"
              />
            </svg>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 md:px-8 lg:px-12 py-8">
        {/* CTA Button */}
        <div className="flex justify-center">
          <button
            onClick={() => navigate('/home')}
            className="bg-zublo-navy text-zublo-beige px-8 py-3 min-h-[44px] rounded-full font-semibold text-base md:text-lg hover:shadow-lg hover:-translate-y-0.5 hover:scale-105 active:scale-95 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-zublo-beige focus:ring-offset-4 focus:ring-offset-zublo-bg"
            style={{
              fontFamily: "'Kamerik 105', sans-serif"
            }}
            aria-label="Continue to homepage"
          >
            Continue to homepage
          </button>
        </div>
      </div>
    </div>
  )
}

export default ExplorePage

