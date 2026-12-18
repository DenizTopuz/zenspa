import Image from 'next/image'
import { Phone, MapPin, Clock, Mail } from 'lucide-react'
import { SiteNav } from '@/components/site-nav'
import { SiteFooter } from '@/components/site-footer'
import { ContactSection } from '@/components/contact-section'
import { FaqSection } from '@/components/faq-section'
import { InstagramFeed } from '@/components/instagram-feed'

// Zet op true om het Instagram-blok weer te tonen
const TOON_INSTAGRAM: boolean = false

export const metadata = {
  title: 'Contact en openingstijden — Zen Spa Almere Buiten',
  description: 'Zen Spa, Kretastraat 77 in Almere Buiten. Bel of app 06 53 20 77 29, bekijk de openingstijden of stuur een bericht via het contactformulier.',
}

const infoItems = [
  {
    icon: <Phone className="h-6 w-6 text-foreground/60" aria-hidden />,
    label: 'Telefoon',
    value: '06 53 20 77 29',
    href: 'tel:0653207729',
  },
  {
    icon: <Mail className="h-6 w-6 text-foreground/60" aria-hidden />,
    label: 'E-mail',
    value: 'info@zenspa.nl',
    href: 'mailto:info@zenspa.nl',
  },
  {
    icon: <MapPin className="h-6 w-6 text-foreground/60" aria-hidden />,
    label: 'Adres',
    value: 'Kretastraat 77\n1339 VT Almere\nIngang tuinzijde,\nvia de steeg',
    href: 'https://maps.google.com/?q=Kretastraat+77+Almere',
  },
  {
    icon: <Clock className="h-6 w-6 text-foreground/60" aria-hidden />,
    label: 'Openingstijden',
    value: 'Ma · 09:30–21:00\nDi, Vr · 09:00–14:30',
    href: null,
  },
]

export default function ContactPage() {
  return (
    <>
      <SiteNav />
      <main>

        {/* ── Hero ──────────────────────────────────────────────────── */}
        <section className="relative flex min-h-[82vh] items-center overflow-hidden md:min-h-[90vh]" aria-label="Contact">
          <div className="absolute inset-x-0 -bottom-[15%] -top-[15%]">
            <Image
              src="/hero.jpg"
              alt=""
              fill
              aria-hidden
              priority
              className="object-cover object-center"
              sizes="100vw"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/52 to-black/80" />
          <div className="relative z-10 w-full px-5 pt-36 pb-48 text-center text-white md:px-6 md:pt-52 md:pb-64">
            <p className="mb-3 text-[16px] font-semibold tracking-[0.22em] text-white/60 uppercase">
              Zen Spa · Almere
            </p>
            <h1 className="font-heading text-[52px] leading-[1.04] tracking-tight md:text-[64px] lg:text-[76px]">
              Contact
            </h1>
            <p className="mx-auto mt-5 max-w-[480px] text-[17px] leading-[1.85] text-white/68">
              Maak een afspraak of stel een vraag — ik reageer binnen één werkdag.
            </p>
          </div>
        </section>

        {/* ── Info bar ──────────────────────────────────────────────── */}
        <section className="relative z-10 -mt-32 overflow-hidden rounded-t-[40px] bg-background md:-mt-48 md:rounded-t-[112px]">
          <div className="mx-auto max-w-[1840px] px-5 md:px-6">
            <div className="grid grid-cols-2 gap-3 py-12 md:gap-10 md:grid-cols-4 md:py-16">
              {infoItems.map((item) => {
                const inner = (
                  <div className="group flex flex-col items-center gap-3 rounded-2xl p-4 text-center transition-colors duration-200 hover:bg-secondary/60 md:gap-4 md:p-6">
                    <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-foreground/12 bg-foreground/5 transition-colors duration-200 group-hover:bg-foreground/10 md:h-16 md:w-16">
                      {item.icon}
                    </span>
                    <div>
                      <p className="font-heading text-[18px] text-foreground/70 md:text-[22px]">{item.label}</p>
                      <p className="mt-1 whitespace-pre-line text-[13px] font-medium leading-snug text-foreground/85 md:mt-1.5 md:text-[17px]">{item.value}</p>
                    </div>
                  </div>
                )
                return item.href ? (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  >
                    {inner}
                  </a>
                ) : (
                  <div key={item.label}>{inner}</div>
                )
              })}
            </div>
          </div>
        </section>

        {/* ── Contact form ──────────────────────────────────────────── */}
        <ContactSection className="!pt-0" />

        {/* ── FAQ ───────────────────────────────────────────────────── */}
        <FaqSection />

        {/* ── Map ───────────────────────────────────────────────────── */}
        <section className="bg-background" style={{ height: '520px' }}>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2441.7!2d5.2!3d52.37!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47c609b1d1b4a6c9%3A0x0!2sKretastraat+77%2C+1339+VT+Almere!5e0!3m2!1snl!2snl!4v1!5m2!1snl!2snl&q=Kretastraat+77,+1339+VT+Almere,+Netherlands"
            width="100%"
            height="100%"
            style={{ border: 0, display: 'block' }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Locatie Zen Spa Almere"
          />
        </section>

        {/* ── Instagram feed ────────────────────────────────────────── */}
        {TOON_INSTAGRAM && (
          <section className="section-fade bg-background py-24 md:py-36">
            <div className="mx-auto max-w-[1840px] px-5 md:px-6">
              <div className="mb-10 flex items-end justify-between gap-6">
                <div>
                  <h2 className="font-heading text-[40px] leading-[1.05] tracking-tight md:text-[54px]">
                    Volg mij op Instagram
                  </h2>
                  <p className="mt-2 text-[17px] text-muted-foreground">@cigdemzenspa</p>
                </div>
                <a
                  href="https://instagram.com/cigdemzenspa"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden shrink-0 items-center gap-2 text-[16px] font-semibold text-foreground underline-offset-4 hover:underline sm:flex"
                >
                  Volgen op Instagram ›
                </a>
              </div>
  
              <InstagramFeed />
  
              <a
                href="https://instagram.com/cigdemzenspa"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 flex items-center gap-2 text-[16px] font-semibold text-foreground underline-offset-4 hover:underline sm:hidden"
              >
                Volgen op Instagram ›
              </a>
            </div>
          </section>
        )}

      </main>
      <SiteFooter bg="bg-background" />
    </>
  )
}
