'use client'

import Link from 'next/link'
import { useState, useEffect, useCallback, useRef, useMemo, Suspense, Fragment } from 'react'
import { createPortal } from 'react-dom'
import { useSearchParams } from 'next/navigation'
import { ChevronLeft, ChevronRight, Clock, CalendarDays, Leaf, Sparkles, Scissors, Zap, Euro, Timer, X, AlertCircle } from 'lucide-react'
import Image from 'next/image'
import { ZenSpaLogo } from '@/components/logo'
import { DATA, getTreatmentBySlug, type Treatment, type TabKey } from '@/lib/behandelingen-data'
import { cn } from '@/lib/utils'
import { BUSINESS_DAYS } from '@/lib/opening-hours'
import { ONLINE_BOEKEN } from '@/lib/booking-config'
import { useElapsed } from '@/lib/use-elapsed'

// ── Constants ─────────────────────────────────────────────────────────────────
const TZ = 'Europe/Amsterdam'
const NL_MONTHS = ['Januari','Februari','Maart','April','Mei','Juni','Juli','Augustus','September','Oktober','November','December']
const TABS: { key: TabKey; label: string }[] = [
  { key: 'gezicht',  label: 'Gezicht' },
  { key: 'lichaam',  label: 'Pedicure' },
  { key: 'pmu',      label: 'PMU' },
  { key: 'wimpers',  label: 'Wimpers' },
  { key: 'ontharen', label: 'Ontharen' },
]

// ── Helpers ───────────────────────────────────────────────────────────────────
function formatPrice(price: string) {
  return price.includes(',') ? price : price + ',-'
}

function todayAms(): string {
  return new Date().toLocaleDateString('en-CA', { timeZone: TZ })
}

function maxDateAms(): string {
  return new Date(Date.now() + 60 * 86_400_000).toLocaleDateString('en-CA', { timeZone: TZ })
}

function formatTime(iso: string) {
  return new Date(iso).toLocaleTimeString('nl-NL', { timeZone: TZ, hour: '2-digit', minute: '2-digit' })
}

function slotHour(iso: string): number {
  return +new Intl.DateTimeFormat('en-US', { timeZone: TZ, hour: 'numeric', hour12: false }).format(new Date(iso))
}

function formatDateLong(dateStr: string) {
  const [y, m, d] = dateStr.split('-').map(Number)
  const date = new Date(y, m - 1, d)
  const dow = ['zondag','maandag','dinsdag','woensdag','donderdag','vrijdag','zaterdag'][date.getDay()]
  return `${dow.charAt(0).toUpperCase() + dow.slice(1)} ${d} ${NL_MONTHS[m - 1].toLowerCase()}`
}

function isBusinessDay(dateStr: string): boolean {
  const [y, m, d] = dateStr.split('-').map(Number)
  const dow = new Date(y, m - 1, d).getDay() // 0=Sun
  return BUSINESS_DAYS.has(dow) // Ma, Di, Vr
}


// ── Step indicator ─────────────────────────────────────────────────────────────
function StepBar({ step }: { step: number }) {
  const steps = ONLINE_BOEKEN
    ? ['Behandeling', 'Datum & tijd', 'Gegevens', 'Bevestiging']
    : ['Behandeling', 'Gegevens', 'Verzonden']
  // Zonder online boeken wordt stap 2 (datum & tijd) overgeslagen
  const current = !ONLINE_BOEKEN && step > 2 ? step - 1 : step
  return (
    <div className="mb-5">
      <div className="flex items-start">
        {steps.map((label, i) => {
          const num = i + 1
          const done = num < current
          const active = num === current
          return (
            <Fragment key={i}>
              {i > 0 && (
                <div className={cn('mt-4 h-px flex-1 transition-colors duration-500', done || active ? 'bg-accent' : 'bg-foreground/12')} />
              )}
              <div className="flex flex-col items-center gap-1.5">
                <div className={cn(
                  'flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[13px] font-semibold transition-all duration-300',
                  done ? 'bg-accent text-white' : active ? 'border-2 border-accent text-accent' : 'border-2 border-foreground/15 text-foreground/30'
                )}>
                  {done ? '✓' : num}
                </div>
                <span className={cn(
                  'text-[10px] font-medium sm:text-[11px] whitespace-nowrap',
                  active ? 'text-accent' : 'text-foreground/58'
                )}>{label}</span>
              </div>
            </Fragment>
          )
        })}
      </div>
    </div>
  )
}

