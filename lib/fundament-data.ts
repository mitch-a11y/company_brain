// ============================================
// FUNDAMENT PHASE - MOCK DATA
// ============================================

import {
  DasEchteBusiness,
  ICP,
  Positionierung,
  BrandIdentity,
  Kernbotschaft,
  VisionWerte,
  CoreAngebot,
  ValueLadder,
  Pricing,
  Kanaele,
  ContentFormate,
  LeadGenerierung,
  FundamentData,
  FundamentBereichKey,
  FundamentStatus
} from './fundament-types'

// Bereich 1: Das echte Business
export const mockDasEchteBusiness: DasEchteBusiness = {
  id: 'deb-1',
  projectId: '1',
  vehikel: 'Pizzeria / Restaurant betreiben',
  echtesGeschaeft: 'Wir sind im Marketing- und Kundengewinnungs-Business. Die Pizza ist nur das Vehikel.',
  skillBedarf: 'Lokales Marketing, Google Business Optimierung, Social Media Content, Stammkunden-Bindung',
  status: 5,
  updatedAt: '2024-10-15'
}

// Bereich 2: ICP
export const mockICP: ICP = {
  id: 'icp-1',
  projectId: '1',
  personaName: 'Marco der Stammgast',
  alter: '28-45',
  beruf: 'Angestellter / junge Familie',
  einkommen: '2.500-4.500€ netto',
  herausforderung: 'Keine Zeit zum Kochen, möchte aber qualitativ gutes Essen für die Familie. Überfordert von zu vielen Optionen bei Lieferando.',
  wunsch: 'Zuverlässiges, authentisches Lieblingsrestaurant, das man kennt und vertraut. Unkomplizierte Bestellung ohne hohe Gebühren.',
  kanaele: ['Instagram', 'Google Maps', 'WhatsApp'],
  bisherVersucht: 'Verschiedene Lieferdienste, oft enttäuscht von Qualität und langen Lieferzeiten',
  warumNichtFunktioniert: 'Unpersönlich, austauschbar, keine echte Bindung zum Restaurant',
  status: 4,
  updatedAt: '2024-10-20'
}

// Bereich 3: Positionierung
export const mockPositionierung: Positionierung = {
  id: 'pos-1',
  projectId: '1',
  nische: 'Authentische italienische Küche für Familien im Münchner Westen',
  wettbewerber: [
    {
      id: 'w1',
      name: 'Vapiano',
      wasSieMachen: 'Fast-Casual italienisch, Ketten-Konzept',
      unsereDifferenzierung: 'Wir sind familiengeführt seit 1985, echte Rezepte, persönlicher Service'
    },
    {
      id: 'w2',
      name: 'Lieferando-Pizzerien',
      wasSieMachen: 'Günstig, schnell, austauschbar',
      unsereDifferenzierung: 'Premium-Qualität, eigene Lieferung, Stammkunden-Vorteile'
    }
  ],
  positionierungsStatement: 'Pizzeria Milano ist das Wohnzimmer für Münchner Familien, die echte italienische Gastfreundschaft schätzen – nicht nur Lieferung, sondern Beziehung.',
  status: 4,
  updatedAt: '2024-09-25'
}

// Bereich 4: Brand Identity
export const mockBrandIdentity: BrandIdentity = {
  id: 'brand-1',
  projectId: '1',
  toneOfVoice: {
    formalitaet: 2, // Eher locker
    serioesitaet: 3, // Ausgewogen
    energie: 4 // Eher energisch/warm
  },
  adjektive: ['Authentisch', 'Familär', 'Einladend', 'Traditionell', 'Herzlich'],
  farben: {
    primaer: '#C41E3A', // Italienisches Rot
    sekundaer: '#1E5631', // Italienisches Grün
    akzent: '#F5DEB3' // Warmes Beige
  },
  font: 'Playfair Display',
  beispielTexte: {
    vorher: 'Bestellen Sie jetzt online und erhalten Sie 10% Rabatt.',
    nachher: 'Benvenuto! Hol dir deine Lieblingspizza direkt vom Holzofen – wie bei Nonna, nur schneller. 🍕'
  },
  status: 3,
  updatedAt: '2024-10-05'
}

