// Gedeeld door de formulieren die alleen een mail versturen
export const SALON_EMAIL = 'info@zenspa.nl'
export const TEST_OVERRIDE_EMAIL = process.env.EMAIL_TEST_OVERRIDE ?? null
export const FROM = TEST_OVERRIDE_EMAIL ? 'onboarding@resend.dev' : SALON_EMAIL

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
