'use client'

import { useEffect, useRef, useState } from 'react'
import { useApp } from './theme-provider'
import { translations } from '@/lib/translations'
import { FileText, ClipboardList, Scale, Sparkles, Users, FileCheck } from 'lucide-react'

const iconMap = [FileText, ClipboardList, Scale, Sparkles, Users, FileCheck]

export function Services() {
  const { language } = useApp()
  const t = translations.services
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)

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
    <section id="services" ref={ref} className="relative py-20 md:py-32 bg-card overflow-hidden">
      {/* Decorative Section Number */}
      <div className="absolute top-10 left-10 text-[200px] md:text-[300px] font-serif font-bold text-muted/30 select-none pointer-events-none leading-none">
        01
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground mb-4">
            {t.title[language]}
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            {t.subtitle[language]}
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {t.items.map((service, index) => {
            const Icon = iconMap[index]
            return (
              <div
                key={index}
                className={`group relative bg-background rounded-2xl p-6 md:p-8 border-l-4 border-accent shadow-sm hover:shadow-xl transition-all duration-300 ${
                  inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                {/* Icon */}
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                  <Icon className="w-7 h-7 text-primary" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  {service.title[language]}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {service.description[language]}
                </p>

                {/* Hover glow effect */}
                <div className="absolute inset-0 rounded-2xl bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
