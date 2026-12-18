export type Treatment = {
  name: string
  price: string
  duration: string
  results: string
  downtime: string
}

export type ServiceCategory = {
  slug: string
  title: string
  tagline: string
  description: string
  image: string
  imgPos: string
  popular: boolean
  treatments: Treatment[]
}

export const serviceCategories: ServiceCategory[] = [
  {
    slug: 'gezicht',
    title: 'Gezichtsbehandelingen',
    tagline: 'Op maat afgestemd op jouw huid en doelen',
    description:
      'Van een snelle opfrisser tot een uitgebreid huidverzorgingsritueel — elke behandeling wordt afgestemd op jouw huidtype. Ik werk met hoogwaardige producten voor een resultaat dat je écht ziet.',
    image: '/svc-gezicht.jpg',
    imgPos: '60% 35%',
    popular: true,
    treatments: [
      {
        name: 'Basis Gezichtsbehandeling',
        price: '€67,50',
        duration: '50 min',
        results: 'Gezuiverde, verzorgde huid na peeling, stomen en het verwijderen van mee-eters.',
        downtime: 'Geen downtime.',
      },
      {
        name: 'Classic Gezichtsbehandeling',
        price: '€75',
        duration: '80 min',
        results: 'Stralende huid na 1 sessie. De meest geliefde behandeling.',
        downtime: 'Geen downtime.',
      },
      {
        name: 'Deluxe Gezichtsbehandeling',
        price: '€95',
        duration: '120 min',
        results: 'De ultieme verwenning met extra masker, massage en verwennende stappen.',
        downtime: 'Geen downtime.',
      },
      {
        name: 'Microneedling',
        price: '€95',
        duration: '60 min',
        results: 'Verbeterde huidtextuur en verfijnde poriën. Optimaal na 3 sessies.',
        downtime: 'Lichte roodheid 24–48 uur na behandeling.',
      },
    ],
  },
  {
    slug: 'gezichtsmassage',
    title: 'Ontspannende gezichtsmassage',
    tagline: 'Voor doorbloeding, collageen en rust',
    description:
      'Een 30 minuten durende gezichtsmassage die de doorbloeding stimuleert, collageenproductie activeert en diepe spanning in gezicht, kaak en slaapstreek wegneemt. Je vertrekt met een zichtbare gloed.',
    image: '/gz-classic.jpg',
    imgPos: '65% 35%',
    popular: false,
    treatments: [
      {
        name: 'Ontspannende gezichtsmassage',
        price: '€35',
        duration: '30 min',
        results: 'Betere doorbloeding, gestimuleerde collageenproductie en directe ontspanning.',
        downtime: 'Geen downtime.',
      },
    ],
  },
  {
    slug: 'microneedling',
    title: 'Microneedling',
    tagline: 'Collageen stimuleren van binnenuit',
    description:
      'Een geavanceerde huidbehandeling waarbij fijne naaldjes de huid stimuleren om collageen en elastine aan te maken — voor een gladder, strakker en egaler huidoppervlak.',
    image: '/gz-microneedling.jpg',
    imgPos: '50% 40%',
    popular: false,
    treatments: [
      {
        name: 'Microneedling',
        price: '€95',
        duration: '60 min',
        results: 'Verbeterde huidtextuur en verfijnde poriën. Optimaal na 3 sessies.',
        downtime: 'Lichte roodheid 24–48 uur na behandeling.',
      },
    ],
  },
  {
    slug: 'galvanic',
    title: 'Galvanic Spa',
    tagline: 'Dieptewerking voor een directe gloed',
    description:
      'Galvanic technologie dringt dieper door dan gewone huidverzorging. Voor een hydraterende boost en een directe stralende gloed — zonder peeling.',
    image: '/gz-galvanic.jpg',
    imgPos: '50% 35%',
    popular: false,
    treatments: [
      {
        name: 'Galvanic Spa',
        price: '€45',
        duration: '30 min',
        results: 'Directe hydraterende boost en stralende huid na 1 sessie.',
        downtime: 'Geen downtime.',
      },
    ],
  },
  {
    slug: 'lichaam',
    title: 'Spa pedicure',
    tagline: 'Verzorgde voeten, van scrub tot nagels',
    description:
      'Een volledige voetverzorging met exfoliërende scrub voor zijdezachte voeten en verzorgde nagels. Een moment van rust, alleen voor jou.',
    image: '/lb-pedicure.jpg',
    imgPos: '55% 55%',
    popular: false,
    treatments: [
      {
        name: 'Spa pedicure',
        price: '€45',
        duration: 'ca. 60 min',
        results: 'Zijdezachte voeten en verzorgde nagels na 1 sessie.',
        downtime: 'Geen downtime.',
      },
    ],
  },
  {
    slug: 'pmu',
    title: 'Permanente Make-up',
    tagline: 'Tijdloos mooi, elke dag — zonder moeite',
    description:
      'Professionele pigmentatie voor wenkbrauwen, ogen en lippen. Çigdem werkt met precisie en gevoel voor jouw gezichtsvorm, zodat het resultaat er altijd natuurlijk uitziet.',
    image: '/pmu.jpg',
    imgPos: '40% 35%',
    popular: true,
    treatments: [
      {
        name: 'Hairstroke / Microblading',
        price: '€200',
        duration: '180 min',
        results: 'Ultranaturlijke wenkbrauwen haar-voor-haar.',
        downtime: 'Licht rood en gezwollen 1–3 dagen. Volledig herstel na 4–6 weken.',
      },
      {
        name: 'Powder / Ombre Brows',
        price: '€250',
        duration: '180 min',
        results: 'Zachte poederkleur voor een make-up effect dat vervloeit.',
        downtime: 'Lichte roodheid 1–2 dagen. Volledig herstel na 4–6 weken.',
      },
      {
        name: 'Combi Brows',
        price: '€270',
        duration: '210 min',
        results: 'Volle, definitieve wenkbrauwen — combinatie van hairstroke en powder.',
        downtime: 'Lichte roodheid 1–3 dagen. Volledig herstel na 4–6 weken.',
      },
      {
        name: 'Lipliner',
        price: '€275',
        duration: '150 min',
        results: 'Precieze permanente lipomlijning voor een vollere mond.',
        downtime: 'Zwelling 1–3 dagen. Volledig herstel na 4–6 weken.',
      },
      {
        name: 'Full Lips',
        price: '€350',
        duration: '180 min',
        results: 'Volledige kleurpigmentatie voor een permanent mooie mond.',
        downtime: 'Zwelling 2–4 dagen. Volledig herstel na 4–6 weken.',
      },
    ],
  },
  {
    slug: 'wimpers',
    title: 'Wimpers & Wenkbrauwen',
    tagline: 'Open blik zonder make-up',
    description:
      'Van een lashlift die je eigen wimpers omhoog tilt tot wimperextensions en wenkbrauwen epileren en verven. Voor een verzorgde, uitgestreken blik elke dag.',
    image: '/svc-gezicht.jpg',
    imgPos: '45% 35%',
    popular: false,
    treatments: [
      {
        name: 'Lashlift',
        price: '€45',
        duration: '90 min',
        results: 'Gekrulde, geverfde wimpers tot 6 weken — geen mascara nodig.',
        downtime: 'Geen downtime.',
      },
      {
        name: 'Wimperextensions',
        price: '€60',
        duration: '90 min',
        results: 'Volle, dramatische wimpers dag en nacht.',
        downtime: 'Geen downtime.',
      },
      {
        name: 'Wenkbrauwen epileren',
        price: '€20',
        duration: '15 min',
        results: 'Verzorgde, symmetrische wenkbrauwen.',
        downtime: 'Geen downtime.',
      },
    ],
  },
  {
    slug: 'ontharen',
    title: 'Ontharen',
    tagline: 'Snel, effectief en zijdezacht',
    description:
      'Professionele ontharing van gezichtszones — snel, hygiënisch en zonder gedoe. Ideaal als aanvulling op een gezichtsbehandeling of als losse sessie.',
    image: '/ontharen-1-zone.jpg',
    imgPos: '65% 54%',
    popular: false,
    treatments: [
      {
        name: '1 zone',
        price: '€5',
        duration: '10 min',
        results: 'Directe ontharing van bovenlip, kin of kaaklijn.',
        downtime: 'Lichte roodheid mogelijk. Verdwijnt binnen enkele uren.',
      },
      {
        name: 'Bovenlip + kin',
        price: '€9',
        duration: '15 min',
        results: 'Twee zones gecombineerd in één efficiënte behandeling.',
        downtime: 'Geen downtime.',
      },
      {
        name: 'Bovenlip + kin + kaaklijn',
        price: '€15',
        duration: '20 min',
        results: 'Volledige gezichtsontharing in drie zones.',
        downtime: 'Geen downtime.',
      },
    ],
  },
]

export function getServiceBySlug(slug: string): ServiceCategory | undefined {
  return serviceCategories.find((s) => s.slug === slug)
}