// Bereich 5: Kernbotschaft
export const mockKernbotschaft: Kernbotschaft = {
  id: 'kern-1',
  projectId: '1',
  hauptversprechen: 'Echte italienische Gastfreundschaft – direkt zu dir nach Hause.',
  uvp: 'Bei uns bestellst du nicht bei einer App, sondern bei einer Familie. Seit 1985 bringen wir München den Geschmack von Neapel – jetzt auch ohne Lieferando-Gebühren direkt zu dir.',
  warumWir: [
    'Familienrezepte seit 3 Generationen',
    '30% günstiger als über Lieferando',
    'Persönlicher Kontakt via WhatsApp',
    'Stammkunden-Karte mit echten Vorteilen',
    'Eigene Lieferfahrer, keine anonymen Rider'
  ],
  elevatorPitch: 'Wir sind Pizzeria Milano – seit 1985 das italienische Wohnzimmer für Münchner Familien. Während andere auf Lieferando setzen, bauen wir echte Beziehungen auf. Bestell direkt bei uns und spar 30% – plus du kennst den Namen deines Lieferfahrers.',
  status: 5,
  updatedAt: '2024-10-20'
}

// Bereich 6: Vision & Werte
export const mockVisionWerte: VisionWerte = {
  id: 'vis-1',
  projectId: '1',
  vision: 'In 5 Jahren ist Pizzeria Milano das Synonym für "italienisch essen" im Münchner Westen – mit 3 Standorten und einer treuen Community von 10.000 Stammgästen.',
  mission: 'Wir bringen echte italienische Gastfreundschaft nach München – nicht nur Essen, sondern Gefühl von Familie und Heimat.',
  werte: [
    {
      id: 'v1',
      name: 'Authentizität',
      beschreibung: 'Echte Rezepte, echte Menschen, keine Kompromisse bei Qualität'
    },
    {
      id: 'v2',
      name: 'Familie',
      beschreibung: 'Jeder Gast wird Teil unserer erweiterten Familie'
    },
    {
      id: 'v3',
      name: 'Tradition',
      beschreibung: 'Wir ehren das Erbe unserer Großeltern in jedem Gericht'
    },
    {
      id: 'v4',
      name: 'Gemeinschaft',
      beschreibung: 'Wir sind Teil der Nachbarschaft, nicht nur ein Lieferdienst'
    }
  ],
  langfristigesZiel: '3 Standorte in München, 10.000+ Stammkunden, 50% Direktbestellungen (statt Lieferplattformen)',
  status: 4,
  updatedAt: '2024-09-20'
}

// Bereich 7: Core-Angebot
export const mockCoreAngebot: CoreAngebot = {
  id: 'core-1',
  projectId: '1',
  name: 'Milano Familien-Box',
  beschreibung: 'Die perfekte Pizza-Abend-Lösung für Familien: 2 große Pizzen + 1 Kinderpizza + Tiramisu + Getränke. Alles aus dem Holzofen, fertig in 45 Minuten.',
  fuerWen: 'Familien mit Kindern im Münchner Westen, die einen entspannten Freitagabend wollen',
  problem: 'Nach einer langen Woche fehlt die Energie zum Kochen, aber Lieferando-Essen schmeckt oft lieblos',
  transformation: 'Entspannter Familienabend mit Premium-Essen, das nach Urlaub in Italien schmeckt',
  preis: 45,
  waehrung: 'EUR',
  format: 'einzel',
  status: 5,
  updatedAt: '2024-10-10'
}

