'use client'

import { useApp } from './theme-provider'
import { translations } from '@/lib/translations'

export function Footer() {
  const { language } = useApp()
  const t = translations.footer

  return (
    <footer className="bg-background py-8 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <svg viewBox="0 0 24 24" className="w-5 h-5 text-primary-foreground" fill="currentColor">
                <path d="M12 2C9.5 2 7.5 4 7.5 6.5C7.5 8 8.2 9.3 9.3 10.1C8.5 10.5 8 11.4 8 12.5V14C8 15.1 8.9 16 10 16H10.5V21C10.5 21.6 10.9 22 11.5 22H12.5C13.1 22 13.5 21.6 13.5 21V16H14C15.1 16 16 15.1 16 14V12.5C16 11.4 15.5 10.5 14.7 10.1C15.8 9.3 16.5 8 16.5 6.5C16.5 4 14.5 2 12 2Z"/>
              </svg>
            </div>
            <span className="font-serif font-bold text-foreground">EUREKA</span>
          </div>

          {/* Copyright & EIN */}
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-sm text-muted-foreground">
            <span>{t.copyright[language]}</span>
            <span className="hidden sm:block">•</span>
            <span>{t.ein}</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
