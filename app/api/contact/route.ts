import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'
import { createLimiter, esc, FROM, isEmail, recipients, spamReason, text } from '@/lib/form-mail'

const limited = createLimiter()
const UNAVAILABLE = 'Versturen lukt nu niet. Bel me op 06 53 20 77 29 of mail naar info@zenspa.nl.'

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>
  try { body = await req.json() } catch {
    return NextResponse.json({ error: 'Ongeldig bericht' }, { status: 400 })
  }

  // Valkuilveld ingevuld: doen alsof het gelukt is
  if (body.website) return NextResponse.json({ ok: true }, { status: 201 })

  const name = [text(body.name, 60), text(body.last, 60)].filter(Boolean).join(' ')
  const email = text(body.email, 200).toLowerCase()
  const phone = text(body.phone, 30)
  const message = text(body.message, 1500)
  // Alleen een geldige datum uit het datumveld (jjjj-mm-dd)
  const date = /^\d{4}-\d{2}-\d{2}$/.test(text(body.date, 10)) ? text(body.date, 10) : ''

  if (!name || !isEmail(email)) {
    return NextResponse.json({ error: 'Controleer je naam en e-mailadres' }, { status: 400 })
  }
  const spam = spamReason(req.headers, body.elapsed, [name, message])
  if (spam) return NextResponse.json({ error: spam }, { status: 400 })
  if (limited(req.headers)) {
    return NextResponse.json({ error: 'Te veel berichten. Bel me op 06 53 20 77 29.' }, { status: 429 })
  }
  if (!process.env.RESEND_API_KEY) {
    return NextResponse.json({ error: UNAVAILABLE }, { status: 503 })
  }

  // Er wordt niets opgeslagen: deze mail is het bericht, dus een fout moet de bezoeker zien
  const { error } = await new Resend(process.env.RESEND_API_KEY).emails.send({
    from: `Zen Spa website <${FROM}>`,
    ...recipients(),
    replyTo: email,
    subject: `Contactformulier – ${name}`,
    html: `
      <p><strong>Nieuw bericht via het contactformulier</strong></p>
      <ul>
        <li><strong>Naam:</strong> ${esc(name)}</li>
        <li><strong>E-mail:</strong> ${esc(email)}</li>
        <li><strong>Telefoon:</strong> ${esc(phone) || 'niet opgegeven'}</li>
        <li><strong>Voorkeursdatum:</strong> ${date ? date.split('-').reverse().join('-') : 'niet opgegeven'}</li>
      </ul>
      <p>${esc(message).replace(/\n/g, '<br/>')}</p>
      <p>Beantwoord deze mail om direct naar de klant te schrijven.</p>
    `,
  })

  if (error) {
    console.error('Contactmail mislukt:', error)
    return NextResponse.json({ error: UNAVAILABLE }, { status: 502 })
  }

  return NextResponse.json({ ok: true }, { status: 201 })
}
