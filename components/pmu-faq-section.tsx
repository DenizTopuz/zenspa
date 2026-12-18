'use client'

import { useState } from 'react'
import { Plus, Minus } from 'lucide-react'
import { pmuFaqs } from '@/lib/faq-data'

const skinTypes = [
  { type: 'Vettere huid', result: 'Opfrisbeurt nodig', text: 'Pigment hecht minder snel. Een bijwerksessie na 6 tot 8 weken is bijna altijd nodig.' },
  { type: 'Drogere huid', result: 'Resultaat na 1 sessie', text: 'Huid absorbeert kleur beter. Het resultaat is na één behandeling vaak al prachtig.' },
]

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
      {/* Sessie-uitleg: zelfde twee kolommen en lijnen als de FAQ eronder */}
      <div className="mb-16 md:mb-24 lg:grid lg:grid-cols-2 lg:gap-x-14">
        <div className="max-w-[56ch] text-[16px] leading-[1.85] text-muted-foreground md:text-[17px]">
          <h3 className="font-heading text-[30px] leading-tight tracking-tight text-foreground md:text-[38px]">
            Hoe werkt PMU in de praktijk?
          </h3>
          <p className="mt-4">
            PMU bouwt kleur stap voor stap op. Hoeveel sessies je nodig hebt, hangt volledig af van jouw huidtype.
          </p>
          <p className="mt-4">
            Çigdem beoordeelt dit eerlijk na de eerste sessie. In de meeste gevallen zijn maximaal 2 tot 3 sessies voldoende, nooit meer.
          </p>
        </div>

        <dl className="mt-10 border-b border-foreground/10 lg:mt-2 lg:border-b-0">
          {skinTypes.map(({ type, result, text }) => (
            <div key={type} className="border-t border-foreground/10 py-6 md:grid md:grid-cols-[11rem_1fr] md:gap-8 md:py-8">
              <dt className="font-heading text-[22px] leading-snug tracking-tight md:text-[26px]">{type}</dt>
              <dd className="mt-2 max-w-[52ch] text-[16px] leading-[1.85] text-muted-foreground md:mt-0 md:text-[17px]">
                <strong className="block font-semibold text-foreground">{result}</strong>
                {text}
              </dd>
            </div>
          ))}
        </dl>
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
