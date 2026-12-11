import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { Clock, CalendarDays, Sparkles, Check } from 'lucide-react'
import { SiteNav } from '@/components/site-nav'
import { SiteFooter } from '@/components/site-footer'
import { Reveal } from '@/components/reveal'
import { ReviewsCarousel } from '@/components/reviews-carousel'
import { CountUp } from '@/components/count-up'
import { BookingCTA } from '@/components/booking-cta'
import { TreatmentHero } from '@/components/treatment-hero'
import { TrustPillars } from '@/components/trust-pillars'
import { FaqSection } from '@/components/faq-section'
import { ContactSection } from '@/components/contact-section'
import { getTreatmentBySlug, getAllTreatments } from '@/lib/behandelingen-data'

// ─── Per-category default content ────────────────────────────────────────────
const CAT: Record<string, {
  frequency: string
  benefits: string[]
  idealFor: string[]
  pullQuote: string
  heading: string
  body: string
  steps: Array<{ title: string; description: string }>
  marquee?: string
}> = {
  Gezicht: {
    frequency: 'Elke 4–6 weken',
    benefits: ['Stralende huid', 'Diepe hydratatie', 'Verfijnde poriën'],
    idealFor: ['Droge of gecombineerde huid', 'Zichtbaar vermoeid uiterlijk', 'Eerste huidverzorgingsritueel'],
    pullQuote: 'Ideaal voor wie dagelijks de belasting van stress, zonlicht en omgeving voelt — en eindelijk een huid wil die straalt van binnenuit.',
    heading: 'Zichtbaar Resultaat voor Langdurige Straling',
    body: 'Mijn gezichtsbehandelingen zijn zorgvuldig samengesteld om jouw huid op diepte te verzorgen. Met professionele producten en gerichte technieken werk ik aan een stralende, gezonde huid.',
    steps: [
      { title: 'Huidanalyse', description: 'Grondige analyse van jouw huidtype en eventuele aandachtspunten.' },
      { title: 'Reiniging & Peeling', description: 'Diepe reiniging verwijdert onzuiverheden en dode huidcellen voor een heldere basis.' },
      { title: 'Gerichte Behandeling', description: 'Masker en serum op maat voor jouw specifieke huidbehoefte en -doelen.' },
      { title: 'Afsluiting & Advies', description: 'Intensieve hydratatie en persoonlijk thuisverzorgingsadvies voor langdurig resultaat.' },
    ],
  },
  'Spa pedicure': {
    frequency: 'Elke 4–6 weken',
    benefits: ['Zijdezachte voeten', 'Verzorgde nagels', 'Diepe ontspanning'],
    idealFor: ['Vermoeide of ruwe voeten', 'Droge hielen', 'Verwenmoment voor jezelf'],
    pullQuote: 'Jouw voeten dragen je de hele dag — ze verdienen een moment van aandacht en rust.',
    heading: 'Echte Ontspanning, van Top tot Teen',
    body: 'Mijn Spa pedicure combineert voetverzorging met een exfoliërende scrub en een verwennend moment van rust. Zo sta je weer stevig en zacht op je voeten.',
    steps: [
      { title: 'Intake & Voorbereiding', description: 'Kort intakegesprek over jouw wensen en eventuele gevoeligheden.' },
      { title: 'Voetbad & Scrub', description: 'Een zachte scrub verwijdert dode huidcellen en bereidt de voeten voor op verzorging.' },
      { title: 'Verzorging', description: 'Nagels en huid worden zorgvuldig verzorgd met professionele producten.' },
      { title: 'Afsluiting', description: 'Kalmerende hydratatie voor een zijdezacht gevoel dat de hele dag aanhoudt.' },
    ],
    marquee: 'Op maat · Kwalitatieve producten · Privé behandelkamer · Gecertificeerd schoonheidsspecialiste · Op maat · Kwalitatieve producten · Privé behandelkamer · Gecertificeerd schoonheidsspecialiste',
  },
  PMU: {
    frequency: '6–8 weken na touchup',
    benefits: ['Tijdloos resultaat', 'Subtiel & watervast', 'Bespaar tijd dagelijks'],
    idealFor: ['Wenkbrauwen die nagroeien', 'Gespaard opstaan', 'Subtiele, tijdloze look'],
    pullQuote: 'Tijdloze schoonheid begint met de details die je elke dag draagt — subtiel, verfijnd en altijd raak.',
    heading: 'Subtiel Resultaat dat de Tand des Tijds Doorstaat',
    body: 'Permanente make-up door Çigdem, gecertificeerd PMU-specialist met GGD-vergunning: subtiel, tijdloos en perfect afgestemd op jouw gezichtskenmerken en kleurtype. Huidveilige pigmenten voor een natuurlijk resultaat.',
    steps: [
      { title: 'Consultatie & Ontwerp', description: 'Uitgebreid gesprek over jouw wensen, gezichtsanalyse en kleuradvies.' },
      { title: 'Verdoving', description: 'Topicale verdoving zorgt voor een zo comfortabel mogelijke sessie.' },
      { title: 'Pigmentatie', description: 'Nauwkeurige techniek voor subtiele, natuurlijk ogende resultaten.' },
      { title: 'Nazorg & Touchup', description: 'Genezingsinstructies en gratis touchup na 6–8 weken inbegrepen.' },
    ],
  },
  Ontharen: {
    frequency: 'Elke 4–6 weken',
    benefits: ['Gladde huid', 'Snel & effectief resultaat', 'Professioneel & hygiënisch'],
    idealFor: ['Fijn of grof haar', 'Gevoelige huid', 'Alle lichaamszones'],
    pullQuote: 'Professioneel ontharen — snel, effectief en met oog voor elk detail en jouw comfort.',
    heading: 'Snel Klaar, Lang Glad',
    body: 'Professionele ontharing door een ervaren schoonheidsspecialiste, met oog voor detail en comfort. Ik werk snel en hygiënisch voor een optimaal resultaat.',
    steps: [
      { title: 'Intake', description: 'Korte controle op huidgevoeligheid en eventuele contra-indicaties.' },
      { title: 'Reiniging', description: 'De huid wordt voorbereid voor optimaal resultaat en minimale irritatie.' },
      { title: 'Ontharing', description: 'Nauwkeurige behandeling van de gewenste zones, snel en effectief.' },
      { title: 'Aftercare', description: 'Kalmerende verzorging voor een comfortabel gevoel na de behandeling.' },
    ],
  },
}

