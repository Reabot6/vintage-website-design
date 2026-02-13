import type { Metadata } from 'next'

import './globals.css'

export const metadata: Metadata = {
  title: '@4thevintagevault - Curated Vintage Art & Interior Decor',
  description: 'Discover exquisite vintage furnishings, art, and interior decor pieces curated by Déesse. From chairs to paintings, frames, accessories, and more. A curated collection bringing vintage prestige and architectural elegance to your space.',
  generator: 'v0.app',
  openGraph: {
    title: '@4thevintagevault - Vintage Art & Decor',
    description: 'Discover curated vintage furnishings and interior decor. Valentine deals available now!',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: '@4thevintagevault vintage collection',
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: '@4thevintagevault - Curated Vintage Art & Decor',
    description: 'Exquisite vintage furnishings and interior decor pieces',
    images: ['/og-image.jpg'],
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="scroll-smooth-custom">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="font-lora antialiased bg-background text-foreground">{children}</body>
    </html>
  )
}
