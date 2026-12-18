export type Treatment = {
  name: string
  slug: string
  /** Display string, e.g. "50 min" or "ca. 60 min" */
  duration?: string
  /** Actual treatment time in minutes — used for scheduling */
  durationMinutes: number
  /** Time reserved before the treatment starts (client intake, prep) */
  prepMinutes: number
  /** Cleanup/notes time after the treatment ends */
  bufferMinutes: number
  /** Whether clients can book this online; false for add-ons */
  bookable: boolean
  price: string
  description: string
  tag?: string
  image?: string
  objectPosition?: string
  category?: string
  /** Overschrijft de standaard 'Aanbevolen frequentie' van de categorie */
  frequency?: string
  /** Overschrijft de standaard voordelen van de categorie */
  benefit?: string
}

export type Group = {
  subtitle?: string
  items: Treatment[]
}

export type TabData = {
  groups: Group[]
  footerNote?: string
}

export type TabKey = 'gezicht' | 'lichaam' | 'pmu' | 'ontharen' | 'wimpers'

export const DATA: Record<TabKey, TabData> = {
  gezicht: {
    groups: [{
      items: [
        { name: 'Basis Gezichtsbehandeling',   slug: 'basis-gezichtsbehandeling',   duration: '50 min',  durationMinutes: 50,  prepMinutes: 10, bufferMinutes: 10, bookable: true, price: '€67,50', image: '/gz-basis.jpg',         objectPosition: 'center',     category: 'Gezicht', description: 'Reiniging en peeling, gevolgd door stomen, het verwijderen van mee-eters en het epileren van de wenkbrauwen.' },
        { name: 'Classic Gezichtsbehandeling', slug: 'classic-gezichtsbehandeling', duration: '80 min',  durationMinutes: 80,  prepMinutes: 10, bufferMinutes: 10, bookable: true, price: '€75',    image: '/gz-classic.jpg',       objectPosition: '65% 35%',   category: 'Gezicht', description: 'Reiniging en peeling, gevolgd door stomen, mee-eters verwijderen, eventueel bovenlip harsen en een massage van gezicht en decolleté.', tag: 'Meest geliefd' },
        { name: 'Deluxe Gezichtsbehandeling',  slug: 'deluxe-gezichtsbehandeling',  duration: '120 min', durationMinutes: 120, prepMinutes: 10, bufferMinutes: 15, bookable: true, price: '€95',    image: '/gz-deluxe.jpg',        objectPosition: 'center',     category: 'Gezicht', description: 'Reiniging en peeling, gevolgd door stomen, mee-eters verwijderen, wenkbrauwen epileren, eventueel bovenlip harsen, een oogmasker en een massage van gezicht en decolleté.' },
        { name: 'Tienerbehandeling',           slug: 'tienerbehandeling',           duration: '50 min',  durationMinutes: 50,  prepMinutes: 10, bufferMinutes: 10, bookable: true, price: '€50',    image: '/gz-tiener.jpg',        objectPosition: '50% 30%',   category: 'Gezicht', description: 'Reiniging en peeling, gevolgd door stomen en het verwijderen van mee-eters. Milde verzorging voor jonge huid.' },
        { name: 'Microneedling',               slug: 'microneedling',               duration: '60 min',  durationMinutes: 60,  prepMinutes: 10, bufferMinutes: 15, bookable: true, price: '€95',    image: '/gz-microneedling.jpg', objectPosition: '70% center', category: 'Gezicht', description: 'Reiniging (zonder peeling), gevolgd door microneedling. Stimuleert huidvernieuwing en collageenproductie.', tag: 'Nieuw' },
        { name: 'Galvanic Spa',                slug: 'galvanic-spa',                duration: '30 min',  durationMinutes: 30,  prepMinutes: 5,  bufferMinutes: 10, bookable: true, price: '€45',    image: '/gz-galvanic.jpg',      objectPosition: '60% 35%',   category: 'Gezicht', description: 'Zonder peeling: alleen de galvanic-behandeling voor diepgaande productopname en een direct zichtbare huidgloed.' },
        { name: 'Ontspannende gezichtsmassage', slug: 'ontspannende-gezichtsmassage', duration: '30 min',  durationMinutes: 30,  prepMinutes: 5,  bufferMinutes: 10, bookable: true, price: '€35',    image: '/gz-classic.jpg',       objectPosition: '65% 35%',   category: 'Gezicht', description: 'Een ontspannende massage van gezicht, kaak en slaapstreek. Verbetert de doorbloeding, stimuleert collageenproductie en geeft direct een stralende huid.' },
      ]
    }]
  },
  lichaam: {
    groups: [{
      items: [
        { name: 'Spa pedicure',              slug: 'pedicure',       duration: 'ca. 60 min', durationMinutes: 60, prepMinutes: 10, bufferMinutes: 10, bookable: true, price: '€45', image: '/lb-pedicure.jpg', objectPosition: '55% 55%', category: 'Spa pedicure', description: 'Volledige voetverzorging met exfoliërende scrub voor zijdezachte voeten en verzorgde nagels.', tag: 'Meest geliefd' },
      ]
    }]
  },
  pmu: {
    groups: [
      {
        subtitle: 'Wenkbrauwen',
        items: [
          { name: 'Hairstroke / Microblading',                slug: 'hairstroke-microblading',  durationMinutes: 180, prepMinutes: 15, bufferMinutes: 20, bookable: true, price: '€200',       image: '/pmu-hairstroke.jpg',  objectPosition: 'center',   category: 'Permanente Make-up', frequency: '1 tot 2 jaar', benefit: 'Mooie wenkbrauwen die je niet hoeft bij te tekenen', description: 'Haar-voor-haar techniek voor ultranatuurlijke, goed gevulde wenkbrauwen.' },
          { name: 'Powder / Ombre Brows',                     slug: 'powder-ombre-brows',       durationMinutes: 180, prepMinutes: 15, bufferMinutes: 20, bookable: true, price: '€250',       image: '/pmu-ombre-brows.jpg', objectPosition: 'center',   category: 'Permanente Make-up', frequency: '1 tot 2 jaar', benefit: 'Mooie wenkbrauwen die je niet hoeft bij te tekenen', description: 'Zachte poederkleur die vervaagt van licht naar donker voor een make-up effect.' },
          { name: 'Combi Brows',                              slug: 'combi-brows',              durationMinutes: 210, prepMinutes: 15, bufferMinutes: 20, bookable: true, price: '€270',       image: '/pmu-combi.jpg',       objectPosition: '55% 35%',  category: 'Permanente Make-up', frequency: '1 tot 2 jaar', benefit: 'Mooie wenkbrauwen die je niet hoeft bij te tekenen', description: 'Combinatie van hairstroke en powder voor volle, definitieve wenkbrauwen.', tag: 'Meest geliefd' },
          { name: 'Ontbrekende stukjes / littekens opvullen', slug: 'ontbrekende-stukjes',      durationMinutes: 90,  prepMinutes: 15, bufferMinutes: 15, bookable: true, price: 'Vanaf €100', image: '/pmu-hairstroke.jpg',  objectPosition: 'center',   category: 'Permanente Make-up', frequency: '1 tot 2 jaar', benefit: 'Mooie wenkbrauwen die je niet hoeft bij te tekenen', description: 'Correctie en camouflage van kale plekken, asymmetrie of littekens.' },
        ]
      },
      {
        subtitle: 'Ogen',
        items: [
          { name: 'Infralash / Deepliner (boven of onder)', slug: 'infralash-deepliner',      durationMinutes: 120, prepMinutes: 15, bufferMinutes: 15, bookable: true, price: '€150', image: '/pmu-eyeliner.jpg', objectPosition: 'center',  category: 'Permanente Make-up', description: 'Subtiele kleurlijn langs de wimperrand voor meer diepte en expressie.' },
          { name: 'Deepliner (boven én onder)',             slug: 'deepliner-boven-en-onder', durationMinutes: 150, prepMinutes: 15, bufferMinutes: 20, bookable: true, price: '€220', image: '/pmu-eyeliner.jpg', objectPosition: 'center',  category: 'Permanente Make-up', description: 'Volledige permanente eyeliner voor een intensere, tijdloze blik.' },
        ]
      },
      {
        subtitle: 'Lippen',
        items: [
          { name: 'Lipliner',  slug: 'lipliner',  durationMinutes: 150, prepMinutes: 15, bufferMinutes: 20, bookable: true, price: '€275', image: '/pmu-lipliner.jpg',   objectPosition: '45% 40%', category: 'Permanente Make-up', description: 'Precieze permanente lipomlijning voor een vollere, symmetrische mond.' },
          { name: 'Full Lips', slug: 'full-lips', durationMinutes: 180, prepMinutes: 15, bufferMinutes: 20, bookable: true, price: '€350', image: '/pmu-full-lips.jpg',  objectPosition: '55% 55%', category: 'Permanente Make-up', description: 'Volledige kleurpigmentatie van lip tot lip voor een permanent mooie mond.' },
        ]
      }
    ]
  },
  wimpers: {
    groups: [{
      items: [
        { name: 'Lashlift',                                      slug: 'lashlift',                           duration: '90 min',  durationMinutes: 90,  prepMinutes: 10, bufferMinutes: 10, bookable: true,  price: '€45',       image: '/lashlift.jpg',                        objectPosition: '46% 48%', category: 'Wimpers & Wenkbrauwen', description: 'Een permanente wimperkrul die je eigen wimpers omhoog tilt en verft. Tot zes weken grote, open ogen zonder mascara.', tag: 'Populair' },
        { name: 'Wimperextensions',                              slug: 'wimperextensions',                   duration: '90 min',  durationMinutes: 90,  prepMinutes: 10, bufferMinutes: 10, bookable: true,  price: '€60',       image: '/wimperextensions.jpg',                objectPosition: '49% 55%', category: 'Wimpers & Wenkbrauwen', description: 'Individuele extensions haar voor haar aangebracht op je eigen wimpers voor een volle, dramatische blik.' },
        { name: 'Opvullen wimpers',                              slug: 'opvullen-wimpers',                   duration: '60 min',  durationMinutes: 60,  prepMinutes: 5,  bufferMinutes: 10, bookable: true,  price: 'Vanaf €35', image: '/opvullen-wimpers.jpg',                objectPosition: '43% 58%', category: 'Wimpers & Wenkbrauwen', description: 'Tussentijdse bijvulling van je wimperextensions om ze vol en fris te houden.' },
        { name: 'Wenkbrauwen epileren',                          slug: 'wenkbrauwen-epileren',               duration: '15 min',  durationMinutes: 15,  prepMinutes: 5,  bufferMinutes: 5,  bookable: true,  price: '€20',       image: '/wenkbrauwen-epileren.jpg',            objectPosition: '66% 40%', category: 'Wimpers & Wenkbrauwen', description: 'Professioneel epileren van de wenkbrauwen voor een verzorgde, symmetrische boog. Indien gewenst ook met touwtje.' },
        { name: 'Wenkbrauwen epileren en verven',                slug: 'wenkbrauwen-epileren-verven',        duration: '25 min',  durationMinutes: 25,  prepMinutes: 5,  bufferMinutes: 5,  bookable: true,  price: '€30',       image: '/wenkbrauwen-epileren-verven.jpg',     objectPosition: '35% 36%', category: 'Wimpers & Wenkbrauwen', description: 'Epileren én verven gecombineerd voor perfect gevormde en donkere wenkbrauwen in één sessie.' },
        { name: 'Wimpers verven',                                slug: 'wimpers-verven',                     duration: '15 min',  durationMinutes: 15,  prepMinutes: 5,  bufferMinutes: 5,  bookable: true,  price: '€15',       image: '/wimpers-verven.jpg',                  objectPosition: '68% 48%', category: 'Wimpers & Wenkbrauwen', description: 'Donkere, opvallende wimpers zonder mascara. Perfect voor wie moeiteloos de deur uitwil.' },
        { name: 'Wimpers én wenkbrauwen verven',                 slug: 'wimpers-wenkbrauwen-verven',         duration: '20 min',  durationMinutes: 20,  prepMinutes: 5,  bufferMinutes: 5,  bookable: true,  price: '€25',       image: '/wimpers-wenkbrauwen-verven.jpg',      objectPosition: '38% 46%', category: 'Wimpers & Wenkbrauwen', description: 'Wimpers en wenkbrauwen tegelijk verven voor een compleet verzorgde, aangezette blik zonder make-up.' },
        { name: 'Wimpers of wenkbrauwen verven (toeslag)',       slug: 'wimpers-verven-bij-behandeling',     duration: '10 min',  durationMinutes: 10,  prepMinutes: 0,  bufferMinutes: 0,  bookable: false, price: '€10',       image: '/wimpers-verven-bij-behandeling.jpg',  objectPosition: '46% 53%', category: 'Wimpers & Wenkbrauwen', description: 'Voordelige toeslag bij een gezichtsbehandeling om je wimpers of wenkbrauwen extra in de verf te zetten.' },
      ]
    }]
  },
  ontharen: {
    groups: [{
      items: [
        { name: '1 zone',                     slug: 'ontharen-1-zone',        durationMinutes: 10, prepMinutes: 5, bufferMinutes: 5, bookable: true,  price: '€5',  image: '/ontharen-1-zone.jpg',       objectPosition: '65% 54%', category: 'Ontharen', description: 'Bovenlip, kin of kaaklijn.' },
        { name: 'Bovenlip + kin',             slug: 'bovenlip-kin',           durationMinutes: 15, prepMinutes: 5, bufferMinutes: 5, bookable: true,  price: '€9',  image: '/bovenlip-kin.jpg',          objectPosition: '63% 50%', category: 'Ontharen', description: 'Twee zones gecombineerd in één efficiënte behandeling.' },
        { name: 'Bovenlip + kin + kaaklijn', slug: 'bovenlip-kin-kaaklijn', durationMinutes: 20, prepMinutes: 5, bufferMinutes: 5, bookable: true,  price: '€15', image: '/bovenlip-kin-kaaklijn.jpg', objectPosition: '51% 47%', category: 'Ontharen', description: 'Drie zones in één sessie voor volledige gezichtsontharing.' },
        { name: 'Extra zone (toeslag)',     slug: 'extra-zone',           durationMinutes: 10, prepMinutes: 0, bufferMinutes: 5, bookable: false, price: '+€5', image: '/extra-zone.jpg',            objectPosition: '50% 50%', category: 'Ontharen', description: 'Voeg een extra zone toe aan je bestaande behandeling.' },
      ]
    }]
  },
}

