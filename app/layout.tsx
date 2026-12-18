import { Geist, Geist_Mono, Nunito_Sans, EB_Garamond } from "next/font/google"
import type { Metadata, Viewport } from "next"
import { ViewTransition } from "react"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { SmoothScroll } from "@/components/smooth-scroll"
import { FeedbackWidget } from "@/components/feedback-widget"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  metadataBase: new URL('https://zenspa.nl'),
  alternates: { canonical: './' },
  // Eigendomsbewijs voor Google Search Console en Bing Webmaster Tools: laten staan
  verification: {
    google: 'ENzOY38BfjkKtJDxilpXgraQWavM8TYTKY72RJc-H1Q',
    other: { 'msvalidate.01': 'DD5231A05CE75F1298262F9308E2D2F7' },
  },
  openGraph: {
    type: 'website',
    locale: 'nl_NL',
    siteName: 'Zen Spa',
    images: [{ url: '/og.jpg', width: 1200, height: 630, alt: 'Gezichtsbehandeling bij Zen Spa in Almere Buiten' }],
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#f8f2e8',
}

const ebGaramondHeading = EB_Garamond({subsets:['latin'],variable:'--font-heading'});

const nunitoSans = Nunito_Sans({subsets:['latin'],variable:'--font-sans'})

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'BeautySalon',
  '@id': 'https://zenspa.nl/#salon',
  name: 'Zen Spa',
  areaServed: { '@type': 'City', name: 'Almere' },
  alternateName: 'Zen Spa Almere Buiten',
  description: 'Gecertificeerde schoonheidssalon in Almere Buiten, met 25+ jaar ervaring. Specialisaties: gezichtsbehandelingen, permanente make-up (PMU), microneedling, spa pedicure en ontharen.',
  url: 'https://zenspa.nl',
  telephone: '+31653207729',
  email: 'info@zenspa.nl',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Kretastraat 77',
    addressLocality: 'Almere',
    addressRegion: 'Flevoland',
    postalCode: '1339 VT',
    addressCountry: 'NL',
  },
  openingHoursSpecification: [
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday'], opens: '09:30', closes: '21:00' },
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Tuesday', 'Friday'], opens: '09:00', closes: '14:30' },
  ],
  priceRange: '€€',
  currenciesAccepted: 'EUR',
  image: 'https://zenspa.nl/hero.jpg',
  founder: {
    '@type': 'Person',
    name: 'Çigdem',
    jobTitle: 'Gecertificeerd schoonheidsspecialiste & PMU-specialist',
  },
  sameAs: [
    'https://www.instagram.com/cigdemzenspa',
    'https://www.facebook.com/zenspa.almerebuiten',
  ],
  hasMap: 'https://maps.google.com/?q=Kretastraat+77,+1339+VT+Almere',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="nl"
      suppressHydrationWarning
      className={cn("antialiased", fontMono.variable, "font-sans", nunitoSans.variable, ebGaramondHeading.variable)}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        <ThemeProvider>
          <SmoothScroll />
          <ViewTransition default="page-fade">{children}</ViewTransition>
          <FeedbackWidget />
        </ThemeProvider>
      </body>
    </html>
  )
}
