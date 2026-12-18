import { notFound } from 'next/navigation'
import Link from 'next/link'
import { Clock, ArrowUpRight } from 'lucide-react'
import { SiteNav } from '@/components/site-nav'
import { SiteFooter } from '@/components/site-footer'
import { Reveal } from '@/components/reveal'
import { TreatmentHero } from '@/components/treatment-hero'
import { ContactSection } from '@/components/contact-section'
import { getTreatmentBySlug, getAllTreatments } from '@/lib/behandelingen-data'
import { TREATMENT_CONTENT } from '@/lib/behandelingen-content'
import { TrustPillars } from '@/components/trust-pillars'
import { PmuFaqSection } from '@/components/pmu-faq-section'

// ─── Static params ────────────────────────────────────────────────────────────
export function generateStaticParams() {
  return getAllTreatments().map((t) => ({ slug: t.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const t = getTreatmentBySlug(slug)
  if (!t) return {}

  const naam = t.category === 'Ontharen' ? `Ontharen: ${t.name}` : t.name
  const title = `${naam} in Almere — Zen Spa`
  // Beschrijving met prijs en plaats, binnen de ±160 tekens die Google toont
  const feiten = `${[t.price, t.duration].filter(Boolean).join(', ')} bij Zen Spa in Almere Buiten.`
  const ruimte = 158 - feiten.length - (naam.length + 2)
  const tekst = t.description.length <= ruimte
    ? t.description
    : `${t.description.slice(0, ruimte).replace(/[\s,;:.—-]+\S*$/, '')}…`
  const description = `${naam}. ${tekst} ${feiten}`.replace(`${naam}. ${naam}`, naam)

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: 'website',
      locale: 'nl_NL',
      siteName: 'Zen Spa',
      images: [{ url: t.image || '/og.jpg', alt: t.name }],
    },
  }
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default async function TreatmentDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const t = getTreatmentBySlug(slug)
  if (!t) notFound()

  const content = TREATMENT_CONTENT[slug]
  const bodyText = content?.body ?? t.description

  const priceNum = parseFloat(t.price.replace(/[^0-9,]/g, '').replace(',', '.')) || undefined
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: t.name,
    description: t.description,
    provider: {
      '@type': 'BeautySalon',
      '@id': 'https://zenspa.nl/#salon',
      name: 'Zen Spa',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Kretastraat 77',
        addressLocality: 'Almere',
        postalCode: '1339 VT',
        addressCountry: 'NL',
      },
      telephone: '+31653207729',
      url: 'https://zenspa.nl',
    },
    ...(priceNum ? {
      offers: {
        '@type': 'Offer',
        price: priceNum,
        priceCurrency: 'EUR',
        availability: 'https://schema.org/InStock',
        url: 'https://zenspa.nl/boeken',
      },
    } : {}),
    serviceType: t.category ?? 'Schoonheidsbehandeling',
    areaServed: { '@type': 'City', name: 'Almere' },
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://zenspa.nl' },
      { '@type': 'ListItem', position: 2, name: 'Behandelingen', item: 'https://zenspa.nl/behandelingen' },
      { '@type': 'ListItem', position: 3, name: t.name, item: `https://zenspa.nl/behandelingen/${slug}` },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <SiteNav />
      <main id="main-content" tabIndex={-1}>

        {/* ── 1. Hero ───────────────────────────────────────────────── */}
        <TreatmentHero t={t} />

        {/* ── 2. Trust marquee (pull-up over hero) ─────────────────── */}
        <TrustPillars />

        {/* ── 3. Behandeling info + afspraak ───────────────────────── */}
        <section className="bg-background py-20 md:py-28 lg:py-36">
          <div className="mx-auto max-w-3xl px-5 md:px-6">
            <Reveal>
              <h2 className="font-heading text-[36px] leading-[1.08] tracking-tight md:text-[48px] lg:text-[60px]">
                {t.name}
              </h2>
            </Reveal>

            <Reveal delay={60}>
              <p className="mt-6 text-[17px] leading-[1.9] text-muted-foreground md:text-[18px]">
                {bodyText}
              </p>
            </Reveal>

            {/* Info + booking */}
            <Reveal delay={100}>
              <div className="mt-10 flex flex-col gap-8 border-t border-foreground/10 pt-8 sm:flex-row sm:items-center sm:gap-12">

                {/* Duur */}
                {t.duration && (
                  <div className="flex flex-col gap-1">
                    <p className="text-[11px] font-semibold tracking-[0.18em] text-foreground/40 uppercase">Duur</p>
                    <p className="flex items-center gap-2 font-heading text-[22px] font-semibold leading-tight">
                      <Clock className="h-4 w-4 text-accent" aria-hidden />
                      {t.duration}
                    </p>
                  </div>
                )}

                {/* Prijs */}
                <div className="flex flex-col gap-1">
                  <p className="text-[11px] font-semibold tracking-[0.18em] text-foreground/40 uppercase">Prijs</p>
                  <p className="font-heading text-[22px] font-semibold leading-tight text-accent">{t.price}</p>
                </div>

                {/* CTA */}
                <div className="sm:ml-auto">
                  <Link
                    href={`/boeken?behandeling=${t.slug}`}
                    className="inline-flex items-center gap-3 rounded-full bg-foreground px-8 py-4 text-[15px] font-semibold text-background transition-all duration-300 hover:scale-[1.03] hover:bg-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
                  >
                    Maak een afspraak
                    <ArrowUpRight className="h-4 w-4" aria-hidden />
                  </Link>
                </div>

              </div>
            </Reveal>
          </div>
        </section>

        {/* ── 4. PMU uitleg + FAQ (alleen PMU-behandelingen) ───────── */}
        {t.category === 'Permanente Make-up' && (
          <section className="bg-background pb-4 md:pb-8">
            <div className="mx-auto max-w-3xl px-5 md:px-6">
              <PmuFaqSection />
            </div>
          </section>
        )}

        {/* ── 5. Contact ────────────────────────────────────────────── */}
        <ContactSection />

      </main>
      <SiteFooter bg="bg-background" />
    </>
  )
}
