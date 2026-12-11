'use client'

import { useState, useRef } from 'react'
import Image from 'next/image'
import { ArrowLeft, ArrowRight } from 'lucide-react'

type Testimonial = {
  name: string
  location: string
  quote: string
  stars: number
  image: string
  objectPosition?: string
}

const testimonials: Testimonial[] = [
  {
    name: 'Fadoua Ben',
    location: 'Almere',
    quote: 'Ik ben vandaag voor het eerst bij ZenSpa geweest en de naam zegt het al: Zen! Ik heb een heerlijke massage en gezichtsbehandeling gehad. Çigdem is niet alleen een vakvrouw maar ook ontzettend lief. Ik ben helemaal om!',
    stars: 5,
    image: '/svc-gezicht.jpg',
    objectPosition: '40% 35%',
  },
  {
    name: 'Noor Holtgreve',
    location: 'Almere',
    quote: 'Heerlijke gezichtsbehandeling en massage gehad, helemaal happy naar huis. Eerder had ik de mani-pedi gehad, ook helemaal tevreden. Lieve Çigdem, bedankt voor de goede zorg en gezelligheid. Prijs kwaliteit is top. Het is een aanrader — gewoon doen!',
    stars: 5,
    image: '/svc-aroma.jpg',
    objectPosition: '40% 35%',
  },
  {
    name: 'Hulya Varol',
    location: 'Almere',
    quote: 'Helemaal top! Heerlijke gezichtsbehandeling en een ontspannende massage gehad. Deze lieve dame weet wat ze doet. Een topper in haar vak. Bedankt lieverd.',
    stars: 5,
    image: '/svc-massage.jpg',
    objectPosition: '28% 50%',
  },
  {
    name: 'Carla Philippe',
    location: 'Almere',
    quote: 'Kom er net vandaan, voor de eerste keer! Super heerlijk en wat een lief meiske!! Dank je wel Çigdem!!',
    stars: 5,
    image: '/gz-classic.jpg',
    objectPosition: '50% 35%',
  },
  {
    name: 'Zeliha Ertugrul-Argun',
    location: 'Almere',
    quote: 'Bedankt Çigdem, het was geweldig.',
    stars: 5,
    image: '/svc-lichaam.jpg',
    objectPosition: '30% 40%',
  },
]

function Stars({ count }: { count: number }) {
  return (
    <div role="img" className="flex gap-1" aria-label={`${count} van 5 sterren`}>
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} className="text-[22px] leading-none text-foreground" aria-hidden>★</span>
      ))}
    </div>
  )
}

export function ReviewsCarousel() {
  const [idx, setIdx] = useState(0)
  const t = testimonials[idx]
  const touchStartX = useRef<number | null>(null)

  const prev = () => setIdx((i) => (i - 1 + testimonials.length) % testimonials.length)
  const next = () => setIdx((i) => (i + 1) % testimonials.length)

  const onTouchStart = (e: React.TouchEvent) => { touchStartX.current = e.touches[0].clientX }
  const onTouchEnd   = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return
    const delta = e.changedTouches[0].clientX - touchStartX.current
    touchStartX.current = null
    if (delta < -40) next()
    else if (delta > 40) prev()
  }

  return (
    <section id="stories" className="section-fade pt-10 pb-24 md:py-36 lg:py-48" aria-labelledby="reviews-heading">
      <div className="mx-auto max-w-[1840px] px-5 md:px-6">

        {/* Header */}
        <div className="mb-14 flex flex-col items-center gap-5 text-center">
          <span className="text-[14px] font-semibold tracking-[0.18em] text-accent uppercase">
            Gastervaringen
          </span>
          <h2
            id="reviews-heading"
            className="font-heading text-[40px] leading-[1.05] tracking-tight md:text-[54px] lg:text-[68px] xl:text-[80px]"
          >
            Wat klanten zeggen
          </h2>
          <p className="max-w-[560px] text-[17px] leading-[1.85] text-muted-foreground">
            Echte ervaringen van mensen die kwamen ontspannen — en vertrokken als herboren.
          </p>
        </div>

        {/* Card — full section width, fixed height so slides never jump */}
        <div
          className="overflow-hidden rounded-3xl"
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <div className="grid lg:h-[680px] lg:grid-cols-[2fr_3fr]">

            {/* Left — image, fills fixed height */}
            <div className="relative min-h-[200px] md:min-h-[320px] lg:min-h-0">
              <Image
                key={idx}
                src={t.image}
                alt=""
                fill
                aria-hidden
                className="object-cover"
                style={{ objectPosition: t.objectPosition ?? 'center' }}
                sizes="(max-width: 1024px) 100vw, 700px"
              />
            </div>

            {/* Right — quote panel */}
            <div className="flex flex-col justify-between bg-foreground/[0.04] p-6 md:p-10 lg:p-20">

              <div className="flex flex-col gap-2 md:gap-3 lg:gap-8">
                {/* Opening quote mark */}
                <span
                  className="font-heading text-[44px] leading-[0.75] text-foreground/18 md:text-[80px] lg:text-[120px]"
                  aria-hidden
                >
                  &ldquo;
                </span>

                {/* Quote — fixed min-height keeps card stable across slides */}
                <p className="min-h-[40px] font-heading text-[20px] leading-[1.4] tracking-tight md:text-[26px] lg:min-h-[160px] lg:text-[36px]">
                  {t.quote}
                </p>

                {/* Stars */}
                <Stars count={t.stars} />

                {/* Attribution */}
                <p className="text-[17px] text-foreground/68">
                  — {t.name}, {t.location}
                </p>
              </div>

              {/* Navigation row */}
              <div className="mt-6 flex items-center justify-between md:mt-10 lg:mt-0">
                <div className="flex gap-3">
                  <button
                    onClick={prev}
                    aria-label="Vorige review"
                    className="flex h-14 w-14 cursor-pointer items-center justify-center rounded-full border border-foreground/20 text-foreground transition-all duration-300 hover:border-foreground hover:bg-foreground hover:text-background"
                  >
                    <ArrowLeft className="h-6 w-6" />
                  </button>
                  <button
                    onClick={next}
                    aria-label="Volgende review"
                    className="flex h-14 w-14 cursor-pointer items-center justify-center rounded-full border border-foreground/20 text-foreground transition-all duration-300 hover:border-foreground hover:bg-foreground hover:text-background"
                  >
                    <ArrowRight className="h-6 w-6" />
                  </button>
                </div>

                {/* Dot indicator */}
                <div className="flex items-center gap-2" aria-hidden="true">
                  {testimonials.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setIdx(i)}
                      tabIndex={-1}
                      className={`h-[5px] rounded-full transition-all duration-400 ${
                        i === idx
                          ? 'w-6 bg-foreground'
                          : 'w-[5px] bg-foreground/25 hover:bg-foreground/40'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
