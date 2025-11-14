import type { Metadata } from 'next'
import { Cormorant_Garamond, Inter } from 'next/font/google'
import { ThemeProvider } from '@/lib/theme-provider'
import { SkipLink } from '@/components/skip-link'
import './globals.css'

const serif = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-serif',
})

const sans = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-sans',
})

export const metadata: Metadata = {
  title: 'ClikXo - Digital Agency Portfolio',
  description: 'ClikXo is a digital agency combining design excellence with technical precision. We craft premium digital experiences that tell stories and drive results.',
  keywords: ['digital agency', 'web development', 'design', 'branding', 'motion graphics', 'ClikXo'],
  authors: [{ name: 'ClikXo Team' }],
  robots: 'index, follow',
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="theme-color" content="#000000" />
      </head>
      <body className="font-sans antialiased bg-neutral-950 text-neutral-200">
        <SkipLink />
        <ThemeProvider defaultTheme="system" storageKey="clikxo-theme">
          <div className="min-h-screen">
            {children}
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}