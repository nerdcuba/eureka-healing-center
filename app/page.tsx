'use client'

import { AppProvider } from '@/components/theme-provider'
import { Navbar } from '@/components/navbar'
import { Hero } from '@/components/hero'
import { StatsBar } from '@/components/stats-bar'
import { Services } from '@/components/services'
import { Process } from '@/components/process'
import { WhyUs } from '@/components/why-us'
import { Testimonials } from '@/components/testimonials'
import { FAQ } from '@/components/faq'
import { Contact } from '@/components/contact'
import { Footer } from '@/components/footer'

export default function Home() {
  return (
    <AppProvider>
      <div className="min-h-screen bg-background text-foreground transition-theme">
        <Navbar />
        <main>
          <Hero />
          <StatsBar />
          <Services />
          <Process />
          <WhyUs />
          <Testimonials />
          <FAQ />
          <Contact />
        </main>
        <Footer />
      </div>
    </AppProvider>
  )
}
