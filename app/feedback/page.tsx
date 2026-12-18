import Image from 'next/image'
import { SiteNav } from '@/components/site-nav'
import { SiteFooter } from '@/components/site-footer'
import { FeedbackForm } from '@/components/feedback-form'

export const metadata = {
  title: 'Tip of foutje melden — Zen Spa',
  description: 'Mis je iets, zag je een foutje of heb je een tip? Laat het weten.',
}

export default function FeedbackPage() {
  return (
    <>
      <SiteNav />
      <main id="main-content" tabIndex={-1}>

        <section className="relative flex min-h-[64vh] items-center overflow-hidden" aria-label="Tip of foutje melden">
          <Image src="/hero.jpg" alt="" fill aria-hidden priority className="object-cover object-center" sizes="100vw" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/52 to-black/80" />
          <div className="relative z-10 w-full px-6 pt-20 pb-24 text-center text-white md:px-8 md:pt-28">
            <h1 className="font-heading text-[48px] leading-[1.04] tracking-tight md:text-[72px]">
              Help me verbeteren
            </h1>
            <p className="mx-auto mt-5 max-w-[480px] text-[17px] leading-[1.85] text-white/75">
              Mis je iets, zag je een foutje of heb je een tip? Ik hoor het graag.
            </p>
          </div>
        </section>

        <section className="relative z-10 -mt-12 rounded-t-[40px] bg-background md:-mt-20 md:rounded-t-[80px]">
          <div className="mx-auto max-w-[560px] px-5 py-16 md:py-24">
            <FeedbackForm />
          </div>
        </section>

      </main>
      <SiteFooter />
    </>
  )
}