function getContent(category?: string) {
  return (category && CAT[category]) ? CAT[category] : CAT.Gezicht
}

// ─── Static params ────────────────────────────────────────────────────────────
export function generateStaticParams() {
  return getAllTreatments().map((t) => ({ slug: t.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const t = getTreatmentBySlug(slug)
  if (!t) return {}
  return { title: `${t.name} — Zen Spa`, description: t.description }
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default async function TreatmentDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const t = getTreatmentBySlug(slug)
  if (!t) notFound()

  const content  = getContent(t.category)

  const priceNum = parseFloat(t.price.replace(/[^0-9,]/g, '').replace(',', '.')) || undefined
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: t.name,
    description: t.description,
    provider: {
      '@type': 'BeautySalon',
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

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <SiteNav />
      <main id="main-content" tabIndex={-1}>

        {/* ── 1. Hero ───────────────────────────────────────────────── */}
        <TreatmentHero t={t} />

        {/* ── 2. Trust pillars (same as homepage) ─────────────────── */}
        <TrustPillars />

        {/* ── 3. Pull quote ────────────────────────────────────────── */}
        <section className="bg-background py-10 md:py-14">
          <div className="mx-auto max-w-5xl px-5 md:px-6 text-center">
            <Reveal>
              <p className="font-heading text-[32px] leading-[1.2] tracking-tight text-foreground/80 md:text-[44px] lg:text-[54px]">
                {content.pullQuote}
              </p>
            </Reveal>
          </div>
        </section>

        {/* ── 4. Three-column info ─────────────────────────────────── */}
        <section className="bg-background py-8 md:py-10">
          <div className="mx-auto max-w-[1840px] px-5 md:px-6">
            <Reveal>
              <div className="flex flex-col md:flex-row md:items-center md:justify-between">

                {/* Duur */}
                <div className="flex flex-1 flex-col items-center gap-2 border-b border-foreground/8 px-8 py-6 text-center md:border-b-0">
                  <Clock className="h-6 w-6 text-accent" aria-hidden />
                  <p className="text-[11px] font-semibold tracking-[0.18em] text-foreground/40 uppercase">Duur</p>
                  <p className="font-heading text-[28px] font-semibold leading-tight">
                    {t.duration ?? '—'}
                  </p>
                </div>

                <div className="hidden h-20 w-px shrink-0 bg-foreground/8 md:block" aria-hidden />

                {/* Frequentie */}
                <div className="flex flex-1 flex-col items-center gap-2 border-b border-foreground/8 px-8 py-6 text-center md:border-b-0">
                  <CalendarDays className="h-6 w-6 text-accent" aria-hidden />
                  <p className="text-[11px] font-semibold tracking-[0.18em] text-foreground/40 uppercase">Aanbevolen frequentie</p>
                  <p className="font-heading text-[28px] font-semibold leading-tight">
                    {t.frequency ?? content.frequency}
                  </p>
                </div>

                <div className="hidden h-20 w-px shrink-0 bg-foreground/8 md:block" aria-hidden />

                {/* Voordelen */}
                <div className="flex flex-1 flex-col items-center gap-2 px-8 py-6 text-center">
                  <Sparkles className="h-6 w-6 text-accent" aria-hidden />
                  <p className="text-[11px] font-semibold tracking-[0.18em] text-foreground/40 uppercase">Voordelen</p>
                  <p className="font-heading text-[22px] font-semibold leading-snug">
                    {(t.benefit ? [t.benefit] : content.benefits).join(' · ')}
                  </p>
                </div>

              </div>
            </Reveal>
          </div>
        </section>

        {/* ── 5. Image + text ──────────────────────────────────────── */}
        <section className="bg-background pt-20 pb-16 md:pt-28 md:pb-20 lg:pt-36 lg:pb-24">
          <div className="mx-auto grid max-w-[1840px] items-center gap-14 px-5 md:px-6 lg:grid-cols-2 lg:gap-10 xl:gap-14">

            {/* Image with stamp badge */}
            <Reveal>
              <div className="relative">
                <div className="relative aspect-square overflow-hidden rounded-[48px]">
                  <Image
                    src={t.image ?? '/hero.jpg'}
                    alt={t.name}
                    fill
                    className="object-cover object-center"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  {/* Frosted caption */}
                  <div className="absolute bottom-5 left-5 right-5 flex items-center gap-4 rounded-2xl bg-black/42 px-6 py-5 backdrop-blur-md md:px-8 md:py-6">
                    <Sparkles className="h-6 w-6 shrink-0 text-white/70 md:h-7 md:w-7" aria-hidden />
                    <p className="text-[15px] font-medium leading-snug text-white md:text-[17px]">
                      {content.pullQuote.split('—')[0].trim()}.
                    </p>
                  </div>
                </div>

                {/* Spinning stamp badge — right side */}
                <div className="absolute right-3 top-4 lg:-right-14 lg:top-8">
                  <div className="relative flex h-[120px] w-[120px] items-center justify-center rounded-full border border-foreground/12 bg-background shadow-xl md:h-[152px] md:w-[152px]">
                    <svg className="absolute inset-0 h-full w-full stamp-rotate" viewBox="0 0 128 128" aria-hidden>
                      <defs>
                        <path id="badge-arc" d="M 64,64 m -46,0 a 46,46 0 1,1 92,0 a 46,46 0 1,1 -92,0" />
                      </defs>
                      <text fill="currentColor" className="text-foreground/40"
                        style={{ fontSize: '8px', fontWeight: 600, letterSpacing: '0.32em' }}>
                        <textPath href="#badge-arc" startOffset="0%">ZEN SPA · RITUEEL ·</textPath>
                        <textPath href="#badge-arc" startOffset="50%">ZEN SPA · RITUEEL ·</textPath>
                      </text>
                    </svg>
                    <div className="flex flex-col items-center leading-none">
                      <span className="font-heading text-[13px] font-semibold tracking-wider text-accent uppercase">Beste</span>
                      <span className="font-heading text-[13px] font-semibold tracking-wider text-accent uppercase">keuze</span>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Text */}
            <div className="flex flex-col gap-8">
              <Reveal delay={60}>
                <h2 className="font-heading text-[40px] leading-[1.05] tracking-tight md:text-[54px] lg:text-[68px] xl:text-[80px]">
                  {content.heading}
                </h2>
              </Reveal>
              <Reveal delay={100}>
                <p className="text-[17px] leading-[1.85] text-muted-foreground md:text-[18px]">
                  {content.body}
                </p>
              </Reveal>
              <Reveal delay={140}>
                <ul className="flex flex-col gap-4">
                  {content.benefits.map((b, i) => (
                    <li key={i} className="flex items-center gap-4 text-[17px]">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent/12 text-accent">
                        <Check className="h-3.5 w-3.5" aria-hidden />
                      </span>
                      {b}
                    </li>
                  ))}
                </ul>
              </Reveal>
              <Reveal delay={190}>
                <div className="border-t border-foreground/10 pt-6">
                  <p className="mb-3 text-[14px] font-semibold tracking-[0.18em] text-accent uppercase">Ideaal voor</p>
                  <p className="text-[17px] leading-[1.85] text-muted-foreground">
                    {content.idealFor.join(' · ')}
                  </p>
                </div>
              </Reveal>
            </div>

          </div>
        </section>

        {/* ── 6. Stats ─────────────────────────────────────────────── */}
        <section className="bg-background pt-10 pb-20 md:pt-12 md:pb-28">
          <div className="mx-auto max-w-[1840px] px-5 md:px-6">
            <div className="grid grid-cols-2 gap-10 md:flex md:items-start md:justify-between">
              {([
                { target: 2400, suffix: '+', label: 'Tevreden klanten' },
                { target: 98,   suffix: '%', label: 'Klanttevredenheid' },
                { target: 24,   suffix: '+', label: 'Gecertificeerde specialisten' },
                { target: 14,   suffix: '+', label: 'Jaar ervaring' },
              ] as const).map(({ target, suffix, label }, i) => (
                <Reveal key={label} delay={i * 90}>
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center gap-3">
                      <span className="font-heading text-[52px] leading-none tracking-tight md:text-[64px] lg:text-[76px]">
                        <CountUp target={target} suffix={suffix} />
                      </span>
                      <span className="text-[28px] text-accent md:text-[34px]" aria-hidden>↑</span>
                    </div>
                    <p className="text-[16px] text-muted-foreground md:text-[18px]">{label}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ── 7. Process steps ─────────────────────────────────────── */}
        <section className="section-fade bg-secondary/25 py-24 md:py-36">
          <div className="mx-auto grid max-w-[1840px] items-center gap-14 px-5 md:px-6 lg:grid-cols-2 lg:gap-10 xl:gap-14">

            {/* Steps */}
            <div>
              <Reveal>
                <p className="mb-3 text-[11px] font-semibold tracking-[0.22em] text-accent uppercase">Mijn werkwijze</p>
                <h2 className="font-heading text-[36px] leading-[1.1] tracking-tight md:text-[48px]">
                  Hoe Het Ritueel Werkt
                </h2>
              </Reveal>
              <div className="mt-10 flex flex-col">
                {content.steps.map((step, i) => (
                  <Reveal key={i} delay={i * 60}>
                    <div className={`flex gap-6 py-6 ${i < content.steps.length - 1 ? 'border-b border-foreground/10' : ''}`}>
                      <span className="shrink-0 pt-1 font-heading text-[17px] font-semibold text-foreground/30 md:text-[19px]">
                        0{i + 1}
                      </span>
                      <div>
                        <p className="font-heading text-[24px] font-semibold leading-snug md:text-[28px]">{step.title}</p>
                        <p className="mt-2 text-[17px] leading-[1.75] text-muted-foreground md:text-[18px]">{step.description}</p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            {/* Image — hidden on mobile, only visible on tablet+ */}
            <Reveal delay={80} className="hidden sm:block">
              <div className="relative aspect-square overflow-hidden rounded-[48px]">
                <Image
                  src={t.image === '/hero.jpg' ? '/bg-leaves.jpg' : '/hero.jpg'}
                  alt=""
                  fill
                  aria-hidden
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </Reveal>

          </div>
        </section>

        {/* ── 8. Reviews ───────────────────────────────────────────── */}
        <ReviewsCarousel />

        {/* ── 9. Booking CTA ───────────────────────────────────────── */}
        <BookingCTA />


        {/* ── 11. FAQ ──────────────────────────────────────────────── */}
        <FaqSection />

        {/* ── 12. Contact form ─────────────────────────────────────── */}
        <ContactSection />


      </main>
      <SiteFooter bg="bg-background" />
    </>
  )
}