// Bereich 8: Value-Ladder
export const mockValueLadder: ValueLadder = {
  id: 'vl-1',
  projectId: '1',
  stufen: [
    {
      id: 'st1',
      name: 'Kostenlose Vorspeise',
      preis: 0,
      beschreibung: 'Bruschetta gratis bei Erstbestellung über WhatsApp',
      typ: 'freebie',
      reihenfolge: 1
    },
    {
      id: 'st2',
      name: 'Einzelbestellung',
      preis: 15,
      beschreibung: 'Normale Pizza-Bestellung direkt bei uns',
      typ: 'einstieg',
      reihenfolge: 2
    },
    {
      id: 'st3',
      name: 'Milano Familien-Box',
      preis: 45,
      beschreibung: 'Familien-Komplettpaket für 4 Personen',
      typ: 'core',
      reihenfolge: 3
    },
    {
      id: 'st4',
      name: 'Stammkunden-Abo',
      preis: 99,
      beschreibung: '4x Familien-Box pro Monat + 20% Rabatt + Priority Lieferung',
      typ: 'premium',
      reihenfolge: 4
    },
    {
      id: 'st5',
      name: 'Catering & Events',
      preis: 500,
      beschreibung: 'Pizza-Party für Geburtstage, Firmenfeiern etc.',
      typ: 'vip',
      reihenfolge: 5
    }
  ],
  status: 4,
  updatedAt: '2024-10-01'
}

// Bereich 9: Pricing
export const mockPricing: Pricing = {
  id: 'price-1',
  projectId: '1',
  preismodell: 'hybrid',
  pakete: [
    {
      id: 'p1',
      name: 'Einzel',
      preis: 15,
      features: ['1 Pizza nach Wahl', 'Lieferung ab 25€', '30 Min Lieferzeit'],
      empfohlen: false
    },
    {
      id: 'p2',
      name: 'Familien-Box',
      preis: 45,
      features: ['2 große + 1 Kinderpizza', 'Tiramisu inklusive', 'Getränke dabei', 'Gratis Lieferung'],
      empfohlen: true
    },
    {
      id: 'p3',
      name: 'Stammkunden-Abo',
      preis: 99,
      features: ['4x Familien-Box/Monat', '20% Dauerrabatt', 'Priority Lieferung', 'Exklusive Specials'],
      empfohlen: false
    }
  ],
  zahlungsanbieter: 'Stripe + PayPal + Barzahlung',
  status: 3,
  updatedAt: '2024-09-28'
}

// Bereich 10: Kanäle
export const mockKanaele: Kanaele = {
  id: 'kan-1',
  projectId: '1',
  aktiveKanaele: [
    {
      id: 'k1',
      name: 'Instagram',
      prioritaet: 1,
      profilUrl: 'https://instagram.com/pizzeria.milano.muc',
      frequenz: '4-5x pro Woche',
      kanalStatus: 'aktiv'
    },
    {
      id: 'k2',
      name: 'Google Business',
      prioritaet: 1,
      profilUrl: 'https://g.page/pizzeria-milano-muc',
      frequenz: 'Täglich (Bewertungen)',
      kanalStatus: 'aktiv'
    },
    {
      id: 'k3',
      name: 'WhatsApp Business',
      prioritaet: 1,
      frequenz: 'Echtzeit-Bestellungen',
      kanalStatus: 'aktiv'
    },
    {
      id: 'k4',
      name: 'TikTok',
      prioritaet: 2,
      frequenz: '2-3x pro Woche',
      kanalStatus: 'geplant'
    },
    {
      id: 'k5',
      name: 'Facebook',
      prioritaet: 3,
      profilUrl: 'https://facebook.com/pizzeriamilanomuc',
      frequenz: '2x pro Woche',
      kanalStatus: 'aktiv'
    }
  ],
  status: 5,
  updatedAt: '2024-10-15'
}

// Bereich 11: Content-Formate
export const mockContentFormate: ContentFormate = {
  id: 'cf-1',
  projectId: '1',
  formate: [
    {
      id: 'f1',
      typ: 'Reels',
      kanal: 'Instagram',
      frequenzProWoche: 4,
      laenge: '15-30 Sekunden',
      beispiel: 'Behind-the-Scenes Pizza-Zubereitung'
    },
    {
      id: 'f2',
      typ: 'Stories',
      kanal: 'Instagram',
      frequenzProWoche: 7,
      laenge: '5-10 Sekunden',
      beispiel: 'Tagesspecial, Team, Lieferungen'
    },
    {
      id: 'f3',
      typ: 'Google Posts',
      kanal: 'Google Business',
      frequenzProWoche: 2,
      laenge: '100-150 Zeichen',
      beispiel: 'Aktionen, neue Gerichte, Events'
    },
    {
      id: 'f4',
      typ: 'TikTok Videos',
      kanal: 'TikTok',
      frequenzProWoche: 3,
      laenge: '15-60 Sekunden',
      beispiel: 'Trends, Humor, Food Porn'
    }
  ],
  status: 3,
  updatedAt: '2024-10-08'
}

