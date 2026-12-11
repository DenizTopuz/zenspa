'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'

interface HeroProps {
  eyebrow?: string
  title?: string
  subtitle?: string
  label?: string
}

export function BehandelingenHero({
  eyebrow = 'Mijn aanbod',
  title = 'Behandelingen',
  subtitle = 'Elk ritueel zorgvuldig samengesteld voor jou.',
  label = 'Behandelingen overzicht',
}: HeroProps = {}) {
  const imgRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = imgRef.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const handle = () => {
      const progress = window.scrollY / window.innerHeight
      el.style.transform = `translateY(${progress * 120}px)`
    }

    handle()
    window.addEventListener('scroll', handle, { passive: true })
    return () => window.removeEventListener('scroll', handle)
  }, [])

  return (
    <section
      className="relative flex min-h-[72vh] items-center overflow-hidden md:min-h-[82vh]"
      aria-label={label}
    >
      {/* Parallax image */}
      <div
        ref={imgRef}
        className="absolute inset-x-0 -bottom-[15%] -top-[15%]"
        style={{ willChange: 'transform' }}
      >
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

      <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-black/38 to-black/78" />

      <div className="relative z-10 w-full px-5 pb-24 pt-36 text-center text-white md:px-6 md:pb-32 md:pt-48">
        <span className="mb-3 block text-[13px] font-semibold tracking-[0.20em] text-white/55 uppercase">
          {eyebrow}
        </span>
        <h1 className="font-heading text-[44px] leading-[1.04] tracking-tight sm:text-[52px] md:text-[76px] lg:text-[92px]">
          {title}
        </h1>
        <p className="mx-auto mt-4 mb-14 max-w-[460px] text-[17px] leading-[1.85] text-white/62 md:mt-5 md:mb-0">
          {subtitle}
        </p>
      </div>
    </section>
  )
}
