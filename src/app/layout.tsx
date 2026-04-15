import type { Metadata } from 'next'
import { Cormorant_Garamond, Instrument_Sans, JetBrains_Mono } from 'next/font/google'
import Nav from '@/components/layout/Nav'
import Footer from '@/components/layout/Footer'
import CursorGlow from '@/components/shared/CursorGlow'
import './globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

const instrument = Instrument_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-instrument',
  display: 'swap',
})

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'RentAI — Property Intelligence Agent',
  description: "Voice-first property intelligence for India. Fair value, behavioural landlord profiling, and autonomous negotiation. Launching Bangalore, November 2026.",
  keywords: ['property', 'rental', 'India', 'intelligence', 'Bangalore', 'real estate'],
  openGraph: {
    title: 'RentAI — Property Intelligence Agent',
    description: "India's $650B property market runs on behaviour, not data.",
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${instrument.variable} ${jetbrains.variable}`}>
      <body>
        <CursorGlow />
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