// Bereich 12: Lead-Generierung
export const mockLeadGenerierung: LeadGenerierung = {
  id: 'lead-1',
  projectId: '1',
  leadMagnets: [
    {
      id: 'lm1',
      name: 'Gratis Bruschetta',
      typ: 'andere',
      beschreibung: 'Kostenlose Vorspeise bei Erstbestellung über WhatsApp',
      optInRate: 45
    },
    {
      id: 'lm2',
      name: 'Familien-Gutschein 10€',
      typ: 'andere',
      beschreibung: 'Newsletter-Anmeldung = 10€ auf erste Familien-Box',
      landingPageUrl: 'https://pizzeria-milano.de/gutschein',
      optInRate: 32
    },
    {
      id: 'lm3',
      name: 'Geheime Rezepte PDF',
      typ: 'pdf',
      beschreibung: '5 Original-Rezepte aus Neapel für Newsletter-Abonnenten',
      optInRate: 18
    }
  ],
  leadQuellen: [
    'Google Maps / Suche',
    'Instagram Discovery',
    'Empfehlungen (Stammkunden)',
    'Lokale Events',
    'WhatsApp Weiterleitung'
  ],
  status: 4,
  updatedAt: '2024-10-12'
}

// Combined Fundament Data
export const mockFundamentData: FundamentData = {
  dasEchteBusiness: mockDasEchteBusiness,
  icp: mockICP,
  positionierung: mockPositionierung,
  brandIdentity: mockBrandIdentity,
  kernbotschaft: mockKernbotschaft,
  visionWerte: mockVisionWerte,
  coreAngebot: mockCoreAngebot,
  valueLadder: mockValueLadder,
  pricing: mockPricing,
  kanaele: mockKanaele,
  contentFormate: mockContentFormate,
  leadGenerierung: mockLeadGenerierung
}

// ============================================
// TOM EIBERGER - FUNDAMENT DATA
// ============================================

export const tomDasEchteBusiness: DasEchteBusiness = {
  id: 'te-deb-1',
  projectId: '2',
  vehikel: 'Self-Mastery Coaching, Retreats auf Mallorca, Online-Programme für High Performer',
  echtesGeschaeft: 'Ich bin im Transformations-Business. Menschen kommen wegen Coaching, aber was sie wirklich brauchen ist: Emotionale Intelligenz entwickeln, aus inneren Gefängnissen ausbrechen, authentischen Selbstwert aufbauen.',
  skillBedarf: 'Tiefenpsychologie, Traumaarbeit, NLP & Hypnose, Podcast-Produktion, High-Ticket Sales, Retreat-Management',
  status: 6,
  updatedAt: '2024-11-20'
}

export const tomICP: ICP = {
  id: 'te-icp-1',
  projectId: '2',
  personaName: 'Max der High Performer',
  alter: '28-45',
  beruf: 'Unternehmer, C-Level, erfolgreicher Selbständiger',
  einkommen: '150.000€+ Jahreseinkommen',
  herausforderung: 'Hat alles erreicht, was die Gesellschaft als Erfolg definiert - und fühlt sich trotzdem leer. Das Gefühl in einem "inneren Gefängnis" zu sitzen.',
  wunsch: 'Endlich authentisch sein. Innere Ruhe und echten Selbstwert finden, der nicht von äußeren Erfolgen abhängt.',
  kanaele: ['Podcast', 'YouTube', 'LinkedIn', 'Instagram'],
  bisherVersucht: 'Business-Coaching, Mindset-Kurse, vielleicht Therapie - alles oberflächlich',
  warumNichtFunktioniert: 'Die meisten Angebote kratzen nur an der Oberfläche. Symptome statt Ursachen.',
  status: 5,
  updatedAt: '2024-11-15'
}

