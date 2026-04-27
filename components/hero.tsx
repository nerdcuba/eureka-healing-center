'use client'

import { useApp } from './theme-provider'
import { translations } from '@/lib/translations'
import { MapPin, Star, Users } from 'lucide-react'

export function Hero() {
  const { language } = useApp()
  const t = translations.hero

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
      {/* Animated Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/10 animate-gradient" />
      
      {/* Decorative Elements */}
      <div className="absolute top-1/4 right-10 w-72 h-72 bg-accent/20 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-10 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text */}
          <div className="space-y-8">
            {/* Eyebrow */}
            <div className="inline-block">
              <span className="text-xs md:text-sm font-semibold tracking-[0.2em] text-accent uppercase">
                {t.eyebrow[language]}
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold leading-tight text-balance">
              {t.headlinePart1[language]}{' '}
              <span className="text-accent">{t.headlinePart2[language]}</span>
            </h1>

            {/* Subheadline */}
            <p className="text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed">
              {t.subheadline[language]}
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-accent-foreground bg-accent rounded-xl hover:bg-accent/90 transition-all animate-pulse-ring"
              >
                {t.ctaPrimary[language]}
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-foreground bg-transparent border-2 border-border rounded-xl hover:bg-muted transition-colors"
              >
                {t.ctaSecondary[language]}
              </a>
            </div>

            {/* Trust Stats */}
            <div className="flex flex-wrap gap-6 pt-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Users className="w-5 h-5 text-primary" />
                <span>{t.stat1[language]}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Star className="w-5 h-5 text-gold" />
                <span>{t.stat2[language]}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="w-5 h-5 text-accent" />
                <span>{t.stat3[language]}</span>
              </div>
            </div>
          </div>

          {/* Right Column - Visual Elements */}
          <div className="relative hidden lg:block">
            {/* Large Organic Blob */}
            <div className="relative w-full aspect-square">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-accent/30 rounded-[60%_40%_30%_70%/60%_30%_70%_40%] animate-float" />
              
              {/* Floating Icons */}
              <div className="absolute top-10 left-10 w-20 h-20 bg-card rounded-2xl shadow-lg flex items-center justify-center animate-float">
                <svg viewBox="0 0 24 24" className="w-10 h-10 text-primary" fill="currentColor">
                  <path d="M12 2C9.5 2 7.5 4 7.5 6.5C7.5 8 8.2 9.3 9.3 10.1C8.5 10.5 8 11.4 8 12.5V14C8 15.1 8.9 16 10 16H10.5V21C10.5 21.6 10.9 22 11.5 22H12.5C13.1 22 13.5 21.6 13.5 21V16H14C15.1 16 16 15.1 16 14V12.5C16 11.4 15.5 10.5 14.7 10.1C15.8 9.3 16.5 8 16.5 6.5C16.5 4 14.5 2 12 2Z"/>
                </svg>
              </div>
              
              <div className="absolute top-1/3 right-5 w-16 h-16 bg-card rounded-2xl shadow-lg flex items-center justify-center animate-float-delayed">
                <svg viewBox="0 0 24 24" className="w-8 h-8 text-accent" fill="currentColor">
                  <path d="M4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm16-4H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-1 9h-4v4h-2v-4H9V9h4V5h2v4h4v2z"/>
                </svg>
              </div>
              
              <div className="absolute bottom-20 left-20 w-24 h-24 bg-card rounded-2xl shadow-lg flex items-center justify-center animate-float-delayed-2">
                {/* Florida State Outline SVG */}
                <svg viewBox="0 0 100 120" className="w-14 h-14 text-primary" fill="currentColor">
                  <path d="M25,5 L75,5 L80,15 L85,25 L88,40 L90,55 L88,70 L82,85 L70,100 L60,115 L55,110 L50,105 L45,95 L40,80 L35,65 L30,50 L25,35 L20,20 L25,5 Z" />
                </svg>
              </div>

              {/* Decorative circles */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 border-2 border-primary/20 rounded-full" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 border border-accent/10 rounded-full" />
            </div>
          </div>
        </div>
      </div>

      {/* Wave Divider */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="w-full h-12 md:h-16">
          <path
            d="M0,40 C240,80 480,0 720,40 C960,80 1200,0 1440,40 L1440,60 L0,60 Z"
            className="fill-primary"
          />
        </svg>
      </div>
    </section>
  )
}