export function getAllTreatments(): Treatment[] {
  return Object.values(DATA).flatMap(tab =>
    tab.groups.flatMap(g => g.items)
  )
}

export function getBookableTreatments(): Treatment[] {
  return getAllTreatments().filter(t => t.bookable)
}

export function getTreatmentBySlug(slug: string): Treatment | undefined {
  return getAllTreatments().find(t => t.slug === slug)
}

/** Link naar het categorieblok op het overzicht */
export function getOverviewHref(slug: string): string {
  const key = (Object.keys(DATA) as TabKey[]).find((k) =>
    DATA[k].groups.some((g) => g.items.some((t) => t.slug === slug)),
  )
  return key ? `/behandelingen#${key}` : '/behandelingen'
}

/** Total slot length in minutes = prep + treatment + buffer */
export function getTotalSlotMinutes(t: Treatment): number {
  return t.prepMinutes + t.durationMinutes + t.bufferMinutes
}

export function getRelatedTreatments(slug: string, limit = 4): Treatment[] {
  const all = getAllTreatments()
  const current = all.find(t => t.slug === slug)
  const sameCategory = all.filter(t => t.slug !== slug && t.category === current?.category)
  return (sameCategory.length >= limit ? sameCategory : all.filter(t => t.slug !== slug)).slice(0, limit)
}