export const tomPositionierung: Positionierung = {
  id: 'te-pos-1',
  projectId: '2',
  nische: 'Self-Mastery & emotionale Intelligenz für männliche High Performer (DACH)',
  wettbewerber: [
    { id: 'tw1', name: 'Tony Robbins / Motivationsredner', wasSieMachen: 'Große Events, Masse statt Klasse', unsereDifferenzierung: 'Intensive 1:1 Arbeit, echte Tiefentransformation' },
    { id: 'tw2', name: 'Business Coaches', wasSieMachen: 'Fokus auf Umsatz, externe KPIs', unsereDifferenzierung: 'Innere Arbeit als Fundament für nachhaltigen Erfolg' }
  ],
  positionierungsStatement: 'Tom Eiberger ist der Self-Mastery Coach für männliche High Performer, die trotz äußerem Erfolg innerlich leer sind.',
  status: 6,
  updatedAt: '2024-10-20'
}

export const tomBrandIdentity: BrandIdentity = {
  id: 'te-brand-1',
  projectId: '2',
  toneOfVoice: { formalitaet: 2, serioesitaet: 4, energie: 3 },
  adjektive: ['Authentisch', 'Tiefgründig', 'Kraftvoll', 'Transformativ', 'Männlich'],
  farben: { primaer: '#0D1B2A', sekundaer: '#2D5A7B', akzent: '#D4A574' },
  font: 'Playfair Display + Inter',
  beispielTexte: {
    vorher: 'Werde erfolgreich mit unseren Coaching-Methoden!',
    nachher: 'Du hast alles erreicht - und fühlst dich trotzdem leer? Dann ist es Zeit, nach innen zu schauen.'
  },
  status: 5,
  updatedAt: '2024-10-25'
}

export const tomKernbotschaft: Kernbotschaft = {
  id: 'te-kern-1',
  projectId: '2',
  hauptversprechen: 'Break free from your inner prison & build real self-worth — with Self Mastery',
  uvp: 'Ich habe mit 23 Jahren 250.000€/Monat verdient, im Dubai-Penthouse gelebt - und war innerlich leer. Heute begleite ich High Performer auf ihrer eigenen Reise.',
  warumWir: [
    'Persönliche Erfahrung: Beide Seiten erlebt - Millionen UND die Leere',
    '500.000€+ in eigene Ausbildung investiert',
    '2,5 Jahre intensive Eigenarbeit',
    '41 Bewertungen, 5/5 Sterne'
  ],
  elevatorPitch: 'Ich bin Tom Eiberger. Mit 23 hatte ich alles - Millionen, Dubai-Penthouse, Status. Und war innerlich tot. Heute helfe ich High Performern aus ihrem inneren Gefängnis.',
  status: 6,
  updatedAt: '2024-11-10'
}

export const tomVisionWerte: VisionWerte = {
  id: 'te-vis-1',
  projectId: '2',
  vision: 'Eine Welt, in der Erfolg nicht an äußeren Statussymbolen gemessen wird, sondern an innerer Erfüllung.',
  mission: 'High Performer dabei begleiten, aus ihrem inneren Gefängnis auszubrechen.',
  werte: [
    { id: 'tv1', name: 'Authentizität', beschreibung: 'Öffentlich über eigene Krisen sprechen' },
    { id: 'tv2', name: 'Tiefgang', beschreibung: 'Fundamentale Transformation statt Quick Fixes' },
    { id: 'tv3', name: 'Ganzheitlichkeit', beschreibung: 'Körper, Geist, Emotionen und Spiritualität' }
  ],
  langfristigesZiel: 'House of Self-Mastery als führendes Transformationszentrum',
  status: 5,
  updatedAt: '2024-10-30'
}

