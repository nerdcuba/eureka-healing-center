'use client'

import { useEffect, useRef, useState } from 'react'
import { useApp } from './theme-provider'
import { translations } from '@/lib/translations'
import { ArrowRight, MapPin, Mail } from 'lucide-react'

export function Contact() {
  const { language } = useApp()
  const t = translations.contact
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
    <section id="contact" ref={ref} className="relative py-20 md:py-32 bg-primary overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-primary-foreground/5 rounded-full blur-3xl" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div
          className={`transition-all duration-700 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {/* Title */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-primary-foreground mb-6">
            {t.title[language]}
          </h2>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-primary-foreground/80 max-w-2xl mx-auto mb-10">
            {t.subtitle[language]}
          </p>

          {/* CTA Button */}
          <a
            href="mailto:contact@eurekahealingcenter.com"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 text-lg font-semibold text-accent-foreground bg-accent rounded-xl hover:bg-accent/90 transition-all animate-pulse-ring mb-12"
          >
            {t.cta[language]}
            <ArrowRight className="w-5 h-5" />
          </a>

          {/* Contact Info */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 md:gap-12 text-primary-foreground/80">
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-accent" />
              <span className="text-sm md:text-base">{t.address}</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-5 h-5 text-accent" />
              <span className="text-sm md:text-base">{t.email[language]}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
