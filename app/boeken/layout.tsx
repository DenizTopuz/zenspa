import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Afspraak maken — Zen Spa',
  description: 'Vraag eenvoudig online een afspraak aan bij Zen Spa in Almere Buiten.',
}

export default function BoekenLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
