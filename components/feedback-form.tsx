'use client'

import { useState } from 'react'
import { Star } from 'lucide-react'
import { cn } from '@/lib/utils'

const inputCls = 'w-full rounded-xl border border-foreground/12 bg-secondary/20 px-4 py-3 text-[16px] text-foreground placeholder:text-foreground/35 focus:border-accent/60 focus:bg-background focus:outline-none transition-colors'
const labelCls = 'mb-1.5 block text-[14px] font-medium text-foreground/75'

export function FeedbackForm() {
  const [rating, setRating] = useState(0)
  const [state, setState] = useState<'idle' | 'sending' | 'sent'>('idle')
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget))
    setState('sending')
    setError(null)
    try {
      const res = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, rating }),
      })
      if (res.ok) return setState('sent')
      const json = await res.json()
      setError(json.error ?? 'Er is iets misgegaan. Probeer het opnieuw.')
    } catch {
      setError('Geen verbinding. Controleer je internet en probeer opnieuw.')
    }
    setState('idle')
  }

  if (state === 'sent') {
    return (
      <div role="status" className="text-center">
        <h2 className="font-heading text-[32px] tracking-tight md:text-[40px]">Dankjewel!</h2>
        <p className="mt-3 text-[17px] text-foreground/65">Je reactie is verstuurd. Ik lees alles persoonlijk.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <fieldset>
        <legend className={labelCls}>Hoe was je ervaring? <span className="font-normal text-foreground/55">(optioneel)</span></legend>
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setRating(n === rating ? 0 : n)}
              aria-label={`${n} van 5 sterren`}
              aria-pressed={n === rating}
              className="flex h-11 w-11 items-center justify-center rounded-full transition-colors hover:bg-accent/8"
            >
              <Star className={cn('h-7 w-7', n <= rating ? 'fill-accent text-accent' : 'text-foreground/25')} aria-hidden />
            </button>
          ))}
        </div>
      </fieldset>
      <div>
        <label htmlFor="message" className={labelCls}>Je reactie <span className="text-accent">*</span></label>
        <textarea id="message" name="message" required rows={5} maxLength={1500} placeholder="Wat vond je fijn, en wat kan beter?" className={`${inputCls} resize-none`} />
      </div>
      <div>
        <label htmlFor="name" className={labelCls}>Naam <span className="font-normal text-foreground/55">(optioneel)</span></label>
        <input id="name" name="name" maxLength={100} autoComplete="name" className={inputCls} />
      </div>
      <div>
        <label htmlFor="email" className={labelCls}>E-mailadres <span className="font-normal text-foreground/55">(optioneel, als je een reactie wilt)</span></label>
        <input id="email" name="email" type="email" autoComplete="email" className={inputCls} />
      </div>
      {/* Valkuil voor spambots: mensen zien dit veld niet */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      {error && <p role="alert" className="text-[14px] font-medium text-red-600">{error}</p>}
      <p className="text-[13px] text-foreground/55">
        Je reactie komt alleen bij mij binnen en wordt niet op de website geplaatst. Lees de{' '}
        <a href="/privacybeleid" className="text-accent underline underline-offset-2">privacyverklaring</a>.
      </p>
      <button
        type="submit"
        disabled={state === 'sending'}
        className="w-full rounded-full bg-accent px-10 py-4 text-[16px] font-semibold text-white transition-colors hover:bg-accent/88 disabled:opacity-50 sm:w-auto"
      >
        {state === 'sending' ? 'Versturen…' : 'Verstuur feedback'}
      </button>
    </form>
  )
}
