import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'
import { createLimiter, esc, FROM, isEmail, MAIL_FEEDBACK, recipients, spamReason, text } from '@/lib/form-mail'

const limited = createLimiter()
const TYPES = ['Ik mis iets', 'Ik zag een foutje', 'Ik heb een tip', 'Iets anders']
const UNAVAILABLE = 'Versturen lukt nu niet. Mail je bericht naar info@zenspa.nl.'

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>
  try { body = await req.json() } catch {
    return NextResponse.json({ error: 'Ongeldig bericht' }, { status: 400 })
  }

  // Valkuilveld ingevuld: doen alsof het gelukt is
  if (body.website) return NextResponse.json({ ok: true }, { status: 201 })

  const email = text(body.email, 200).toLowerCase()
  const message = text(body.message, 1500)
  const where = text(body.where, 200)
  const type = TYPES.find((t) => t === body.type) ?? 'Iets anders'

  if (!message) {
    return NextResponse.json({ error: 'Schrijf eerst je bericht' }, { status: 400 })
  }
  const spam = spamReason(req.headers, body.elapsed, [message])
  if (spam) return NextResponse.json({ error: spam }, { status: 400 })
  if (email && !isEmail(email)) {
    return NextResponse.json({ error: 'Controleer je e-mailadres' }, { status: 400 })
  }
  if (limited(req.headers)) {
    return NextResponse.json({ error: 'Te veel berichten. Probeer het later opnieuw.' }, { status: 429 })
  }
  if (!process.env.RESEND_API_KEY) {
    return NextResponse.json({ error: UNAVAILABLE }, { status: 503 })
  }

  // Er wordt niets opgeslagen: deze mail is de feedback, dus een fout moet de bezoeker zien
  const { error } = await new Resend(process.env.RESEND_API_KEY).emails.send({
    from: `Zen Spa website <${FROM}>`,
    ...recipients(MAIL_FEEDBACK),
    ...(email ? { replyTo: email } : {}),
    subject: `Website: ${type} – ${where || 'onbekende pagina'}`,
    html: `
      <p><strong>Nieuw bericht via de website</strong></p>
      <ul>
        <li><strong>Soort:</strong> ${type}</li>
        <li><strong>Pagina:</strong> ${esc(where) || 'niet opgegeven'}</li>
        <li><strong>E-mail:</strong> ${esc(email) || 'niet opgegeven'}</li>
      </ul>
      <p>${esc(message).replace(/\n/g, '<br/>')}</p>
    `,
  })

  if (error) {
    console.error('Feedbackmail mislukt:', error)
    return NextResponse.json({ error: UNAVAILABLE }, { status: 502 })
  }

  return NextResponse.json({ ok: true }, { status: 201 })
}
