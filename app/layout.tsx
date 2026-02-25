import type { Metadata } from 'next'
import { DM_Sans, Instrument_Serif, Inter } from 'next/font/google'
import './globals.css'
import { MotionProvider } from '@/components/providers/MotionProvider'
import { SmoothScroll } from '@/components/providers/SmoothScroll'
import { PageTransition } from '@/components/PageTransition'
import { Analytics } from '@vercel/analytics/react'

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
})

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
  weight: '400',
  style: ['normal', 'italic'],
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  weight: ['300', '400', '500', '600'],
})

export const metadata: Metadata = {
  title: 'Gourmet AI — Snap Your Fridge. Get Real Recipes.',
  description: 'Turn a photo of your ingredients into personalized recipes from real cooking sites.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${dmSans.variable} ${instrumentSerif.variable} ${inter.variable}`}>
      <body>
        <MotionProvider>
          <PageTransition>
            <SmoothScroll>
              {children}
            </SmoothScroll>
          </PageTransition>
        </MotionProvider>
        <Analytics />
      </body>
    </html>
  )
}
