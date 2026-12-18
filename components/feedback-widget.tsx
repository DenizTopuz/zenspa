'use client'

import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import { X } from 'lucide-react'
import { useElapsed } from '@/lib/use-elapsed'

const TYPES = ['Ik mis iets', 'Ik zag een foutje', 'Ik heb een tip', 'Iets anders']
const inputCls = 'w-full rounded-xl border border-foreground/12 bg-secondary/20 px-4 py-3 text-[16px] text-foreground placeholder:text-foreground/35 focus:border-accent/60 focus:bg-background focus:outline-none transition-colors'
const labelCls = 'mb-1.5 block text-[14px] font-medium text-foreground/75'

export function FeedbackWidget() {
  const pathname = usePathname()
  const dialogRef = useRef<HTMLDialogElement>(null)
  // null = venster dicht, anders de pagina waarop de melding is geopend
  const [page, setPage] = useState<{ name: string; path: string } | null>(null)

  useEffect(() => {
    if (!page) return
    dialogRef.current?.showModal()
    document.documentElement.style.overflow = 'hidden'
    return () => { document.documentElement.style.overflow = '' }
  }, [page])

  if (pathname.startsWith('/admin')) return null

  function open() {
    // Zonder query: daarin kan bijv. een boekingsnummer staan
    const name = pathname === '/' ? 'Home' : document.title.split(' — ')[0]
    setPage({ name, path: pathname + window.location.hash })
  }

  return (
    <>
      <button
        type="button"
        onClick={open}
        aria-haspopup="dialog"
        aria-label="Feedback geven"
        className="fixed bottom-24 right-0 z-50 flex flex-col items-center rounded-l-2xl border border-r-0 border-white/40 bg-accent px-2.5 py-5 text-white shadow-[0_4px_20px_rgba(0,0,0,0.28)] transition-[padding] hover:pr-4"
      >
        <span className="rotate-180 text-[14px] font-semibold tracking-[0.08em] [writing-mode:vertical-rl]">Feedback</span>
      </button>

      {page && (
        <dialog
          ref={dialogRef}
          onClose={() => setPage(null)}
          onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close() }}
          aria-labelledby="feedback-titel"
          data-lenis-prevent
          className="fixed inset-x-0 bottom-0 top-auto m-0 max-h-[92dvh] w-full max-w-none overflow-y-auto rounded-t-3xl bg-background text-foreground shadow-2xl backdrop:bg-black/55 sm:inset-x-auto sm:bottom-6 sm:right-6 sm:w-[420px] sm:rounded-3xl"
        >
          <div className="px-5 pb-[calc(env(safe-area-inset-bottom,0px)+20px)] pt-4 sm:px-6">
            <div className="mb-4 flex items-center justify-between gap-3">
              <h2 id="feedback-titel" className="font-heading text-[28px] leading-tight tracking-tight">Feedback</h2>
              <button type="button" onClick={() => dialogRef.current?.close()} aria-label="Sluiten" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-foreground/12 text-foreground/60 hover:bg-foreground/5">
                <X className="h-5 w-5" aria-hidden />
              </button>
            </div>
            <FeedbackForm page={page} onDone={() => dialogRef.current?.close()} />
          </div>
        </dialog>
      )}
    </>
  )
}

function FeedbackForm({ page, onDone }: { page: { name: string; path: string }; onDone: () => void }) {
  const [state, setState] = useState<'idle' | 'sending' | 'sent'>('idle')
  const elapsed = useElapsed()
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
        body: JSON.stringify({ ...data, where: `${page.name} (${page.path})`, elapsed: elapsed() }),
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
      <div role="status" className="py-6 text-center">
        <p className="font-heading text-[28px] tracking-tight">Dankjewel!</p>
        <p className="mt-2 text-[16px] text-foreground/65">Je bericht is verstuurd.</p>
        <button type="button" onClick={onDone} className="mt-6 min-h-12 w-full rounded-full bg-accent px-8 text-[16px] font-semibold text-white">Sluiten</button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <p className="rounded-xl bg-accent/8 px-4 py-3 text-[14px] text-foreground/70">
        Pagina: <strong className="font-semibold text-foreground">{page.name}</strong>
      </p>
      <fieldset>
        <legend className={labelCls}>Type melding <span className="text-accent">*</span></legend>
        <div className="grid grid-cols-2 gap-2">
          {TYPES.map((t) => (
            <label key={t} className="flex min-h-12 cursor-pointer items-center justify-center rounded-xl border border-foreground/12 bg-secondary/20 px-3 py-2 text-center text-[14px] font-medium text-foreground/70 transition-colors has-[:checked]:border-accent has-[:checked]:bg-accent has-[:checked]:text-white has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-accent">
              <input type="radio" name="type" value={t} required className="sr-only" />
              {t}
            </label>
          ))}
        </div>
      </fieldset>
      <div>
        <label htmlFor="message" className={labelCls}>Je bericht <span className="text-accent">*</span></label>
        <textarea id="message" name="message" required rows={4} maxLength={1500} placeholder="Wat mis je, wat klopt er niet of wat kan beter?" className={`${inputCls} resize-none`} />
      </div>
      <div>
        <label htmlFor="email" className={labelCls}>E-mailadres <span className="font-normal text-foreground/55">(optioneel, voor een antwoord)</span></label>
        <input id="email" name="email" type="email" autoComplete="email" className={inputCls} />
      </div>
      {/* Valkuil voor spambots: mensen zien dit veld niet */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      {error && <p role="alert" className="text-[14px] font-medium text-red-600">{error}</p>}
      <button type="submit" disabled={state === 'sending'} className="min-h-12 w-full rounded-full bg-accent px-8 text-[16px] font-semibold text-white transition-colors hover:bg-accent/88 disabled:opacity-50">
        {state === 'sending' ? 'Versturen…' : 'Verstuur'}
      </button>
      <p className="text-[12px] text-foreground/55">
        Alleen Zen Spa ontvangt je bericht. <a href="/privacybeleid" className="text-accent underline underline-offset-2">Privacyverklaring</a>
      </p>
    </form>
  )
}
