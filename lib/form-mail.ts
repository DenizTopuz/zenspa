// Gedeeld door de formulieren die alleen een mail versturen
export const SALON_EMAIL = 'info@zenspa.nl'
export const TEST_OVERRIDE_EMAIL = process.env.EMAIL_TEST_OVERRIDE ?? null
export const FROM = TEST_OVERRIDE_EMAIL ? 'onboarding@resend.dev' : SALON_EMAIL

// Ontvangers staan in de Vercel-instellingen, niet in de openbare code (anders oogsten spambots ze)
const MAIL_TO = process.env.MAIL_TO || SALON_EMAIL
const MAIL_COPY = process.env.MAIL_COPY || null
export const MAIL_FEEDBACK = process.env.MAIL_FEEDBACK || MAIL_TO

/** Ontvangers van een melding aan de salon: hoofdadres plus verborgen kopie */
export function recipients(to: string = MAIL_TO) {
  if (TEST_OVERRIDE_EMAIL) return { to: [TEST_OVERRIDE_EMAIL] }
  return { to: [to], ...(MAIL_COPY && MAIL_COPY !== to ? { bcc: [MAIL_COPY] } : {}) }
}

// Elke link behalve die naar de eigen site
const LINK = /(https?:\/\/|www\.)(?!(www\.)?zenspa)/i

/** Geeft een foutmelding als de inzending op spam lijkt, anders null */
export function spamReason(headers: Headers, elapsed: unknown, fields: string[]) {
  const origin = headers.get('origin')
  if (!origin || !URL.canParse(origin) || new URL(origin).host !== headers.get('host')) {
    return 'Versturen kan alleen via de website zelf.'
  }
  if (typeof elapsed !== 'number' || elapsed < 3000) {
    return 'Dat ging wel erg snel. Wacht een paar tellen en verstuur opnieuw.'
  }
  if (fields.some((field) => LINK.test(field))) {
    return 'Haal de link uit je bericht en verstuur opnieuw.'
  }
  return null
}

export function esc(s: string) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

export function text(value: unknown, max: number) {
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

export function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}

/** Rem per IP (per serverinstantie): max 5 verzendingen per uur */
export function createLimiter() {
  const attempts = new Map<string, { count: number; resetAt: number }>()
  return (headers: Headers) => {
    const ip = headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown'
    const now = Date.now()
    const entry = attempts.get(ip)
    if (!entry || now > entry.resetAt) {
      attempts.set(ip, { count: 1, resetAt: now + 60 * 60_000 })
      return false
    }
    return ++entry.count > 5
  }
}
