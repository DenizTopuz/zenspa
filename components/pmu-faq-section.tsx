'use client'

import { useState } from 'react'
import { Plus, Minus } from 'lucide-react'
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
      {/* Sessie-uitleg banner */}
      <div className="mb-10 rounded-3xl bg-accent/8 px-7 py-8 md:px-10 md:py-10">
        <h3 className="font-heading text-[26px] leading-tight tracking-tight md:text-[32px]">
          Hoe werkt PMU in de praktijk?
        </h3>
        <p className="mt-4 max-w-[680px] text-[16px] leading-[1.85] text-muted-foreground md:text-[17px]">
          PMU is een precisiebehandeling waarbij kleur stap voor stap wordt opgebouwd. Of je na één sessie klaar bent, hangt volledig af van jouw huidtype. Bij een <strong className="font-semibold text-foreground">vettere huid</strong> hecht de pigment minder snel — dan is een opfrisbeurt na 6 tot 8 weken bijna altijd nodig. Bij een <strong className="font-semibold text-foreground">drogere huid</strong> absorbeert de huid de kleur beter, en is het resultaat na één behandeling vaak al prachtig. Çigdem beoordeelt dit altijd eerlijk met je na de eerste sessie. In de meeste gevallen zijn maximaal 2 tot 3 sessies voldoende — nooit meer.
        </p>
      </div>

      {/* FAQ accordion */}
      <h3 className="mb-2 font-heading text-[30px] leading-tight tracking-tight md:text-[38px]">
        Veelgestelde vragen over PMU
      </h3>
      <div className="mt-4">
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