// ── Step 1: Behandeling kiezen ────────────────────────────────────────────────
function TreatmentStep({ selected, onSelect }: {
  selected: Treatment | null
  onSelect: (t: Treatment) => void
}) {
  const [tab, setTab] = useState<TabKey>('gezicht')
  const sentinelRef = useRef<HTMLDivElement>(null)
  const tabWrapRef = useRef<HTMLDivElement>(null)
  const [stuck, setStuck] = useState(false)
  const [headerH, setHeaderH] = useState(86)
  const [tabH, setTabH] = useState(0)
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  useEffect(() => {
    const update = () => {
      const h = document.querySelector('header')?.getBoundingClientRect().bottom ?? 86
      setHeaderH(Math.round(h))
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update, { passive: true })
    return () => { window.removeEventListener('scroll', update); window.removeEventListener('resize', update) }
  }, [])

  useEffect(() => {
    if (tabWrapRef.current) setTabH(tabWrapRef.current.offsetHeight)
  })

  useEffect(() => {
    const el = sentinelRef.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (window.innerWidth >= 640) { setStuck(false); return }
        if (!entry.isIntersecting) {
          setStuck(entry.boundingClientRect.top < 0)
        } else {
          setStuck(false)
        }
      },
      { threshold: 0 },
    )
    obs.observe(el)
    const onResize = () => { if (window.innerWidth >= 640) setStuck(false) }
    window.addEventListener('resize', onResize, { passive: true })
    return () => { obs.disconnect(); window.removeEventListener('resize', onResize) }
  }, [])

  return (
    <div className="space-y-4 sm:space-y-6">
      <div>
        <h2 className="font-heading text-[28px] leading-tight tracking-tight md:text-[36px]">Kies een behandeling</h2>
        <p className="mt-1 text-[15px] text-foreground/68">Selecteer de behandeling waarvoor je een afspraak wilt maken.</p>
      </div>

      {/* Sentinel for sticky detection (mobile only) */}
      <div ref={sentinelRef} className="h-px sm:hidden" aria-hidden />
      {stuck && <div className="sm:hidden" style={{ height: tabH || 46 }} aria-hidden />}

      {/* Tab bar wrapper — inline when not stuck, invisible placeholder when stuck */}
      <div ref={tabWrapRef}>
        {!stuck && (
          <div className="flex w-full rounded-full bg-accent/10 p-1.5">
            {TABS.map(t => (
              <button
                key={t.key}
                onClick={() => setTab(t.key)}
                className={cn(
                  'flex-1 rounded-full py-4 text-[12px] sm:text-[14px] font-semibold leading-none transition-all duration-200',
                  tab === t.key ? 'bg-accent text-white shadow-sm' : 'text-foreground/45'
                )}
              >
                {t.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Portaled fixed tab bar — escapes any transform ancestor */}
      {mounted && stuck && createPortal(
        <div
          className="fixed left-0 right-0 z-40 bg-background/95 backdrop-blur-md shadow-[0_1px_0_rgba(0,0,0,0.06)] px-4 py-3 sm:hidden"
          style={{ top: headerH }}
        >
          <div className="flex w-full rounded-full bg-accent/10 p-1.5">
            {TABS.map(t => (
              <button
                key={t.key}
                onClick={() => setTab(t.key)}
                className={cn(
                  'flex-1 rounded-full py-4 text-[12px] sm:text-[14px] font-semibold leading-none transition-all duration-200',
                  tab === t.key ? 'bg-accent text-white shadow-sm' : 'text-foreground/45'
                )}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>,
        document.body,
      )}

      {/* Treatment cards */}
      <div className="grid gap-2">
        {DATA[tab].groups.map((group, gi) => (
          <div key={gi} className="min-w-0">
            {group.subtitle && (
              <p className="mb-2 mt-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-foreground/60 md:mt-4">{group.subtitle}</p>
            )}
            {group.items.filter(t => t.bookable).map(t => (
              <button
                key={t.slug}
                onClick={() => onSelect(t)}
                className={cn(
                  'mb-2 flex w-full items-center overflow-hidden rounded-2xl border text-left transition-all duration-200',
                  selected?.slug === t.slug
                    ? 'border-accent bg-accent/6 shadow-sm'
                    : 'border-foreground/8 bg-secondary/20 hover:border-accent/40 hover:bg-accent/4'
                )}
              >
                {t.image && (
                  <div className="relative m-[4px] h-[72px] w-[72px] shrink-0 overflow-hidden rounded-xl">
                    <Image src={t.image} alt="" fill className="object-cover" sizes="72px" />
                  </div>
                )}
                <div className="flex min-w-0 flex-1 items-center justify-between gap-3 p-3.5">
                  <div className="min-w-0">
                    <div className="flex min-w-0 items-center gap-2">
                      <p className={cn('min-w-0 truncate text-[15px] font-semibold', selected?.slug === t.slug ? 'text-accent' : 'text-foreground')}>{t.name}</p>
                      {t.tag && <span className="shrink-0 rounded-full bg-accent/12 px-2 py-0.5 text-[10px] font-semibold text-accent">{t.tag}</span>}
                    </div>
                    <div className="mt-0.5 flex items-center gap-3 text-[13px] text-foreground/62">
                      {t.duration && <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{t.duration}</span>}
                      <span>{formatPrice(t.price)}</span>
                    </div>
                  </div>
                  <div className={cn(
                    'flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-all',
                    selected?.slug === t.slug ? 'border-accent bg-accent' : 'border-foreground/20'
                  )}>
                    {selected?.slug === t.slug && <span className="h-2 w-2 rounded-full bg-white" />}
                  </div>
                </div>
              </button>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

// ── Step 2: Datum & Tijd kiezen ───────────────────────────────────────────────
// ── Date strip (swipeable horizontal row) ────────────────────────────────────
const NL_DAYS_SHORT  = ['Zo','Ma','Di','Wo','Do','Vr','Za']
const NL_MONTHS_SHORT = ['Jan','Feb','Mrt','Apr','Mei','Jun','Jul','Aug','Sep','Okt','Nov','Dec']

function DateStrip({ selectedDate, onDateSelect, treatmentSlug }: {
  selectedDate: string | null
  onDateSelect: (d: string) => void
  treatmentSlug: string
}) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [monthAvail, setMonthAvail] = useState<Record<string, 'green' | 'orange' | 'red'>>({})

  const today   = useMemo(() => todayAms(), [])
  const maxDate = useMemo(() => maxDateAms(), [])

  const dates = useMemo(() => {
    const pad = (n: number) => String(n).padStart(2, '0')
    const [ty, tm, td] = today.split('-').map(Number)
    const [my, mm, md] = maxDate.split('-').map(Number)
    const result: string[] = []
    const cur = new Date(ty, tm - 1, td)
    const end = new Date(my, mm - 1, md)
    while (cur <= end) {
      result.push(`${cur.getFullYear()}-${pad(cur.getMonth()+1)}-${pad(cur.getDate())}`)
      cur.setDate(cur.getDate() + 1)
    }
    return result
  }, [today, maxDate])

  // Fetch availability for all covered months upfront
  useEffect(() => {
    const months = [...new Set(dates.map(d => d.slice(0, 7)))]
    months.forEach(async (monthStr) => {
      try {
        const res  = await fetch(`/api/availability/month?slug=${treatmentSlug}&month=${monthStr}`)
        const json = await res.json()
        setMonthAvail(prev => ({ ...prev, ...(json.availability ?? {}) }))
      } catch {}
    })
  }, [treatmentSlug, dates])

  // On mount: scroll to centre today (or nearest future business day)
  useEffect(() => {
    const container = scrollRef.current
    if (!container) return
    const target = (container.querySelector(`[data-date="${today}"]`) ??
                    container.querySelector('[data-date]')) as HTMLElement | null
    if (!target) return
    container.scrollLeft = target.offsetLeft - container.clientWidth / 2 + target.offsetWidth / 2
  }, [today])

  const scrollBy = (dir: 1 | -1) =>
    scrollRef.current?.scrollBy({ left: dir * 220, behavior: 'smooth' })

  return (
    <div className="relative -mx-5 md:-mx-0">
      {/* left fade + arrow */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-background to-transparent" />
      <button
        onClick={() => scrollBy(-1)}
        aria-label="Vorige datums"
        className="absolute left-1 top-1/2 z-20 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-full border border-foreground/10 bg-background shadow-sm transition-colors hover:bg-foreground/5"
      >
        <ChevronLeft className="h-3.5 w-3.5" />
      </button>

      {/* scrollable strip */}
      <div
        ref={scrollRef}
        className="flex gap-2 overflow-x-auto px-10 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        style={{ scrollSnapType: 'x proximity', WebkitOverflowScrolling: 'touch' }}
      >
        {dates.map(dateStr => {
          const [y, m, d] = dateStr.split('-').map(Number)
          const dow        = new Date(y, m - 1, d).getDay()
          const disabled   = !isBusinessDay(dateStr)
          const isSelected = dateStr === selectedDate
          const avail      = monthAvail[dateStr]

          return (
            <button
              key={dateStr}
              data-date={dateStr}
              disabled={disabled}
              onClick={() => !disabled && onDateSelect(dateStr)}
              style={{ scrollSnapAlign: 'start', minWidth: '72px' }}
              className={cn(
                'relative flex shrink-0 flex-col items-center gap-0.5 rounded-2xl px-2.5 py-3.5 transition-all duration-200',
                isSelected
                  ? 'bg-accent text-white shadow-md'
                  : disabled
                  ? 'cursor-not-allowed opacity-35'
                  : 'border border-foreground/10 hover:border-accent/50 hover:bg-accent/5 active:scale-95',
              )}
            >
              {/* diagonal stripe overlay for disabled */}
              {disabled && (
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 rounded-2xl overflow-hidden"
                  style={{ backgroundImage: 'repeating-linear-gradient(-45deg,rgba(0,0,0,0.07),rgba(0,0,0,0.07) 1px,transparent 1px,transparent 7px)' }}
                />
              )}
              <span className={cn('text-[11px] font-semibold uppercase tracking-wide', isSelected ? 'text-white/65' : 'text-foreground/40')}>
                {NL_DAYS_SHORT[dow]}
              </span>
              <span className="text-[26px] font-bold leading-none">{d}</span>
              <span className={cn('text-[11px] font-semibold uppercase tracking-wide', isSelected ? 'text-white/65' : 'text-foreground/40')}>
                {NL_MONTHS_SHORT[m - 1]}
              </span>
              {!disabled && avail && (
                <div className={cn(
                  'mt-0.5 h-1.5 w-1.5 rounded-full',
                  avail === 'green'  ? (isSelected ? 'bg-white/55' : 'bg-emerald-400') :
                  avail === 'orange' ? (isSelected ? 'bg-white/55' : 'bg-amber-400')   :
                                       (isSelected ? 'bg-white/55' : 'bg-rose-400'),
                )} />
              )}
            </button>
          )
        })}
      </div>

      {/* right fade + arrow */}
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-background to-transparent" />
      <button
        onClick={() => scrollBy(1)}
        aria-label="Volgende datums"
        className="absolute right-1 top-1/2 z-20 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-full border border-foreground/10 bg-background shadow-sm transition-colors hover:bg-foreground/5"
      >
        <ChevronRight className="h-3.5 w-3.5" />
      </button>
    </div>
  )
}

// ── Step 2: Datum & Tijd kiezen ───────────────────────────────────────────────
function DateTimeStep({ treatment, selectedDate, selectedSlot, onDateSelect, onSlotSelect }: {
  treatment: Treatment
  selectedDate: string | null
  selectedSlot: string | null
  onDateSelect: (d: string) => void
  onSlotSelect: (iso: string) => void
}) {
  const [slots, setSlots]             = useState<string[]>([])
  const [loadingSlots, setLoadingSlots] = useState(false)
  const slotsRef = useRef<HTMLDivElement>(null)

  const fetchSlots = useCallback(async (date: string) => {
    setLoadingSlots(true)
    setSlots([])
    try {
      const res  = await fetch(`/api/availability?slug=${treatment.slug}&date=${date}`)
      const json = await res.json()
      setSlots(json.slots ?? [])
    } finally {
      setLoadingSlots(false)
    }
  }, [treatment.slug])

  useEffect(() => {
    if (selectedDate) fetchSlots(selectedDate)
  }, [selectedDate, fetchSlots])

  // Scroll slots into view when they appear
  useEffect(() => {
    if (slots.length > 0) setTimeout(() => slotsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 120)
  }, [slots])

  const ochtend = slots.filter(s => slotHour(s) < 12)
  const middag  = slots.filter(s => slotHour(s) >= 12 && slotHour(s) < 17)
  const avond   = slots.filter(s => slotHour(s) >= 17)

  const slotBtn = (iso: string) => (
    <button
      key={iso}
      onClick={() => onSlotSelect(iso)}
      className={cn(
        'rounded-xl border py-3 text-center text-[14px] font-medium transition-all duration-150',
        selectedSlot === iso
          ? 'border-accent bg-accent text-white shadow-sm scale-[1.03]'
          : 'border-foreground/15 text-foreground/70 hover:border-accent/50 hover:bg-accent/5',
      )}
    >
      {formatTime(iso)}
    </button>
  )

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-heading text-[28px] leading-tight tracking-tight md:text-[36px]">Kies een datum & tijd</h2>
        <p className="mt-1 text-[15px] text-foreground/68">Ik ben open op <strong>maandag, dinsdag en vrijdag</strong>.</p>
      </div>

      <DateStrip selectedDate={selectedDate} onDateSelect={onDateSelect} treatmentSlug={treatment.slug} />

      {/* Time slots — appear below strip once a date is picked */}
      {selectedDate && (
        <div ref={slotsRef} className="space-y-4">
          <p className="text-[13px] font-semibold text-foreground/55">{formatDateLong(selectedDate)}</p>
          {loadingSlots ? (
            <div className="flex items-center gap-2 text-[14px] text-foreground/58">
              <Clock className="h-4 w-4 animate-spin" /> Beschikbaarheid laden…
            </div>
          ) : slots.length === 0 ? (
            <div className="rounded-xl border border-foreground/8 bg-secondary/10 p-4 text-center text-[14px] text-foreground/40">
              Geen beschikbare tijden op deze dag. Kies een andere datum.
            </div>
          ) : (
            <>
              {ochtend.length > 0 && (
                <div>
                  <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-foreground/35">Ochtend</p>
                  <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">{ochtend.map(slotBtn)}</div>
                </div>
              )}
              {middag.length > 0 && (
                <div>
                  <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-foreground/35">Middag</p>
                  <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">{middag.map(slotBtn)}</div>
                </div>
              )}
              {avond.length > 0 && (
                <div>
                  <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-foreground/35">Avond</p>
                  <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">{avond.map(slotBtn)}</div>
                </div>
              )}
            </>
          )}
        </div>
      )}
    </div>
  )
}

type ContactData = { name: string; email: string; phone: string; notes: string; preference: string; website: string }

// ── Step 3: Contactgegevens ───────────────────────────────────────────────────
function ContactStep({ treatment, slotStart, onSubmit, submitting, error, formRef }: {
  treatment: Treatment
  slotStart: string | null
  onSubmit: (data: ContactData) => void
  submitting: boolean
  error: string | null
  formRef: React.RefObject<HTMLFormElement | null>
}) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [notes, setNotes] = useState('')
  const [preference, setPreference] = useState('')
  const [website, setWebsite] = useState('')

  const inputCls = 'w-full rounded-xl border border-foreground/12 bg-secondary/20 px-4 py-3 text-[15px] text-foreground placeholder:text-foreground/35 focus:border-accent/60 focus:bg-background focus:outline-none transition-colors'

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-heading text-[28px] leading-tight tracking-tight md:text-[36px]">Jouw gegevens</h2>
        <p className="mt-1 text-[15px] text-foreground/68">{ONLINE_BOEKEN ? 'Vul je contactgegevens in om de aanvraag te voltooien.' : 'Ik neem contact met je op om samen een moment te plannen.'}</p>
      </div>

      {/* Booking summary */}
      <div className="rounded-2xl border border-foreground/8 bg-accent/4 p-4">
        <p className="text-[13px] font-semibold text-accent/80 mb-2">Jouw keuze</p>
        <p className="font-semibold text-foreground">{treatment.name}</p>
        <a href={`/behandelingen/${treatment.slug}`} target="_blank" rel="noopener noreferrer" className="inline-block py-1 text-[13px] font-medium text-accent underline underline-offset-4">
          Meer over deze behandeling
        </a>
        <div className="mt-2 flex flex-col gap-y-1.5 text-[13px] text-foreground/60">
          {slotStart && (
            <>
              <span className="grid grid-cols-[16px_1fr] items-center gap-x-2">
                <CalendarDays className="h-3.5 w-3.5 shrink-0" aria-hidden />
                <span>{formatDateLong(slotStart.slice(0, 10))}</span>
              </span>
              <span className="grid grid-cols-[16px_1fr] items-center gap-x-2">
                <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden />
                <span>{formatTime(slotStart)}</span>
              </span>
            </>
          )}
          {treatment.duration && (
            <span className="grid grid-cols-[16px_1fr] items-center gap-x-2">
              <Timer className="h-3.5 w-3.5 shrink-0" aria-hidden />
              <span>{treatment.duration}</span>
            </span>
          )}
          {treatment.price && (
            <span className="grid grid-cols-[16px_1fr] items-center gap-x-2">
              <Euro className="h-3.5 w-3.5 shrink-0" aria-hidden />
              <span>{formatPrice(treatment.price)}</span>
            </span>
          )}
        </div>
      </div>

      <form
        ref={formRef}
        onSubmit={e => { e.preventDefault(); onSubmit({ name, email, phone, notes, preference, website }) }}
        className="space-y-3"
      >
        <div>
          <label className="mb-1 block text-[13px] font-medium text-foreground/75">Naam <span className="text-accent">*</span></label>
          <input value={name} onChange={e => setName(e.target.value)} required placeholder="Voor- en achternaam" className={inputCls} />
        </div>
        <div>
          <label className="mb-1 block text-[13px] font-medium text-foreground/75">E-mailadres <span className="text-accent">*</span></label>
          <input type="email" value={email} onChange={e => setEmail(e.target.value)} required placeholder="jouw@email.nl" className={inputCls} />
        </div>
        <div>
          <label className="mb-1 block text-[13px] font-medium text-foreground/75">Telefoonnummer <span className="text-accent">*</span></label>
          <input type="tel" value={phone} onChange={e => setPhone(e.target.value)} required placeholder="06 12 34 56 78" className={inputCls} />
        </div>
        {!ONLINE_BOEKEN && (
          <div>
            <label htmlFor="voorkeur" className="mb-1 block text-[13px] font-medium text-foreground/75">Wanneer komt het je uit? <span className="text-foreground/55 font-normal">(optioneel)</span></label>
            <input id="voorkeur" value={preference} onChange={e => setPreference(e.target.value)} maxLength={200} placeholder="Bijv. liefst in de ochtend" className={inputCls} />
          </div>
        )}
        {/* Valkuil voor spambots: mensen zien dit veld niet */}
        <input name="website" value={website} onChange={e => setWebsite(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
        <div>
          <label className="mb-1 block text-[13px] font-medium text-foreground/75">Opmerking <span className="text-foreground/55 font-normal">(optioneel)</span></label>
          <textarea value={notes} onChange={e => setNotes(e.target.value)} rows={3} placeholder="Bijzonderheden, wensen of vragen…" className={`${inputCls} resize-none`} />
        </div>

        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            required
            className="mt-[3px] h-4 w-4 shrink-0 accent-accent"
          />
          <span className="text-[13px] text-foreground/70 leading-relaxed">
            Ik ga akkoord met de{' '}
            <a href="/privacybeleid" className="text-accent underline underline-offset-2" target="_blank" rel="noopener noreferrer">
              privacyverklaring
            </a>
            {' '}en geef toestemming voor het verwerken van mijn gegevens. <span className="text-accent">*</span>
          </span>
        </label>

        {error && (
          <div className="rounded-2xl border border-foreground/10 bg-white px-4 py-4 shadow-sm flex gap-3">
            <AlertCircle className="h-5 w-5 shrink-0 text-red-500 mt-0.5" aria-hidden />
            <div>
              <p className="text-sm font-semibold text-foreground">Aanvraag niet verzonden</p>
              <p className="mt-0.5 text-[13px] text-foreground/60">{error}</p>
              {error.includes('openstaande aanvraag') && (
                <Link href="/contact" className="mt-2 inline-flex items-center gap-0.5 text-[13px] font-medium text-accent underline underline-offset-2">
                  Neem contact op <ChevronRight className="h-3.5 w-3.5" aria-hidden />
                </Link>
              )}
            </div>
          </div>
        )}

        <p className="text-[12px] text-foreground/40">Je aanvraag wordt beoordeeld. Je ontvangt een bevestiging via e-mail.</p>
      </form>
    </div>
  )
}

// ── Step 4: Bevestiging ───────────────────────────────────────────────────────
function ConfirmStep({ treatment, slotStart }: { treatment: Treatment; slotStart: string | null }) {
  return (
    <div className="py-8 space-y-5">
      <div>
        <h2 className="font-heading text-[32px] tracking-tight md:text-[40px]">Aanvraag ontvangen!</h2>
        <p className="mt-3 text-[16px] text-foreground/55">
          {ONLINE_BOEKEN ? 'Ik neem zo snel mogelijk contact met je op om de afspraak te bevestigen.' : 'Ik neem zo snel mogelijk contact met je op om samen een moment te plannen.'}
        </p>
      </div>

      <div className="rounded-2xl border border-foreground/8 bg-secondary/15 p-5 space-y-2">
        <p className="text-[13px] font-semibold text-foreground/40 uppercase tracking-wide">Samenvatting</p>
        <p className="font-semibold text-foreground text-[16px]">{treatment.name}</p>
        <div className="mt-2 flex flex-col gap-y-1.5 text-[13px] text-foreground/60">
          {slotStart && (
            <>
              <span className="grid grid-cols-[16px_1fr] items-center gap-x-2">
                <CalendarDays className="h-3.5 w-3.5 shrink-0" aria-hidden />
                <span>{formatDateLong(slotStart.slice(0, 10))}</span>
              </span>
              <span className="grid grid-cols-[16px_1fr] items-center gap-x-2">
                <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden />
                <span>{formatTime(slotStart)}</span>
              </span>
            </>
          )}
          {treatment.duration && (
            <span className="grid grid-cols-[16px_1fr] items-center gap-x-2">
              <Timer className="h-3.5 w-3.5 shrink-0" aria-hidden />
              <span>{treatment.duration}</span>
            </span>
          )}
          {treatment.price && (
            <span className="grid grid-cols-[16px_1fr] items-center gap-x-2">
              <Euro className="h-3.5 w-3.5 shrink-0" aria-hidden />
              <span>{formatPrice(treatment.price)}</span>
            </span>
          )}
        </div>
      </div>

      <Link href="/" className="block w-full text-center rounded-full border border-foreground/15 px-8 py-3 text-[14px] font-medium text-foreground/60 hover:bg-foreground/4 transition-colors md:mt-2 md:inline-block md:w-auto">
        Terug naar de homepage
      </Link>
    </div>
  )
}

// ── Main wizard ───────────────────────────────────────────────────────────────
const NEXT_STEP_LABEL: Record<number, string> = {
  1: 'Datum & tijd',
  2: 'Gegevens',
  3: 'Afspraak aanvragen',
}

function BookingWizard() {
  const searchParams = useSearchParams()
  const preSlug = searchParams.get('behandeling')

  const preloadedTreatment = preSlug ? (getTreatmentBySlug(preSlug) ?? null) : null
  const [step, setStep] = useState<1 | 2 | 3 | 4>(preloadedTreatment ? (ONLINE_BOEKEN ? 2 : 3) : 1)
  const [treatment, setTreatment] = useState<Treatment | null>(preloadedTreatment)
  const [date, setDate] = useState<string | null>(null)
  const [slotStart, setSlotStart] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const contactFormRef = useRef<HTMLFormElement>(null)
  const elapsed = useElapsed()

  const canGoNext: Record<number, boolean> = {
    1: !!treatment,
    2: !!date && !!slotStart,
    3: true,
  }

  async function handleSubmit(data: ContactData) {
    if (!treatment || (ONLINE_BOEKEN && !slotStart)) return
    setSubmitting(true)
    setSubmitError(null)
    try {
      const res = await fetch(ONLINE_BOEKEN ? '/api/bookings' : '/api/aanvraag', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          treatment_slug: treatment.slug,
          customer_name: data.name,
          customer_email: data.email,
          customer_phone: data.phone,
          start_time: slotStart,
          notes: data.notes,
          preference: data.preference,
          elapsed: elapsed(),
          website: data.website,
        }),
      })
      const json = await res.json()
      if (!res.ok) {
        setSubmitError(json.error ?? 'Er is iets misgegaan. Probeer het opnieuw.')
      } else {
        setStep(4)
      }
    } catch {
      setSubmitError('Geen verbinding. Controleer je internet en probeer opnieuw.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="flex min-h-svh flex-col bg-background overflow-x-clip">
      {/* ── Mini header ── */}
      <header className="fixed top-0 left-0 right-0 z-50 flex h-[66px] shrink-0 items-center justify-between border-b border-foreground/8 bg-background/95 px-5 backdrop-blur-sm md:px-6">
        <Link href="/" className="flex items-center text-foreground" aria-label="Zen Spa – terug naar home">
          <ZenSpaLogo className="h-9 w-auto" />
        </Link>

        <Link
          href="/"
          aria-label="Sluiten"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-foreground/12 text-foreground/50 transition-colors hover:bg-foreground/5 hover:text-foreground"
        >
          <X className="h-4 w-4" />
        </Link>
      </header>

      {/* ── Content ── */}
      <main id="main-content" tabIndex={-1} className="flex-1 pt-[86px] pb-32">
        <div className="mx-auto max-w-2xl w-full px-5 overflow-hidden">
          <h1 className="sr-only">Afspraak maken bij Zen Spa</h1>
          {step < 4 && <StepBar step={step} />}

          <div className="relative">
            {step === 1 && (
              <TreatmentStep selected={treatment} onSelect={t => setTreatment(t)} />
            )}
            {step === 2 && treatment && (
              <DateTimeStep
                treatment={treatment}
                selectedDate={date}
                selectedSlot={slotStart}
                onDateSelect={(d) => { setDate(d); setSlotStart(null) }}
                onSlotSelect={(iso) => { setSlotStart(iso); setTimeout(() => setStep(3), 350) }}
              />
            )}
            {step === 3 && treatment && (!ONLINE_BOEKEN || slotStart) && (
              <ContactStep
                treatment={treatment}
                slotStart={slotStart}
                onSubmit={handleSubmit}
                submitting={submitting}
                error={submitError}
                formRef={contactFormRef}
              />
            )}
            {step === 4 && treatment && (
              <ConfirmStep treatment={treatment} slotStart={slotStart} />
            )}
          </div>
        </div>
      </main>

      {/* ── Sticky bottom bar: step 1 — slides in when treatment selected ── */}
      {step === 1 && (
        <div
          className={cn(
            'fixed bottom-0 left-0 right-0 z-40 border-t border-foreground/8 bg-background/96 px-4 py-4 backdrop-blur-sm transition-transform duration-400 ease-out md:px-6',
            treatment ? 'translate-y-0' : 'translate-y-full',
          )}
        >
          <div className="mx-auto flex max-w-2xl items-center justify-between gap-4">
            <div className="min-w-0 flex-1">
              <p className="truncate text-[13px] text-foreground/50">{treatment?.name}</p>
              <p className="text-[22px] font-bold leading-tight text-accent">{treatment?.price}</p>
            </div>
            <button
              onClick={() => setStep(ONLINE_BOEKEN ? 2 : 3)}
              className="flex shrink-0 items-center gap-2 rounded-full bg-accent px-5 py-3.5 text-[14px] font-semibold text-white transition-all duration-200 hover:bg-accent/88"
            >
              {ONLINE_BOEKEN ? 'Kies dag en tijd' : 'Verder'} <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* ── Sticky bottom bar: step 3 only ── */}
      {step === 3 && (
        <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-foreground/8 bg-background/96 px-4 py-3 backdrop-blur-sm md:px-6">
          <div className="mx-auto flex max-w-2xl items-center gap-3">
            <button
              onClick={() => setStep(ONLINE_BOEKEN ? 2 : 1)}
              className="flex shrink-0 items-center gap-1 rounded-full border border-foreground/15 px-5 py-3 text-[14px] font-medium text-foreground/55 transition-colors hover:bg-foreground/4"
            >
              <ChevronLeft className="h-4 w-4" /> Terug
            </button>
            <button
              disabled={submitting}
              onClick={() => contactFormRef.current?.requestSubmit()}
              className="flex flex-1 items-center justify-center gap-2 rounded-full bg-accent py-3.5 text-[15px] font-semibold text-white transition-all duration-200 hover:bg-accent/88 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {submitting ? 'Aanvraag versturen…' : 'Afspraak aanvragen'}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default function BookingPage() {
  return (
    <Suspense>
      <BookingWizard />
    </Suspense>
  )
}
