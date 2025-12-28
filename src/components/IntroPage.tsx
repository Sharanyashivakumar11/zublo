import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import ZubloLogo from './ZubloLogo'

const rotatingWords = [
  'brands',
  'websites',
  'campaigns',
  'content that sells',
  'experiences people remember'
]

const IntroPage = () => {
  const [currentWordIndex, setCurrentWordIndex] = useState(0)
  const [isFading, setIsFading] = useState(false)
  const [isPageFading, setIsPageFading] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const interval = setInterval(() => {
      setIsFading(true)
      setTimeout(() => {
        setCurrentWordIndex((prev) => (prev + 1) % rotatingWords.length)
        setIsFading(false)
      }, 300) // Half of transition duration
    }, 2000) // Change word every 2 seconds

    return () => clearInterval(interval)
  }, [])

  const handleEnter = () => {
    setIsPageFading(true)
    setTimeout(() => {
      navigate('/explore')
    }, 500)
  }

  return (
    <div 
      className={`fixed inset-0 bg-zublo-bg flex flex-col items-center justify-center overflow-hidden transition-opacity duration-500 ${
        isPageFading ? 'opacity-0' : 'opacity-100'
      }`}
    >
      {/* Logo - small on the left */}
      <div className="absolute top-8 left-8">
        <ZubloLogo className="h-8 w-auto" />
      </div>

      {/* Skip to main content - Accessibility */}
      <a 
        href="#main-content" 
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-1/2 focus:-translate-x-1/2 focus:z-50 focus:px-4 focus:py-2 focus:bg-zublo-navy focus:text-white focus:rounded"
      >
        Skip to main content
      </a>

      {/* Main Content - Centered */}
      <div id="main-content" className="flex flex-col items-center justify-center px-4 sm:px-6 md:px-8 max-w-7xl mx-auto">
        {/* Static Text */}
        <h1 
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-zublo-navy text-center leading-tight animate-fade-in"
          style={{
            fontFamily: "'Kamerik 105', sans-serif",
            fontWeight: 700,
            hyphens: 'auto'
          }}
        >
          We help you build
        </h1>

        {/* Rotating Word */}
        <div className="min-h-[5rem] sm:min-h-[6rem] md:min-h-[7rem] lg:min-h-[8rem] flex items-center justify-center mt-2">
          <span
            className={`text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-center transition-opacity ease-in-out ${
              isFading ? 'opacity-0' : 'opacity-100'
            }`}
            style={{
              fontFamily: "'Playfair Display', serif",
              fontStyle: 'italic',
              fontWeight: 500,
              transitionDuration: '600ms',
              textDecoration: 'underline',
              textDecorationColor: '#7A6B5A',
              textUnderlineOffset: '0.2em',
              textDecorationThickness: '2px',
              color: '#7A6B5A'
            }}
          >
            {rotatingWords[currentWordIndex]}
          </span>
        </div>

        {/* Progress Indicators */}
        <div className="flex gap-2 mt-4">
          {rotatingWords.map((_, index) => (
            <div
              key={index}
              className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                index === currentWordIndex 
                  ? 'bg-zublo-navy w-4' 
                  : 'bg-zublo-navy/30'
              }`}
            />
          ))}
        </div>

        {/* CTA Button */}
        <button
          onClick={handleEnter}
          className="mt-10 sm:mt-12 px-6 py-3 sm:px-8 sm:py-4 min-h-[44px] min-w-[120px] text-base sm:text-lg md:text-xl text-zublo-navy underline font-medium cursor-pointer transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-zublo-navy focus:ring-offset-4 focus:ring-offset-zublo-bg text-center hover:scale-105 active:scale-95"
          style={{
            fontFamily: "'Kamerik 105', sans-serif"
          }}
          aria-label="Start exploring Zublo services"
        >
          Start Building
        </button>
      </div>
    </div>
  )
}

export default IntroPage

