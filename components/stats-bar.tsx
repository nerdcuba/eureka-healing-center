'use client'

import { useEffect, useRef, useState } from 'react'
import { useApp } from './theme-provider'
import { translations } from '@/lib/translations'

function AnimatedCounter({ value, inView }: { value: string; inView: boolean }) {
  const [displayValue, setDisplayValue] = useState('0')
  const numericValue = parseInt(value.replace(/\D/g, ''))
  const suffix = value.replace(/[0-9]/g, '')

  useEffect(() => {
    if (!inView) return

    const duration = 2000
    const steps = 60
    const increment = numericValue / steps
    let current = 0
    let step = 0

    const timer = setInterval(() => {
      step++
      current = Math.min(Math.round(increment * step), numericValue)
      setDisplayValue(current.toString())

      if (step >= steps) {
        clearInterval(timer)
        setDisplayValue(numericValue.toString())
      }
    }, duration / steps)

    return () => clearInterval(timer)
  }, [inView, numericValue])

  return (
    <span className="tabular-nums">
      {displayValue}{suffix}
    </span>
  )
}

export function StatsBar() {
  const { language } = useApp()
  const t = translations.stats
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { threshold: 0.3 }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [])

  const stats = [
    { value: t.stat1.value, label: t.stat1[language] },
    { value: t.stat2.value, label: t.stat2[language] },
    { value: t.stat3.value, label: t.stat3[language] },
    { value: t.stat4.value, label: t.stat4[language] },
  ]

  return (
    <section ref={ref} className="bg-primary py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`text-center transition-all duration-500 ${
                inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-primary-foreground mb-2">
                <AnimatedCounter value={stat.value} inView={inView} />
              </div>
              <div className="text-sm md:text-base text-primary-foreground/80">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
