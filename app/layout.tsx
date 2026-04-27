import type { Metadata, Viewport } from 'next'
import { Fraunces, Plus_Jakarta_Sans } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const fraunces = Fraunces({ 
  subsets: ["latin"],
  variable: '--font-fraunces',
  display: 'swap',
})

const jakarta = Plus_Jakarta_Sans({ 
  subsets: ["latin"],
  variable: '--font-jakarta',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Eureka Healing Center | Florida Dental License Consulting',
  description: 'We help foreign-trained dentists and dental hygienists navigate the credential evaluation and license revalidation process in the State of Florida.',
  keywords: ['dental license', 'Florida dentist', 'credential evaluation', 'ADEX exam', 'dental hygienist', 'foreign dentist', 'license revalidation'],
  authors: [{ name: 'Eureka Healing Center' }],
  openGraph: {
    title: 'Eureka Healing Center | Florida Dental License Consulting',
    description: 'Your path to practicing dentistry in Florida starts here. Expert guidance for foreign-trained dental professionals.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FAF7F2' },
    { media: '(prefers-color-scheme: dark)', color: '#0D1A20' },
  ],
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${fraunces.variable} ${jakarta.variable} font-sans antialiased transition-theme`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
