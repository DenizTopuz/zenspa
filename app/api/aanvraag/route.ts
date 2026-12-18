import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'
import { getTreatmentBySlug } from '@/lib/behandelingen-data'

const SALON_EMAIL = 'info@zenspa.nl'
const TEST_OVERRIDE_EMAIL = process.env.EMAIL_TEST_OVERRIDE ?? null
const FROM = TEST_OVERRIDE_EMAIL ? 'onboarding@resend.dev' : SALON_EMAIL

const UNAVAILABLE = 'Versturen lukt nu niet. Bel me op 06 53 20 77 29 of mail naar info@zenspa.nl.'

// Rem per IP (per serverinstantie): max 5 aanvragen per uur
const attempts = new Map<string, { count: number; resetAt: number }>()

function limited(ip: string) {
  const now = Date.now()
  const entry = attempts.get(ip)
  if (!entry || now > entry.resetAt) {
    attempts.set(ip, { count: 1, resetAt: now + 60 * 60_000 })
    return false
  }
  return ++entry.count > 5
}

function esc(s: string) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

function text(value: unknown, max: number) {
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>
  try { body = await req.json() } catch {
    return NextResponse.json({ error: 'Ongeldige aanvraag' }, { status: 400 })
  }

  // Valkuilveld ingevuld: doen alsof het gelukt is
  if (body.website) return NextResponse.json({ ok: true }, { status: 201 })

  const name = text(body.customer_name, 100)
  const email = text(body.customer_email, 200).toLowerCase()
  const phone = text(body.customer_phone, 30)
  const preference = text(body.preference, 200)
  const notes = text(body.notes, 500)
  const treatment = getTreatmentBySlug(text(body.treatment_slug, 100))

  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || phone.replace(/\D/g, '').length < 9) {
    return NextResponse.json({ error: 'Controleer je naam, e-mailadres en telefoonnummer' }, { status: 400 })
  }
  if (!treatment?.bookable) {
    return NextResponse.json({ error: 'Behandeling niet gevonden' }, { status: 404 })
  }

  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown'
  if (limited(ip)) {
    return NextResponse.json({ error: 'Te veel aanvragen. Bel me op 06 53 20 77 29.' }, { status: 429 })
  }

  if (!process.env.RESEND_API_KEY) {
    return NextResponse.json({ error: UNAVAILABLE }, { status: 503 })
  }
  const resend = new Resend(process.env.RESEND_API_KEY)

  // Er wordt niets opgeslagen: deze mail is de aanvraag, dus een fout moet de klant zien
  const { error } = await resend.emails.send({
    from: `Zen Spa website <${FROM}>`,
    to: [TEST_OVERRIDE_EMAIL ?? SALON_EMAIL],
    replyTo: email,
    subject: `Afspraakaanvraag: ${treatment.name} – ${name}`,
    html: `
      <p><strong>Nieuwe afspraakaanvraag</strong></p>
      <ul>
        <li><strong>Behandeling:</strong> ${esc(treatment.name)} (${esc(treatment.price)})</li>
        <li><strong>Voorkeur:</strong> ${esc(preference) || 'niet opgegeven'}</li>
        <li><strong>Naam:</strong> ${esc(name)}</li>
        <li><strong>E-mail:</strong> ${esc(email)}</li>
        <li><strong>Telefoon:</strong> ${esc(phone)}</li>
        ${notes ? `<li><strong>Opmerking:</strong> ${esc(notes)}</li>` : ''}
      </ul>
      <p>Beantwoord deze mail om direct naar de klant te schrijven.</p>
    `,
  })

  if (error) {
    console.error('Aanvraagmail mislukt:', error)
    return NextResponse.json({ error: UNAVAILABLE }, { status: 502 })
  }

  const confirmation = await resend.emails.send({
    from: `Zen Spa <${FROM}>`,
    to: [TEST_OVERRIDE_EMAIL ?? email],
    replyTo: SALON_EMAIL,
    subject: 'Je aanvraag is ontvangen – Zen Spa',
    html: `
      <p>Hoi ${esc(name)},</p>
      <p>Ik heb je aanvraag voor <strong>${esc(treatment.name)}</strong> ontvangen. Ik neem zo snel mogelijk contact met je op om een moment te plannen.</p>
      <p>Met vriendelijke groet,<br/>Çigdem · Zen Spa</p>
    `,
  })
  if (confirmation.error) console.error('Ontvangstmail mislukt:', confirmation.error)

  return NextResponse.json({ ok: true }, { status: 201 })
}
