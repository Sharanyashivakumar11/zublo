import { useState } from 'react'

const WhatWeHelpWithSection = () => {
  const [expandedBlob, setExpandedBlob] = useState<string | null>(null)

  const blobs = [
    {
      id: 'launching-fast',
      title: 'Launching fast',
      hint: 'Websites · landing pages · apps',
      expandedCopy: 'Websites, landing pages, and apps built to launch quickly — without cutting corners.',
      backgroundColor: '#FFF3EB',
      textColor: '#FF5A1F',
      borderColor: 'rgba(255, 90, 31, 0.3)',
      borderRadius: '28px 36px 32px 40px'
    },
    {
      id: 'turning-ideas',
      title: 'Turning ideas into products',
      hint: 'MVPs · early builds',
      expandedCopy: 'Early-stage builds that turn concepts into something real, usable, and shippable.',
      backgroundColor: '#F3F0FF',
      textColor: '#6D5EF3',
      borderColor: 'rgba(109, 94, 243, 0.3)',
      borderRadius: '40px 28px 36px 32px'
    },
    {
      id: 'driving-action',
      title: 'Driving action',
      hint: 'Campaigns · funnels',
      expandedCopy: 'Campaigns and landing pages designed to get clicks, signups, and momentum.',
      backgroundColor: '#ECFEFF',
      textColor: '#06B6D4',
      borderColor: 'rgba(6, 182, 212, 0.3)',
      borderRadius: '32px 40px 28px 36px'
    },
    {
      id: 'creating-consistency',
      title: 'Creating consistency',
      hint: 'Content systems',
      expandedCopy: 'Content systems that keep your brand visible — without chaos or burnout.',
      backgroundColor: '#F0FDF4',
      textColor: '#22C55E',
      borderColor: 'rgba(34, 197, 94, 0.3)',
      borderRadius: '28px 36px 32px 40px'
    },
    {
      id: 'scaling-quietly',
      title: 'Scaling quietly',
      hint: 'White-label delivery',
      expandedCopy: 'White-label websites, pages, and content — delivered behind the scenes, under your name.',
      backgroundColor: '#FFF1F2',
      textColor: '#FB7185',
      borderColor: 'rgba(251, 113, 133, 0.3)',
      borderRadius: '40px 28px 36px 32px'
    }
  ]

  const handleBlobClick = (blobId: string) => {
    if (expandedBlob === blobId) {
      setExpandedBlob(null)
    } else {
      setExpandedBlob(blobId)
    }
  }

  return (
    <section id="solutions" className="w-full pt-8 sm:pt-10 md:pt-12 pb-12 sm:pb-16 md:pb-20 lg:pb-24">
      <div className="max-w-6xl mx-auto px-4 xs:px-5 sm:px-6 md:px-8 lg:px-12">
        <div 
          className="relative overflow-hidden py-12 md:py-16 px-6 md:px-12 rounded-[28px]"
          style={{
            background: '#F5EDE4'
          }}
        >
          {/* Grain texture overlay - barely there */}
          <div 
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
              opacity: 0.04
            }}
          />

          {/* Content wrapper - above texture */}
          <div className="relative z-10">
        {/* Section Header - Strong typography */}
        <div className="text-center mb-10 md:mb-14 animate-fade-in">
          <h2 
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-zublo-navy mb-4 leading-none tracking-tight"
            style={{
              fontFamily: "'Kamerik 105', sans-serif",
              fontWeight: 700
            }}
          >
            WHAT WE HELP WITH
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-zublo-navy/70 max-w-2xl mx-auto leading-relaxed">
            Practical solutions for startups and agencies that need to move fast.
          </p>
        </div>

        {/* Blobs Grid */}
        <div className="space-y-4 sm:space-y-6 md:space-y-8">
          {/* Top row - 2 cards */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:gap-6 lg:gap-8 max-w-4xl mx-auto">
            {blobs.slice(0, 2).map((blob, index) => {
              const isExpanded = expandedBlob === blob.id
              const transformClass = index === 0 
                ? 'sm:-translate-y-1 lg:-translate-y-2' 
                : 'sm:translate-y-0.5 lg:translate-y-1'
              return (
                <button
                  key={blob.id}
                  onClick={() => handleBlobClick(blob.id)}
                  aria-expanded={isExpanded}
                  aria-controls={`blob-content-${blob.id}`}
                  className={`min-h-[44px] p-4 sm:p-5 md:p-6 lg:p-8 text-left transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg active:scale-[0.98] focus:outline-none focus:ring-4 focus:ring-offset-2 ${transformClass} ${
                    isExpanded ? 'shadow-lg scale-[1.02]' : 'shadow-sm'
                  }`}
                  style={{
                    backgroundColor: blob.backgroundColor,
                    border: `2px solid ${blob.borderColor}`,
                    borderRadius: blob.borderRadius
                  }}
                >
                  <div className="mb-2">
                    <h3 
                      className="text-sm sm:text-base md:text-lg lg:text-xl font-bold mb-1"
                      style={{ 
                        color: blob.textColor,
                        fontFamily: "'Kamerik 105', sans-serif"
                      }}
                    >
                      {blob.title}
                    </h3>
                    <p 
                      className="text-xs sm:text-sm"
                      style={{ color: blob.textColor, opacity: 0.7 }}
                    >
                      {blob.hint}
                    </p>
                  </div>
                  
                  {/* Expanded Content */}
                  <div
                    id={`blob-content-${blob.id}`}
                    className={`overflow-hidden transition-all duration-300 ease-out ${
                      isExpanded ? 'max-h-32 opacity-100 mt-3' : 'max-h-0 opacity-0'
                    }`}
                    style={{
                      transitionDuration: '400ms'
                    }}
                  >
                    <p 
                      className="text-sm md:text-base leading-relaxed"
                      style={{ color: blob.textColor, opacity: 0.8 }}
                    >
                      {blob.expandedCopy}
                    </p>
                  </div>
                </button>
              )
            })}
          </div>

          {/* Middle row - 1 centered card (larger) */}
          <div className="flex justify-center px-4 sm:px-8 md:px-12 lg:px-16">
            {(() => {
              const blob = blobs[2]
              const isExpanded = expandedBlob === blob.id
              return (
                <button
                  key={blob.id}
                  onClick={() => handleBlobClick(blob.id)}
                  aria-expanded={isExpanded}
                  aria-controls={`blob-content-${blob.id}`}
                  className={`min-h-[44px] p-4 sm:p-5 md:p-6 lg:p-8 text-left transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg active:scale-[0.98] focus:outline-none focus:ring-4 focus:ring-offset-2 w-full max-w-md sm:scale-[1.02] lg:scale-105 ${
                    isExpanded ? 'shadow-lg scale-[1.05]' : 'shadow-sm'
                  }`}
                  style={{
                    backgroundColor: blob.backgroundColor,
                    border: `2px solid ${blob.borderColor}`,
                    borderRadius: blob.borderRadius
                  }}
                >
                  <div className="mb-2">
                    <h3 
                      className="text-sm sm:text-base md:text-lg lg:text-xl font-bold mb-1"
                      style={{ 
                        color: blob.textColor,
                        fontFamily: "'Kamerik 105', sans-serif"
                      }}
                    >
                      {blob.title}
                    </h3>
                    <p 
                      className="text-xs sm:text-sm"
                      style={{ color: blob.textColor, opacity: 0.7 }}
                    >
                      {blob.hint}
                    </p>
                  </div>
                  
                  {/* Expanded Content */}
                  <div
                    id={`blob-content-${blob.id}`}
                    className={`overflow-hidden transition-all duration-300 ease-out ${
                      isExpanded ? 'max-h-32 opacity-100 mt-3' : 'max-h-0 opacity-0'
                    }`}
                    style={{
                      transitionDuration: '400ms'
                    }}
                  >
                    <p 
                      className="text-sm md:text-base leading-relaxed"
                      style={{ color: blob.textColor, opacity: 0.8 }}
                    >
                      {blob.expandedCopy}
                    </p>
                  </div>
                </button>
              )
            })()}
          </div>

          {/* Bottom row - 2 cards (tighter) */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:gap-6 max-w-4xl mx-auto">
            {blobs.slice(3).map((blob) => {
              const isExpanded = expandedBlob === blob.id
              return (
                <button
                  key={blob.id}
                  onClick={() => handleBlobClick(blob.id)}
                  aria-expanded={isExpanded}
                  aria-controls={`blob-content-${blob.id}`}
                  className={`min-h-[44px] p-4 sm:p-5 md:p-6 lg:p-8 text-left transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg active:scale-[0.98] focus:outline-none focus:ring-4 focus:ring-offset-2 ${
                    isExpanded ? 'shadow-lg scale-[1.02]' : 'shadow-sm'
                  }`}
                  style={{
                    backgroundColor: blob.backgroundColor,
                    border: `2px solid ${blob.borderColor}`,
                    borderRadius: blob.borderRadius
                  }}
                >
                  <div className="mb-2">
                    <h3 
                      className="text-sm sm:text-base md:text-lg lg:text-xl font-bold mb-1"
                      style={{ 
                        color: blob.textColor,
                        fontFamily: "'Kamerik 105', sans-serif"
                      }}
                    >
                      {blob.title}
                    </h3>
                    <p 
                      className="text-xs sm:text-sm"
                      style={{ color: blob.textColor, opacity: 0.7 }}
                    >
                      {blob.hint}
                    </p>
                  </div>
                  
                  {/* Expanded Content */}
                  <div
                    id={`blob-content-${blob.id}`}
                    className={`overflow-hidden transition-all duration-300 ease-out ${
                      isExpanded ? 'max-h-32 opacity-100 mt-3' : 'max-h-0 opacity-0'
                    }`}
                    style={{
                      transitionDuration: '400ms'
                    }}
                  >
                    <p 
                      className="text-sm md:text-base leading-relaxed"
                      style={{ color: blob.textColor, opacity: 0.8 }}
                    >
                      {blob.expandedCopy}
                    </p>
                  </div>
                </button>
              )
            })}
          </div>
        </div>

          {/* CTA Button */}
          <div className="flex justify-center mt-10 md:mt-12">
            <button
              className="inline-flex items-center gap-2 text-zublo-navy font-medium text-base md:text-lg px-6 py-3 min-h-[44px] hover:gap-3 hover:underline underline-offset-4 decoration-zublo-navy/20 transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-zublo-navy focus:ring-offset-4 focus:ring-offset-transparent rounded hover:scale-105 active:scale-95"
              style={{
                fontFamily: "'Kamerik 105', sans-serif"
              }}
              aria-label="Contact us to discuss your project"
            >
              <span>Let's Talk</span>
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
            </button>
          </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default WhatWeHelpWithSection

