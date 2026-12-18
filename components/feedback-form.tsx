'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'

const inputCls = 'w-full rounded-xl border border-foreground/12 bg-secondary/20 px-4 py-3 text-[16px] text-foreground placeholder:text-foreground/35 focus:border-accent/60 focus:bg-background focus:outline-none transition-colors'
const labelCls = 'mb-1.5 block text-[14px] font-medium text-foreground/75'

const TYPES = ['Ik mis iets', 'Ik zag een foutje', 'Ik heb een tip', 'Iets anders']

export function FeedbackForm() {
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
        body: JSON.stringify(data),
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
        <p className="mt-3 text-[17px] text-foreground/65">Je bericht is verstuurd. Hier help je me echt mee.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <fieldset>
        <legend className={labelCls}>Waar gaat het over? <span className="text-accent">*</span></legend>
        <div className="grid grid-cols-2 gap-2">
          {TYPES.map((t) => (
            <label key={t} className="flex min-h-12 cursor-pointer items-center justify-center rounded-xl border border-foreground/12 bg-secondary/20 px-3 py-3 text-center text-[15px] font-medium text-foreground/70 transition-colors has-[:checked]:border-accent has-[:checked]:bg-accent has-[:checked]:text-white has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-accent">
              <input type="radio" name="type" value={t} required className="sr-only" />
              {t}
            </label>
          ))}
        </div>
      </fieldset>
      <div>
        <label htmlFor="message" className={labelCls}>Je bericht <span className="text-accent">*</span></label>
        <textarea id="message" name="message" required rows={5} maxLength={1500} placeholder="Vertel wat je mist, wat er niet klopt of wat beter kan" className={`${inputCls} resize-none`} />
      </div>
      <div>
        <label htmlFor="where" className={labelCls}>Op welke pagina? <span className="font-normal text-foreground/55">(optioneel)</span></label>
        <input id="where" name="where" maxLength={200} placeholder="Bijv. bij de prijzen of de wimpers" className={inputCls} />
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
        Je bericht komt alleen bij mij binnen en wordt niet op de website geplaatst. Lees de{' '}
        <a href="/privacybeleid" className="text-accent underline underline-offset-2">privacyverklaring</a>.
      </p>
      <button
        type="submit"
        disabled={state === 'sending'}
        className="w-full rounded-full bg-accent px-10 py-4 text-[16px] font-semibold text-white transition-colors hover:bg-accent/88 disabled:opacity-50 sm:w-auto"
      >
        {state === 'sending' ? 'Versturen…' : 'Verstuur bericht'}
      </button>
    </form>
  )
}
