import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Inter } from 'next/font/google'
import { CursorGlow } from '@/components/cursor-glow'
import { SmoothScroll } from '@/components/smooth-scroll'
import './globals.css'

const display = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
})

const body = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'NexaFlow Interiors — Luxury Interior Design & Turnkey Fit-Out',
    template: '%s | NexaFlow Interiors',
  },
  description:
    'NexaFlow Interiors is a luxury interior design and turnkey fit-out studio crafting residential, commercial and hospitality spaces across Dubai, London, New York and Lahore.',
  keywords: [
    'luxury interior design',
    'interior design studio Dubai',
    'turnkey fit-out',
    'residential interior design',
    'commercial interior design',
    'hospitality interiors',
  ],
  metadataBase: new URL('https://nexaflow-interiors.example.com'),
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    title: 'NexaFlow Interiors — Luxury Interior Design & Turnkey Fit-Out',
    description:
      'Award-winning interior architecture, styling and turnkey delivery for homes, workplaces and hospitality venues.',
    siteName: 'NexaFlow Interiors',
    images: [{ url: '/images/hero-living-room.png', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NexaFlow Interiors — Luxury Interior Design & Turnkey Fit-Out',
    description:
      'Award-winning interior architecture, styling and turnkey delivery for homes, workplaces and hospitality venues.',
    images: ['/images/hero-living-room.png'],
  },
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#111823',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} bg-background`}>
      <body className="antialiased">
        <SmoothScroll />
        <CursorGlow />
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
