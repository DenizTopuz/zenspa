/**
 * Unieke paginatekst per behandeling (slug).
 * Wordt gebruikt op de detailpagina /behandelingen/[slug].
 */
export const TREATMENT_CONTENT: Record<string, { body: string }> = {

  /* ── Gezicht ─────────────────────────────────────────────────────────── */

  'basis-gezichtsbehandeling': {
    body: 'Een grondige basisverzorging die jouw huid schoon, fris en in balans brengt. Ik begin met een zorgvuldige reiniging en peeling om dode huidcellen te verwijderen, gevolgd door stomen zodat de poriën optimaal bereikbaar zijn. Daarna worden mee-eters verwijderd en de wenkbrauwen geëpileerd. Perfect als je huid een opfrisbeurt nodig heeft of als je voor het eerst een gezichtsbehandeling laat doen.',
  },

  'classic-gezichtsbehandeling': {
    body: 'Mijn meest gekozen behandeling — en dat is niet voor niets. Na een uitgebreide reiniging en peeling stoom ik de huid grondig en verwijder ik mee-eters. Eventueel epileer ik ook de bovenlip. De behandeling sluit ik af met een ontspannende massage van gezicht én decolleté. Je loopt er niet alleen stralend uit, maar ook helemaal tot rust gekomen.',
  },

  'deluxe-gezichtsbehandeling': {
    body: 'Twee uur volledig voor jezelf — dat is de Deluxe. Ik neem de tijd voor een volledige reiniging, peeling, stomen en grondig porenreinigen, wenkbrauwen epileren en eventueel de bovenlip harsen. Daarna verwennen we jouw ogen met een verkoelend oogmasker, gevolgd door een intensieve massage van gezicht én decolleté. De meest complete gezichtsbehandeling die ik aanbied.',
  },

  'tienerbehandeling': {
    body: 'Een zachte, gerichte behandeling speciaal voor jonge huid. Met een milde reiniging, voorzichtige peeling en zorgvuldig porenreinigen geef ik de huid precies wat nodig is — zonder agressieve middelen. Ideaal als eerste kennismaking met huidverzorging en een goede basis voor een gezonde huidroutine op de lange termijn.',
  },

  'microneedling': {
    body: 'Microneedling stimuleert de huid van binnenuit. Met heel fijne naaldjes worden kleine kanaaltjes aangemaakt die de productie van collageen en elastine activeren. Dit resulteert in een gladder, strakker en egaler huidoppervlak. Na een zorgvuldige reiniging voer ik de behandeling uit. Het resultaat is al na enkele weken zichtbaar en verbetert de maanden daarna nog verder.',
  },

  'galvanic-spa': {
    body: 'Een korte maar krachtige behandeling met een direct zichtbaar effect. Galvanic technologie gebruikt elektrische golven om huidverzorgingsproducten dieper in de huid te laten doordringen dan normaal mogelijk is. Zonder peeling, puur de behandeling — voor een hydraterende boost en een directe gloed die je er meteen stralend uit laat zien.',
  },

  /* ── Spa pedicure ────────────────────────────────────────────────────── */

  'pedicure': {
    body: 'Jouw voeten dragen je de hele dag — ze verdienen net zoveel aandacht als de rest van je huid. De behandeling begint met een ontspannend voetbad, gevolgd door een exfoliërende scrub om dode huidcellen te verwijderen. Nagels en huid worden zorgvuldig verzorgd, en de behandeling sluit af met een hydraterende crème voor voeten die er en aanvoelen als nieuw.',
  },

  /* ── PMU · Wenkbrauwen ───────────────────────────────────────────────── */

  'hairstroke-microblading': {
    body: 'Microblading creëert haarfijne strepen die de natuurlijke haargroei van echte wenkbrauwen imiteren. Het resultaat is verbluffend natuurlijk — alsof de wenkbrauwen er gewoon van nature bij zitten. Ideaal voor wie dunne, kale of onregelmatige wenkbrauwen heeft en een subtiel maar blijvend effect zoekt. De behandeling duurt circa 3 uur en omvat een uitgebreide intake, verdoving en gedetailleerde nazorginstructies.',
  },

  'powder-ombre-brows': {
    body: 'Powder Brows geven je wenkbrauwen een zacht, gevuld en gepigmenteerd effect — vergelijkbaar met een subtiele poedercontouring. De kleur begint licht aan de binnenkant en wordt geleidelijk donkerder naar het uiteinde; de ombre techniek. Perfect voor wie houdt van een meer make-up look die de hele dag meegaat, zonder elke ochtend een penseel in de hand te nemen.',
  },

  'combi-brows': {
    body: 'Combi Brows combineert het beste van beide technieken: haarstreken aan het begin van de wenkbrauw voor een natuurlijke look, en powder-vulling in het midden en uiteinde voor diepte en definitie. Het resultaat zijn volle, definitieve wenkbrauwen die er altijd verzorgd uitzien — de meest complete PMU-techniek voor wenkbrauwen die ik aanbied.',
  },

  'ontbrekende-stukjes': {
    body: 'Voor wenkbrauwen met kale plekken, littekens of een asymmetrie die met gewone make-up moeilijk te camoufleren is. Met gerichte pigmentatie worden de ontbrekende haarstreken aangevuld of het littekenweefsel gecamoufleerd, zodat de wenkbrauwen er egaal en natuurlijk uitzien. Ik bespreek de verwachtingen en mogelijkheden altijd uitgebreid vooraf.',
  },

  /* ── PMU · Ogen ──────────────────────────────────────────────────────── */

  'infralash-deepliner': {
    body: 'Een subtiele maar krachtige verbetering van jouw blik. De kleurlijn wordt direct langs de wimperrand aangebracht — boven, onder of beide — voor meer diepte en expressie zonder dagelijks eyeliner op te hoeven zetten. Van dichtbij bijna onzichtbaar, van wat verder weg geeft het je ogen merkbaar meer karakter.',
  },

  'deepliner-boven-en-onder': {
    body: 'De volledige permanente eyeliner: boven én onder de wimperrand gepigmenteerd voor een maximale blikintensiteit. Tijdloos, watervast en altijd op. Ideaal voor wie van een klassieke, gedefinieerde look houdt en wil dat hun ogen er altijd uitzien als op hun beste dag.',
  },

  /* ── PMU · Lippen ────────────────────────────────────────────────────── */

  'lipliner': {
    body: 'Een permanente lipliner definieert de contour van jouw mond voor een vollere en meer symmetrische uitstraling. De lijn volgt nauwkeurig de natuurlijke contour van jouw lippen en kan deze ook subtiel corrigeren of optisch vergroten. Resultaat: een gedefinieerde mond die altijd verzorgd uitziet — zonder elke dag een lippotlood nodig te hebben.',
  },

  'full-lips': {
    body: 'Full Lips is de meest uitgebreide lip PMU-behandeling: kleur van rand tot rand voor een permanent mooie, gekleurde mond. Je kiest zelf de tint — van heel naturel tot iets meer sprekend — en ik adviseer je eerlijk op basis van jouw huidskleur en wensen. Het resultaat is een mond die er altijd fris en verzorgd uitziet.',
  },

  /* ── Ontharen ────────────────────────────────────────────────────────── */

  'ontharen-1-zone': {
    body: 'Snel en professioneel één zone ontharen. Je kunt kiezen uit bovenlip, kin, kaaklijn of onderrug. Met de juiste techniek wordt elk haartype zorgvuldig en effectief verwijderd voor een glad en verzorgd resultaat.',
  },

  'bovenlip-kin': {
    body: 'De twee meest gevraagde zones in één behandeling. Bovenlip en kin worden efficiënt en nauwkeurig behandeld voor een gladde, verzorgde uitstraling die je direct zelfverzekerder laat voelen.',
  },

  'bovenlip-kin-kaaklijn': {
    body: 'De drie zones die samen het gezichtsprofiel bepalen, in één sessie behandeld. Bovenlip, kin en kaaklijn worden zorgvuldig onthaart voor een volledig gladde en schone gezichtsuitstraling.',
  },

  'extra-zone': {
    body: 'Wil je naast je geboekte behandeling nog een extra zone laten ontharen? Dat is altijd mogelijk. Bespreek dit vooraf zodat ik voldoende tijd inplan voor een zorgvuldig en compleet resultaat.',
  },
}
