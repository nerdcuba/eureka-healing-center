'use client'

import { useEffect, useRef, useState } from 'react'
import { useApp } from './theme-provider'
import { translations } from '@/lib/translations'
import { Check } from 'lucide-react'

export function WhyUs() {
  const { language } = useApp()
  const t = translations.whyUs
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
        }
      },
      { threshold: 0.2 }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="why-us" ref={ref} className="relative py-20 md:py-32 bg-card overflow-hidden">
      {/* Decorative Section Number */}
      <div className="absolute top-10 left-10 text-[200px] md:text-[300px] font-serif font-bold text-muted/20 select-none pointer-events-none leading-none">
        03
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground">
            {t.title[language]}
          </h2>
        </div>

        {/* Split Layout */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left - Quote */}
          <div
            className={`relative transition-all duration-700 ${
              inView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
            }`}
          >
            {/* Decorative Quote Marks */}
            <div className="absolute -top-8 -left-4 text-[120px] md:text-[180px] font-serif text-accent/20 leading-none select-none">
              &ldquo;
            </div>
            
            <blockquote className="relative z-10 text-2xl md:text-3xl lg:text-4xl font-serif italic text-foreground leading-relaxed pl-8 md:pl-12">
              {t.quote[language]}
            </blockquote>

            {/* Decorative accent line */}
            <div className="mt-8 w-24 h-1 bg-accent rounded-full" />
          </div>

          {/* Right - Benefits */}
          <div className="space-y-4 md:space-y-6">
            {t.benefits.map((benefit, index) => (
              <div
                key={index}
                className={`flex items-start gap-4 transition-all duration-500 ${
                  inView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center">
                  <Check className="w-5 h-5 text-accent" />
                </div>
                <span className="text-lg text-foreground leading-relaxed pt-0.5">
                  {benefit[language]}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
