'use client'

import { useState } from 'react'
import { useApp } from './theme-provider'
import { translations } from '@/lib/translations'
import { Menu, X, Sun, Moon } from 'lucide-react'

export function Navbar() {
  const { theme, toggleTheme, language, setLanguage } = useApp()
  const [mobileOpen, setMobileOpen] = useState(false)
  const t = translations.nav

  const navLinks = [
    { href: '#services', label: t.services },
    { href: '#process', label: t.process },
    { href: '#why-us', label: t.whyUs },
    { href: '#faq', label: t.faq },
    { href: '#contact', label: t.contact },
  ]

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass border-b border-border/50 transition-theme">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
              <svg viewBox="0 0 24 24" className="w-6 h-6 text-primary-foreground" fill="currentColor">
                <path d="M12 2C9.5 2 7.5 4 7.5 6.5C7.5 8 8.2 9.3 9.3 10.1C8.5 10.5 8 11.4 8 12.5V14C8 15.1 8.9 16 10 16H10.5V21C10.5 21.6 10.9 22 11.5 22H12.5C13.1 22 13.5 21.6 13.5 21V16H14C15.1 16 16 15.1 16 14V12.5C16 11.4 15.5 10.5 14.7 10.1C15.8 9.3 16.5 8 16.5 6.5C16.5 4 14.5 2 12 2Z"/>
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-xl font-bold text-foreground leading-tight">EUREKA</span>
              <span className="text-[10px] tracking-[0.2em] text-muted-foreground uppercase">Healing Center</span>
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                {link.label[language]}
              </a>
            ))}
          </div>

          {/* Right side controls */}
          <div className="flex items-center gap-3">
            {/* Language Toggle */}
            <div className="flex items-center bg-muted rounded-full p-1">
              <button
                onClick={() => setLanguage('en')}
                className={`px-3 py-1 text-sm font-medium rounded-full transition-all ${
                  language === 'en'
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                EN
              </button>
              <button
                onClick={() => setLanguage('es')}
                className={`px-3 py-1 text-sm font-medium rounded-full transition-all ${
                  language === 'es'
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                ES
              </button>
            </div>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full bg-muted hover:bg-muted/80 transition-colors"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? (
                <Moon className="w-5 h-5 text-foreground" />
              ) : (
                <Sun className="w-5 h-5 text-foreground" />
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-muted transition-colors"
              aria-label="Toggle menu"
            >
              {mobileOpen ? (
                <X className="w-6 h-6 text-foreground" />
              ) : (
                <Menu className="w-6 h-6 text-foreground" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ${
            mobileOpen ? 'max-h-80 pb-4' : 'max-h-0'
          }`}
        >
          <div className="flex flex-col gap-2 pt-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-4 py-2 text-base font-medium text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors"
              >
                {link.label[language]}
              </a>
            ))}
          </div>
        </div>
      </nav>
    </header>
  )
}
