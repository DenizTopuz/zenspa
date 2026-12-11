/**
 * Eén bron voor de openingstijden van Zen Spa.
 * Wordt gebruikt door de beschikbaarheids-API's én de teksten op de site.
 */

export type Window = { openH: number; openM: number; closeH: number; closeM: number }

// Ma: 09:30–21:00 | Di: 09:00–14:30 | Vr: 09:00–14:30
export const SCHEDULE: Record<number, Window[]> = {
  1: [{ openH: 9, openM: 30, closeH: 21, closeM: 0 }],  // Maandag
  2: [{ openH: 9, openM: 0,  closeH: 14, closeM: 30 }], // Dinsdag
  5: [{ openH: 9, openM: 0,  closeH: 14, closeM: 30 }], // Vrijdag
}

/** Dagen (0 = zondag) waarop online geboekt kan worden */
export const BUSINESS_DAYS = new Set(Object.keys(SCHEDULE).map(Number))

/** Weergaveregels voor footer, contact en CTA's */
export const OPENING_HOURS_LINES = [
  { days: 'Ma', hours: '09:30–21:00' },
  { days: 'Di, Vr', hours: '09:00–14:30' },
] as const

export const OPENING_HOURS_SHORT = OPENING_HOURS_LINES.map(l => `${l.days} ${l.hours}`).join(' · ')
