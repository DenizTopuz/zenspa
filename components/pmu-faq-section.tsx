'use client'

import { useState } from 'react'
import { Plus, Minus, Droplets, Sparkles } from 'lucide-react'
import { pmuFaqs } from '@/lib/faq-data'

function AccordionItem({
  q, a, open, onToggle,
}: { q: string; a: string; open: boolean; onToggle: () => void }) {
  return (
    <div className="border-b border-foreground/10">
      <button
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full cursor-pointer items-center justify-between gap-6 py-6 text-left transition-colors duration-200 hover:text-accent"
      >
        <span className="font-heading text-[20px] font-semibold leading-snug tracking-tight md:text-[24px]">
          {q}
        </span>
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-foreground/18 text-foreground/60 transition-all duration-300">
          {open
            ? <Minus className="h-4 w-4" aria-hidden />
            : <Plus  className="h-4 w-4" aria-hidden />
          }
        </span>
      </button>

      <div
        className="grid transition-[grid-template-rows] duration-300 ease-in-out"
        style={{ gridTemplateRows: open ? '1fr' : '0fr' }}
      >
        <div className="overflow-hidden">
          <p className="pb-6 text-[16px] leading-[1.85] text-muted-foreground md:text-[17px]">
            {a}
          </p>
        </div>
      </div>
    </div>
  )
}

export function PmuFaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(null)

  return (
    <div className="mt-16 md:mt-24 lg:mt-32">
      {/* Sessie-uitleg */}
      <div className="mb-10 overflow-hidden rounded-3xl border border-foreground/10 bg-secondary/40">
        {/* Desktop: tekst links — kaarten rechts */}
        <div className="flex flex-col lg:flex-row lg:items-stretch">
          <div className="px-7 pb-6 pt-8 lg:flex lg:w-2/5 lg:flex-col lg:justify-center lg:px-10 lg:py-10">
            <h3 className="font-heading text-[26px] leading-tight tracking-tight md:text-[32px]">
              Hoe werkt PMU in de praktijk?
            </h3>
            <p className="mt-3 max-w-[480px] text-[15px] leading-[1.8] text-foreground/65 md:text-[16px]">
              PMU bouwt kleur stap voor stap op. Hoeveel sessies je nodig hebt, hangt volledig af van jouw huidtype.
            </p>
          </div>

          {/* Huidtype kaarten */}
          <div className="mx-7 mb-7 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:mx-0 lg:mb-0 lg:w-3/5 lg:gap-4 lg:p-6">
            <div className="rounded-2xl border border-foreground/8 bg-background px-6 py-6 md:px-7 md:py-7">
              <div className="mb-3 flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent/20 text-accent">
                  <Droplets className="h-3.5 w-3.5" aria-hidden />
                </span>
                <p className="text-[11px] font-semibold tracking-[0.18em] text-accent uppercase">Vettere huid</p>
              </div>
              <p className="font-heading text-[19px] font-semibold leading-snug tracking-tight">
                Opfrisbeurt nodig
              </p>
              <p className="mt-2 text-[14px] leading-[1.75] text-foreground/60">
                Pigment hecht minder snel. Een bijwerksessie na 6 tot 8 weken is bijna altijd nodig.
              </p>
            </div>
            <div className="rounded-2xl border border-foreground/8 bg-background px-6 py-6 md:px-7 md:py-7">
              <div className="mb-3 flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent/20 text-accent">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden />
                </span>
                <p className="text-[11px] font-semibold tracking-[0.18em] text-accent uppercase">Drogere huid</p>
              </div>
              <p className="font-heading text-[19px] font-semibold leading-snug tracking-tight">
                Resultaat na 1 sessie
              </p>
              <p className="mt-2 text-[14px] leading-[1.75] text-foreground/60">
                Huid absorbeert kleur beter. Het resultaat is na één behandeling vaak al prachtig.
              </p>
            </div>
          </div>
        </div>

        <p className="border-t border-foreground/10 px-7 py-4 text-[13px] leading-[1.7] text-foreground/50 md:px-10">
          Çigdem beoordeelt dit eerlijk na de eerste sessie. In de meeste gevallen zijn maximaal 2 tot 3 sessies voldoende — nooit meer.
        </p>
      </div>

      {/* FAQ accordion */}
      <h3 className="mb-2 font-heading text-[30px] leading-tight tracking-tight md:text-[38px]">
        Veelgestelde vragen over PMU
      </h3>
      <div className="mt-4 lg:grid lg:grid-cols-2 lg:gap-x-14">
        {pmuFaqs.map((item, i) => (
          <AccordionItem
            key={i}
            q={item.q}
            a={item.a}
            open={openIdx === i}
            onToggle={() => setOpenIdx(openIdx === i ? null : i)}
          />
        ))}
      </div>
    </div>
  )
}