export const tomCoreAngebot: CoreAngebot = {
  id: 'te-core-1',
  projectId: '2',
  name: 'Self-Mastery Intensive',
  beschreibung: 'Mehrtägiges 1:1 Intensiv-Coaching auf Mallorca im House of Self-Mastery',
  fuerWen: 'High Performer die trotz Erfolg innerlich leer sind',
  problem: 'Innere Leere trotz äußerem Erfolg',
  transformation: 'Von der inneren Leere zur echten Erfüllung',
  preis: 15000,
  waehrung: 'EUR',
  format: 'einzel',
  status: 6,
  updatedAt: '2024-11-01'
}

export const tomValueLadder: ValueLadder = {
  id: 'te-vl-1',
  projectId: '2',
  stufen: [
    { id: 'te-st1', name: 'Self-Mastery Podcast', preis: 0, beschreibung: 'Tägliche Episoden - 113+ Folgen', typ: 'freebie', reihenfolge: 1 },
    { id: 'te-st2', name: 'Breakthrough Session', preis: 0, beschreibung: 'Kostenlose Einstiegssession', typ: 'freebie', reihenfolge: 2 },
    { id: 'te-st3', name: 'Online Academy', preis: 497, beschreibung: 'Selbstlern-Kurse auf Edudip', typ: 'einstieg', reihenfolge: 3 },
    { id: 'te-st4', name: 'Self-Mastery Experience', preis: 5000, beschreibung: 'Gruppen-Retreat Mallorca', typ: 'core', reihenfolge: 4 },
    { id: 'te-st5', name: 'Self-Mastery Intensive', preis: 15000, beschreibung: '1:1 Intensiv Mallorca', typ: 'premium', reihenfolge: 5 },
    { id: 'te-st6', name: 'VIP Year', preis: 50000, beschreibung: '12-Monats Deep Transformation', typ: 'vip', reihenfolge: 6 }
  ],
  status: 5,
  updatedAt: '2024-10-15'
}

export const tomPricing: Pricing = {
  id: 'te-price-1',
  projectId: '2',
  preismodell: 'hybrid',
  pakete: [
    { id: 'te-p1', name: 'Experience', preis: 5000, features: ['Gruppen-Retreat', 'Mallorca', 'Community'], empfohlen: false },
    { id: 'te-p2', name: 'Intensive', preis: 15000, features: ['1:1 Coaching', 'Mehrere Tage', '6 Monate Support'], empfohlen: true },
    { id: 'te-p3', name: 'VIP Year', preis: 50000, features: ['12 Monate', '3x Retreats', 'Unlimitiert'], empfohlen: false }
  ],
  zahlungsanbieter: 'Stripe + Überweisung',
  status: 4,
  updatedAt: '2024-10-10'
}

export const tomKanaele: Kanaele = {
  id: 'te-kan-1',
  projectId: '2',
  aktiveKanaele: [
    { id: 'te-k1', name: 'Podcast', prioritaet: 1, frequenz: 'Täglich', kanalStatus: 'aktiv' },
    { id: 'te-k2', name: 'YouTube', prioritaet: 1, profilUrl: 'https://youtube.com/@tomeiberger', frequenz: '2-3x/Woche', kanalStatus: 'aktiv' },
    { id: 'te-k3', name: 'Instagram', prioritaet: 2, frequenz: 'Täglich', kanalStatus: 'aktiv' },
    { id: 'te-k4', name: 'LinkedIn', prioritaet: 2, frequenz: '2-3x/Woche', kanalStatus: 'aktiv' }
  ],
  status: 5,
  updatedAt: '2024-11-15'
}

export const tomContentFormate: ContentFormate = {
  id: 'te-cf-1',
  projectId: '2',
  formate: [
    { id: 'te-f1', typ: 'Podcast-Episoden', kanal: 'Podcast/YouTube', frequenzProWoche: 7, laenge: '15-45 Min' },
    { id: 'te-f2', typ: 'YouTube Long-Form', kanal: 'YouTube', frequenzProWoche: 2, laenge: '10-30 Min' },
    { id: 'te-f3', typ: 'Instagram Reels', kanal: 'Instagram', frequenzProWoche: 5, laenge: '30-90 Sek' }
  ],
  status: 4,
  updatedAt: '2024-10-20'
}

