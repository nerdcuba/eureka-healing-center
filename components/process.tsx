'use client'

import { useEffect, useRef, useState } from 'react'
import { useApp } from './theme-provider'
import { translations } from '@/lib/translations'
import { Search, BarChart3, Target, Trophy } from 'lucide-react'

const iconMap = [Search, BarChart3, Target, Trophy]

export function Process() {
  const { language } = useApp()
  const t = translations.process
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)
  const [activeStep, setActiveStep] = useState(0)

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

  useEffect(() => {
    if (!inView) return

    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % t.steps.length)
    }, 3000)

    return () => clearInterval(interval)
  }, [inView, t.steps.length])

  return (
    <section id="process" ref={ref} className="relative py-20 md:py-32 bg-background overflow-hidden">
      {/* Decorative Section Number */}
      <div className="absolute top-10 right-10 text-[200px] md:text-[300px] font-serif font-bold text-muted/20 select-none pointer-events-none leading-none">
        02
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground mb-4 text-balance">
            {t.title[language]}
          </h2>
        </div>

        {/* Desktop Timeline */}
        <div className="hidden md:block">
          {/* Connecting Line */}
          <div className="relative mb-12">
            <div className="absolute top-8 left-0 right-0 h-1 bg-muted rounded-full" />
            <div
              className="absolute top-8 left-0 h-1 bg-accent rounded-full transition-all duration-1000"
              style={{ width: `${((activeStep + 1) / t.steps.length) * 100}%` }}
            />

            {/* Steps */}
            <div className="grid grid-cols-4 gap-8 relative">
              {t.steps.map((step, index) => {
                const Icon = iconMap[index]
                const isActive = index <= activeStep
                return (
                  <div
                    key={index}
                    className={`flex flex-col items-center text-center transition-all duration-500 ${
                      inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                    }`}
                    style={{ transitionDelay: `${index * 150}ms` }}
                  >
                    {/* Step Circle */}
                    <div
                      className={`w-16 h-16 rounded-full flex items-center justify-center mb-6 transition-all duration-300 ${
                        isActive
                          ? 'bg-accent text-accent-foreground scale-110'
                          : 'bg-muted text-muted-foreground'
                      }`}
                    >
                      <Icon className="w-7 h-7" />
                    </div>

                    {/* Step Content */}
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      {step.title[language]}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {step.description[language]}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Mobile Vertical Stepper */}
        <div className="md:hidden space-y-8">
          {t.steps.map((step, index) => {
            const Icon = iconMap[index]
            const isActive = index <= activeStep
            return (
              <div
                key={index}
                className={`flex gap-4 transition-all duration-500 ${
                  inView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                {/* Step Indicator */}
                <div className="flex flex-col items-center">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
                      isActive
                        ? 'bg-accent text-accent-foreground'
                        : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  {index < t.steps.length - 1 && (
                    <div
                      className={`w-0.5 h-16 mt-2 transition-colors duration-300 ${
                        isActive ? 'bg-accent' : 'bg-muted'
                      }`}
                    />
                  )}
                </div>

                {/* Step Content */}
                <div className="flex-1 pb-4">
                  <h3 className="text-lg font-semibold text-foreground mb-1">
                    {step.title[language]}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {step.description[language]}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
