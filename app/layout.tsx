import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Montserrat } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-cormorant',
})

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-montserrat',
})

export const metadata: Metadata = {
  title: 'Peter & Femme Noir | Wedding Invitation',
  description: 'Deux cœurs. Une promesse. Une éternité. Join us for our wedding celebration on February 14, 2027 in Kinshasa, RDC.',
  keywords: ['wedding', 'invitation', 'Peter', 'Femme Noir', 'Kinshasa', 'mariage'],
  authors: [{ name: 'Peter & Femme Noir' }],
  openGraph: {
    title: 'Peter & Femme Noir | Wedding Invitation',
    description: 'Deux cœurs. Une promesse. Une éternité.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  themeColor: '#7B0B1B',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" className="bg-noir-profond">
      <body className={`${cormorant.variable} ${montserrat.variable} font-serif antialiased overflow-x-hidden`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
