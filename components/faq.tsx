'use client'

import { useState, useEffect, useRef } from 'react'
import { useApp } from './theme-provider'
import { translations } from '@/lib/translations'
import { ChevronDown } from 'lucide-react'

export function FAQ() {
  const { language } = useApp()
  const t = translations.faq
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
        }
      },
      { threshold: 0.1 }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="faq" ref={ref} className="relative py-20 md:py-32 bg-card overflow-hidden">
      {/* Decorative Section Number */}
      <div className="absolute top-10 right-10 text-[200px] md:text-[300px] font-serif font-bold text-muted/20 select-none pointer-events-none leading-none">
        04
      </div>

      <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground">
            {t.title[language]}
          </h2>
        </div>

        {/* Accordion */}
        <div className="space-y-4">
          {t.items.map((item, index) => {
            const isOpen = openIndex === index
            return (
              <div
                key={index}
                className={`bg-background rounded-xl border-l-4 transition-all duration-500 ${
                  isOpen ? 'border-accent shadow-lg' : 'border-transparent shadow-sm'
                } ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full flex items-center justify-between p-6 text-left"
                >
                  <span className="text-lg font-semibold text-foreground pr-4">
                    {item.question[language]}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-muted-foreground flex-shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    isOpen ? 'max-h-96' : 'max-h-0'
                  }`}
                >
                  <p className="px-6 pb-6 text-muted-foreground leading-relaxed">
                    {item.answer[language]}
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