export const tomLeadGenerierung: LeadGenerierung = {
  id: 'te-lead-1',
  projectId: '2',
  leadMagnets: [
    { id: 'te-lm1', name: 'Breakthrough Session', typ: 'andere', beschreibung: 'Kostenlose 30-45 Min Session', optInRate: 35 },
    { id: 'te-lm2', name: 'Self-Mastery Podcast', typ: 'andere', beschreibung: '113+ kostenlose Episoden', optInRate: 15 }
  ],
  leadQuellen: ['Podcast-Hörer', 'YouTube', 'Instagram', 'Empfehlungen', 'Gastauftritte'],
  status: 4,
  updatedAt: '2024-11-01'
}

// ============================================
// PROJECT-AWARE HELPER FUNCTIONS
// ============================================

// Get all fundament data for a project
export function getFundamentDataByProject(projectId: string) {
  if (projectId === '2') {
    return {
      dasEchteBusiness: tomDasEchteBusiness,
      icp: tomICP,
      positionierung: tomPositionierung,
      brandIdentity: tomBrandIdentity,
      kernbotschaft: tomKernbotschaft,
      visionWerte: tomVisionWerte,
      coreAngebot: tomCoreAngebot,
      valueLadder: tomValueLadder,
      pricing: tomPricing,
      kanaele: tomKanaele,
      contentFormate: tomContentFormate,
      leadGenerierung: tomLeadGenerierung
    }
  }
  // Default: Pizzeria Milano
  return mockFundamentData
}

// Helper: Get status for a bereich (project-aware)
export function getBereichStatus(key: FundamentBereichKey, projectId: string = '1'): FundamentStatus {
  const data = getFundamentDataByProject(projectId)
  
  const statusMap: Record<FundamentBereichKey, FundamentStatus> = {
    'das-echte-business': data.dasEchteBusiness.status,
    'icp': data.icp.status,
    'positionierung': data.positionierung.status,
    'brand-identity': data.brandIdentity.status,
    'kernbotschaft': data.kernbotschaft.status,
    'vision-werte': data.visionWerte.status,
    'core-angebot': data.coreAngebot.status,
    'value-ladder': data.valueLadder.status,
    'pricing': data.pricing.status,
    'kanaele': data.kanaele.status,
    'content-formate': data.contentFormate.status,
    'lead-generierung': data.leadGenerierung.status
  }
  return statusMap[key]
}

// Helper: Calculate overall progress (project-aware)
export function getFundamentProgress(projectId: string = '1'): { completed: number; total: number; percentage: number } {
  const data = getFundamentDataByProject(projectId)
  
  const statuses = [
    data.dasEchteBusiness.status,
    data.icp.status,
    data.positionierung.status,
    data.brandIdentity.status,
    data.kernbotschaft.status,
    data.visionWerte.status,
    data.coreAngebot.status,
    data.valueLadder.status,
    data.pricing.status,
    data.kanaele.status,
    data.contentFormate.status,
    data.leadGenerierung.status
  ]
  
  const total = statuses.length
  const completed = statuses.filter(s => s >= 5).length
  const percentage = Math.round((statuses.reduce((a, b) => a + b, 0) / (total * 6)) * 100)
  
  return { completed, total, percentage }
}

// Helper: Get average status (project-aware)
export function getAverageStatus(projectId: string = '1'): number {
  const data = getFundamentDataByProject(projectId)
  
  const statuses = [
    data.dasEchteBusiness.status,
    data.icp.status,
    data.positionierung.status,
    data.brandIdentity.status,
    data.kernbotschaft.status,
    data.visionWerte.status,
    data.coreAngebot.status,
    data.valueLadder.status,
    data.pricing.status,
    data.kanaele.status,
    data.contentFormate.status,
    data.leadGenerierung.status
  ]
  return Math.round(statuses.reduce((a, b) => a + b, 0) / statuses.length * 10) / 10
}

