'use client'

import { useState } from 'react'
import Link from 'next/link'

const SRC = 'https://www.google.com/maps?q=Kretastraat+77,+1339+VT+Almere&z=16&output=embed'

/** Google Maps laadt pas na een klik, zodat er zonder toestemming niets naar Google gaat. */
export function ClickMap() {
  const [show, setShow] = useState(false)

  return (
    <section className="h-[440px] bg-secondary/40" aria-label="Locatie op de kaart">
      {show ? (
        <iframe
          src={SRC}
          width="100%"
          height="100%"
          style={{ border: 0, display: 'block' }}
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
          title="Locatie Zen Spa Almere"
        />
      ) : (
        <div className="mx-auto flex h-full max-w-[520px] flex-col items-center justify-center px-6 text-center">
          <p className="font-heading text-[30px] leading-tight tracking-tight md:text-[38px]">Kretastraat 77, Almere Buiten</p>
          <p className="mt-2 text-[16px] text-muted-foreground">Ingang tuinzijde, via de steeg</p>
          <button
            type="button"
            onClick={() => setShow(true)}
            className="mt-7 rounded-full bg-accent px-8 py-3.5 text-[16px] font-medium text-white transition-colors hover:bg-accent/85"
          >
            Kaart tonen
          </button>
          <p className="mt-5 text-[13px] leading-[1.7] text-muted-foreground">
            Bij het tonen van de kaart ontvangt Google gegevens zoals je IP-adres. Lees het{' '}
            <Link href="/privacybeleid" className="underline underline-offset-2">privacybeleid</Link>.
          </p>
        </div>
      )}
    </section>
  )
}
