import { useState, useEffect } from 'react'

const TestimonialsSection = () => {
  const [activeIndex, setActiveIndex] = useState(0)

  const testimonials = [
    {
      id: 1,
      quote: `They took the time to truly understand our business goals and objectives. When they began presenting our brand online, the messaging was absolutely spot-on.

I'm incredibly impressed by how quickly they grasped our brand and consistently produced original, clever, and meaningful posts every week. They're very responsive and always open to suggestions.

Our social media traffic has definitely increased. I highly recommend their services.`,
      name: 'Sangeetha Ananth',
      brand: 'Urban Dhara',
      alignment: 'left',
      rotation: '-1deg'
    },
    {
      id: 2,
      quote: `There's truly no rating high enough to give them the credit they deserve.

When it comes to knowledge, execution, and professional kindness, Zublo sets an exceptional standard in Social Media Marketing Management.

Zublo handles all our social media management needs—and more—with brilliant timing, focus, and precision across every topic and piece of content.

A company you can truly trust and grow with.`,
      name: 'Team NBC',
      brand: 'Nothing But Chicken',
      alignment: 'right',
      rotation: '0.5deg'
    }
  ]

  // Auto-rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length)
    }, 6000) // Change every 6 seconds

    return () => clearInterval(interval)
  }, [testimonials.length])

  const activeTestimonial = testimonials[activeIndex]

  return (
    <section className="w-full py-20 sm:py-24 md:py-28 lg:py-36 relative overflow-visible">
      {/* Burnt paper container */}
      <div className="relative mx-4 sm:mx-8 md:mx-12 lg:mx-16">
        {/* Main paper background */}
        <div 
          className="absolute inset-0 rounded-sm"
          style={{
            background: '#F5EBE0',
            boxShadow: '0 4px 20px rgba(0,0,0,0.1), 0 8px 40px rgba(0,0,0,0.05)'
          }}
        />
        
        {/* Burnt edge - Top */}
        <div 
          className="absolute -top-2 left-0 right-0 h-8 pointer-events-none"
          style={{
            background: 'linear-gradient(to bottom, transparent 0%, #3D2314 20%, #5C3A1E 40%, #8B5A2B 60%, #C4956A 80%, #F5EBE0 100%)',
            maskImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 100 10' preserveAspectRatio='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0,10 Q5,2 10,8 T20,6 T30,9 T40,4 T50,7 T60,3 T70,8 T80,5 T90,9 T100,6 L100,10 L0,10 Z' fill='black'/%3E%3C/svg%3E")`,
            WebkitMaskImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 100 10' preserveAspectRatio='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0,10 Q5,2 10,8 T20,6 T30,9 T40,4 T50,7 T60,3 T70,8 T80,5 T90,9 T100,6 L100,10 L0,10 Z' fill='black'/%3E%3C/svg%3E")`,
            maskSize: '100% 100%',
            WebkitMaskSize: '100% 100%'
          }}
        />
        
        {/* Burnt edge - Bottom */}
        <div 
          className="absolute -bottom-2 left-0 right-0 h-8 pointer-events-none"
          style={{
            background: 'linear-gradient(to top, transparent 0%, #3D2314 20%, #5C3A1E 40%, #8B5A2B 60%, #C4956A 80%, #F5EBE0 100%)',
            maskImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 100 10' preserveAspectRatio='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0,0 Q5,8 10,2 T20,4 T30,1 T40,6 T50,3 T60,7 T70,2 T80,5 T90,1 T100,4 L100,0 L0,0 Z' fill='black'/%3E%3C/svg%3E")`,
            WebkitMaskImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 100 10' preserveAspectRatio='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0,0 Q5,8 10,2 T20,4 T30,1 T40,6 T50,3 T60,7 T70,2 T80,5 T90,1 T100,4 L100,0 L0,0 Z' fill='black'/%3E%3C/svg%3E")`,
            maskSize: '100% 100%',
            WebkitMaskSize: '100% 100%'
          }}
        />
        
        {/* Burnt edge - Left */}
        <div 
          className="absolute top-0 -left-2 bottom-0 w-6 pointer-events-none"
          style={{
            background: 'linear-gradient(to right, transparent 0%, #3D2314 20%, #5C3A1E 40%, #8B5A2B 60%, #C4956A 80%, #F5EBE0 100%)',
            maskImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 10 100' preserveAspectRatio='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M10,0 Q2,5 8,10 T6,20 T9,30 T4,40 T7,50 T3,60 T8,70 T5,80 T9,90 T6,100 L10,100 L10,0 Z' fill='black'/%3E%3C/svg%3E")`,
            WebkitMaskImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 10 100' preserveAspectRatio='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M10,0 Q2,5 8,10 T6,20 T9,30 T4,40 T7,50 T3,60 T8,70 T5,80 T9,90 T6,100 L10,100 L10,0 Z' fill='black'/%3E%3C/svg%3E")`,
            maskSize: '100% 100%',
            WebkitMaskSize: '100% 100%'
          }}
        />
        
        {/* Burnt edge - Right */}
        <div 
          className="absolute top-0 -right-2 bottom-0 w-6 pointer-events-none"
          style={{
            background: 'linear-gradient(to left, transparent 0%, #3D2314 20%, #5C3A1E 40%, #8B5A2B 60%, #C4956A 80%, #F5EBE0 100%)',
            maskImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 10 100' preserveAspectRatio='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0,0 Q8,5 2,10 T4,20 T1,30 T6,40 T3,50 T7,60 T2,70 T5,80 T1,90 T4,100 L0,100 L0,0 Z' fill='black'/%3E%3C/svg%3E")`,
            WebkitMaskImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 10 100' preserveAspectRatio='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0,0 Q8,5 2,10 T4,20 T1,30 T6,40 T3,50 T7,60 T2,70 T5,80 T1,90 T4,100 L0,100 L0,0 Z' fill='black'/%3E%3C/svg%3E")`,
            maskSize: '100% 100%',
            WebkitMaskSize: '100% 100%'
          }}
        />
        
        {/* Paper texture overlay */}
        <div 
          className="absolute inset-0 pointer-events-none rounded-sm"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
            opacity: 0.06
          }}
        />
        
        {/* Aged paper stains */}
        <div 
          className="absolute inset-0 pointer-events-none rounded-sm"
          style={{
            background: `
              radial-gradient(ellipse 30% 20% at 15% 20%, rgba(139, 90, 43, 0.08) 0%, transparent 70%),
              radial-gradient(ellipse 25% 30% at 85% 75%, rgba(139, 90, 43, 0.06) 0%, transparent 70%),
              radial-gradient(ellipse 20% 15% at 70% 15%, rgba(139, 90, 43, 0.05) 0%, transparent 70%)
            `
          }}
        />

        {/* Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-6 sm:px-8 md:px-12 lg:px-16 py-8 sm:py-12 md:py-16">
        {/* Section heading */}
        <div className="text-center mb-16 sm:mb-20 md:mb-24">
          <p 
            className="text-sm sm:text-base tracking-[0.2em] uppercase text-[#5C5C52]"
            style={{
              fontFamily: "'Kamerik 105', sans-serif"
            }}
          >
            What our partners say
          </p>
        </div>

        {/* Single Testimonial Display */}
        <div className="relative min-h-[400px] sm:min-h-[350px] md:min-h-[320px]">
          <div
            key={activeTestimonial.id}
            className={`relative text-center transition-opacity duration-500`}
            style={{
              transform: `rotate(${activeTestimonial.rotation})`
            }}
          >
            {/* Quote */}
            <blockquote className="relative max-w-4xl mx-auto">
              {/* Animated opening quotation mark - beige */}
              <span 
                className="inline-block text-5xl sm:text-6xl md:text-7xl leading-none mr-2 animate-pulse-slow"
                style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  color: '#D9C1A5',
                  verticalAlign: 'top',
                  marginTop: '-0.1em'
                }}
                aria-hidden="true"
              >
                "
              </span>
              
              <p 
                className="inline text-xl sm:text-2xl md:text-[26px] lg:text-[28px] leading-relaxed sm:leading-[1.6] text-[#1F2937] whitespace-pre-line"
                style={{
                  fontFamily: "'Playfair Display', Georgia, serif"
                }}
              >
                {activeTestimonial.quote}
              </p>
              
              {/* Animated closing quotation mark - beige */}
              <span 
                className="inline-block text-5xl sm:text-6xl md:text-7xl leading-none ml-2 animate-pulse-slow"
                style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  color: '#D9C1A5',
                  verticalAlign: 'bottom',
                  marginBottom: '-0.2em',
                  animationDelay: '0.5s'
                }}
                aria-hidden="true"
              >
                "
              </span>
              
              <div className="mb-8 sm:mb-10"></div>

              {/* Attribution */}
              <footer className="text-center">
                <cite className="not-italic">
                  <span 
                    className="block text-base sm:text-lg font-medium text-[#0F172A] tracking-wide mb-1"
                    style={{
                      fontFamily: "'Kamerik 105', sans-serif"
                    }}
                  >
                    {activeTestimonial.name}
                  </span>
                  <span 
                    className="block text-sm sm:text-base text-[#5C5C52] tracking-[0.1em]"
                    style={{
                      fontFamily: "'Kamerik 105', sans-serif"
                    }}
                  >
                    {activeTestimonial.brand}
                  </span>
                </cite>
              </footer>
            </blockquote>
          </div>
        </div>

          {/* Dot indicators */}
          <div className="flex justify-center gap-3 mt-10 sm:mt-12">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-zublo-navy focus:ring-offset-2 focus:ring-offset-[#F5EBE0] ${
                  index === activeIndex 
                    ? 'bg-[#0F172A] scale-110' 
                    : 'bg-[#0F172A]/20 hover:bg-[#0F172A]/40'
                }`}
                aria-label={`View testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default TestimonialsSection

