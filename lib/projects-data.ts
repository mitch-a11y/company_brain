// ============================================
// MULTI-TENANT PROJECT DATA
// ============================================

import { FundamentStatus } from './fundament-types'

// Project/Client Type
export interface Project {
  id: string
  name: string
  slug: string
  logo: string
  industry: string
  description: string
  color: string // Brand color
  createdAt: string
  startDate: string
  endDate?: string
  duration: 3 | 6 | 12
  status: 'active' | 'paused' | 'completed'
}

// All Projects
export const projects: Project[] = [
  {
    id: '1',
    name: 'Pizzeria Milano',
    slug: 'pizzeria-milano',
    logo: '🍕',
    industry: 'Gastronomie',
    description: 'Authentische italienische Küche seit 1985',
    color: '#C41E3A', // Italian Red
    createdAt: '2024-07-15',
    startDate: '2024-07-15',
    endDate: '2025-01-15',
    duration: 6,
    status: 'active'
  },
  {
    id: '2',
    name: 'Tom Eiberger',
    slug: 'tom-eiberger',
    logo: '🧠',
    industry: 'Coaching & Personal Development',
    description: 'Self-Mastery Coach & Transformationsbegleiter',
    color: '#1E3A5F', // Deep Navy
    createdAt: '2024-09-01',
    startDate: '2024-09-01',
    duration: 12,
    status: 'active'
  }
]

// Get project by slug
export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find(p => p.slug === slug)
}

// Get project by ID
export function getProjectById(id: string): Project | undefined {
  return projects.find(p => p.id === id)
}

// ============================================
// TOM EIBERGER - FUNDAMENT DATA
// ============================================

export const tomEibergerFundament = {
  // Bereich 1: Das echte Business
  dasEchteBusiness: {
    id: 'te-deb-1',
    projectId: '2',
    vehikel: 'Self-Mastery Coaching, Retreats auf Mallorca, Online-Programme für High Performer',
    echtesGeschaeft: 'Ich bin im Transformations-Business. Menschen kommen wegen Coaching, aber was sie wirklich brauchen ist: Emotionale Intelligenz entwickeln, aus inneren Gefängnissen ausbrechen, authentischen Selbstwert aufbauen. Das Coaching ist nur das Vehikel – das echte Geschäft ist die fundamentale Persönlichkeitstransformation.',
    skillBedarf: 'Tiefenpsychologie, Traumaarbeit, Neurowissenschaft, NLP & Hypnose, spirituelle Begleitung, Podcast-Produktion, High-Ticket Sales, Community Building, Retreat-Management',
    status: 6 as FundamentStatus,
    updatedAt: '2024-11-20'
  },

  // Bereich 2: ICP
  icp: {
    id: 'te-icp-1',
    projectId: '2',
    personaName: 'Max der High Performer',
    alter: '28-45',
    beruf: 'Unternehmer, C-Level, erfolgreicher Selbständiger',
    einkommen: '150.000€+ Jahreseinkommen',
    herausforderung: 'Hat alles erreicht, was die Gesellschaft als Erfolg definiert - Geld, Status, materielle Güter - und fühlt sich trotzdem leer. Funktioniert nach außen perfekt, aber innerlich brodelt es. Unterdrückte Emotionen, keine echte Erfüllung, das Gefühl in einem "inneren Gefängnis" zu sitzen.',
    wunsch: 'Endlich authentisch sein können. Nicht mehr nur funktionieren, sondern wirklich leben. Innere Ruhe und echten Selbstwert finden, der nicht von äußeren Erfolgen abhängt. Die eigene emotionale Intelligenz entwickeln.',
    kanaele: ['Podcast', 'YouTube', 'LinkedIn', 'Instagram'],
    bisherVersucht: 'Business-Coaching, Mindset-Kurse, Motivationsseminare, vielleicht schon Therapie - alles oberflächlich. Hat viel Geld für "Quick Fixes" ausgegeben, die nicht nachhaltig gewirkt haben.',
    warumNichtFunktioniert: 'Die meisten Angebote kratzen nur an der Oberfläche. Sie adressieren Symptome statt Ursachen. Männer werden nicht abgeholt bei emotionalen Themen. Die tiefere Arbeit mit Trauma, unterdrückten Emotionen und authentischem Selbst wurde nie gemacht.',
    status: 5 as FundamentStatus,
    updatedAt: '2024-11-15'
  },

  // Bereich 3: Positionierung
  positionierung: {
    id: 'te-pos-1',
    projectId: '2',
    nische: 'Self-Mastery & emotionale Intelligenz für männliche High Performer im deutschsprachigen Raum (DACH)',
    wettbewerber: [
      {
        id: 'tw1',
        name: 'Tony Robbins / Motivationsredner',
        wasSieMachen: 'Große Events, Masse statt Klasse, oberflächliche "Du schaffst das!"-Motivation',
        unsereDifferenzierung: 'Intensive 1:1 Arbeit, echte Tiefentransformation, keine Show - sondern stille, kraftvolle Veränderung'
      },
      {
        id: 'tw2',
        name: 'Business Coaches',
        wasSieMachen: 'Fokus auf Umsatz, Skalierung, externe KPIs',
        unsereDifferenzierung: 'Innere Arbeit als Fundament für nachhaltigen äußeren Erfolg. Erst innen, dann außen.'
      },
      {
        id: 'tw3',
        name: 'Therapeuten / Psychologen',
        wasSieMachen: 'Pathologie-fokussiert, langsame Prozesse, oft nicht unternehmerisch denkend',
        unsereDifferenzierung: 'Verbindung von therapeutischer Tiefe mit unternehmerischem Verständnis. Schneller, intensiver, ergebnisorientiert.'
      }
    ],
    positionierungsStatement: 'Tom Eiberger ist der Self-Mastery Coach für männliche High Performer, die trotz äußerem Erfolg innerlich leer sind. Er hat selbst mit 23 alles verloren, um zu erkennen was wirklich zählt - und begleitet heute andere durch diese Transformation.',
    status: 6 as FundamentStatus,
    updatedAt: '2024-10-20'
  },

  // Bereich 4: Brand Identity
  brandIdentity: {
    id: 'te-brand-1',
    projectId: '2',
    toneOfVoice: {
      formalitaet: 2, // Eher locker, aber respektvoll
      serioesitaet: 4, // Seriös, aber nicht steif
      energie: 3 // Ruhig, kraftvoll, nicht hektisch
    },
    adjektive: ['Authentisch', 'Tiefgründig', 'Kraftvoll', 'Transformativ', 'Männlich', 'Spirituell-geerdet'],
    farben: {
      primaer: '#0D1B2A', // Deep Navy - Tiefe, Vertrauen
      sekundaer: '#2D5A7B', // Ocean Blue - Klarheit
      akzent: '#D4A574' // Warm Gold - Wärme, Wert
    },
    font: 'Playfair Display + Inter',
    beispielTexte: {
      vorher: 'Werde erfolgreich und reich mit unseren Coaching-Methoden! 6-stellig in 90 Tagen!',
      nachher: 'Du hast alles erreicht - und fühlst dich trotzdem leer? Dann ist es Zeit, nach innen zu schauen. Nicht noch ein Kurs. Sondern echte Transformation.'
    },
    status: 5 as FundamentStatus,
    updatedAt: '2024-10-25'
  },

  // Bereich 5: Kernbotschaft
  kernbotschaft: {
    id: 'te-kern-1',
    projectId: '2',
    hauptversprechen: 'Break free from your inner prison & build real self-worth — with Self Mastery',
    uvp: 'Ich habe mit 23 Jahren 250.000€ im Monat verdient, im Dubai-Penthouse gelebt - und war innerlich komplett leer. Ich musste erst alles verlieren und 2,5 Jahre durch die Dunkelheit gehen, um zu verstehen, was wirklich zählt. Heute begleite ich High Performer auf ihrer eigenen Reise von äußerem Erfolg zu innerer Erfüllung - weil ich diesen Weg selbst gegangen bin.',
    warumWir: [
      'Persönliche Erfahrung: Habe beide Seiten erlebt - Millionen UND die Leere',
      '500.000€+ in eigene Ausbildung investiert (NLP, Hypnose, Trauma, Spiritualität)',
      '2,5 Jahre intensive Eigenarbeit auf Mallorca - nicht Theorie, sondern gelebt',
      'Intensive Formate statt Massen-Coaching: Persönliche Retreats, echte 1:1 Arbeit',
      '41 Bewertungen, 5/5 Sterne - nachweisbare Transformationen',
      'Spezialisierung auf emotionale Intelligenz für Männer'
    ],
    elevatorPitch: 'Ich bin Tom Eiberger. Mit 23 hatte ich alles - Millionen, Dubai-Penthouse, Status. Und war innerlich tot. Ich habe alles aufgegeben, 2,5 Jahre auf einer Finca auf Mallorca an mir gearbeitet und über 500.000€ in meine eigene Transformation investiert. Heute helfe ich High Performern, die trotz Erfolg innerlich leer sind, aus ihrem inneren Gefängnis auszubrechen - weil ich diesen Weg selbst gegangen bin.',
    status: 6 as FundamentStatus,
    updatedAt: '2024-11-10'
  },

  // Bereich 6: Vision & Werte
  visionWerte: {
    id: 'te-vis-1',
    projectId: '2',
    vision: 'Eine Welt, in der Erfolg nicht mehr an äußeren Statussymbolen gemessen wird, sondern an innerer Erfüllung und authentischem Selbstausdruck. Wo High Performer nicht ausbrennen, sondern aufblühen.',
    mission: 'High Performer dabei begleiten, aus ihrem inneren Gefängnis auszubrechen und echten Selbstwert aufzubauen - durch tiefgreifende Transformation statt oberflächlicher Quick Fixes.',
    werte: [
      {
        id: 'tv1',
        name: 'Authentizität',
        beschreibung: 'Öffentlich über eigene Krisen und Schwächen sprechen. Keine Hochglanz-Fassade, sondern echte Transformation zeigen.'
      },
      {
        id: 'tv2',
        name: 'Tiefgang',
        beschreibung: 'Fundamentale Transformation statt oberflächlicher Lösungen. An die Wurzel gehen, nicht nur Symptome behandeln.'
      },
      {
        id: 'tv3',
        name: 'Ganzheitlichkeit',
        beschreibung: 'Integration von Körper, Geist, Emotionen und Spiritualität. Der Mensch ist mehr als nur sein Business.'
      },
      {
        id: 'tv4',
        name: 'Erfahrungsbasiert',
        beschreibung: 'Alles was ich lehre, habe ich selbst durchlebt. Keine Theorie, sondern gelebte Weisheit.'
      }
    ],
    langfristigesZiel: 'Das House of Self-Mastery auf Mallorca zum führenden Transformationszentrum im deutschsprachigen Raum ausbauen. 1000+ tiefgreifende Transformationen begleiten. Die Art wie wir über "Erfolg" denken, nachhaltig verändern.',
    status: 5 as FundamentStatus,
    updatedAt: '2024-10-30'
  },

  // Bereich 7: Core-Angebot
  coreAngebot: {
    id: 'te-core-1',
    projectId: '2',
    name: 'Self-Mastery Intensive',
    beschreibung: 'Mehrtägiges 1:1 Intensiv-Coaching auf Mallorca im House of Self-Mastery. Tiefgreifende Transformation durch persönliche Begleitung, fernab vom Alltag, in einem geschützten Rahmen.',
    fuerWen: 'High Performer und Unternehmer, die trotz äußerem Erfolg innerlich leer sind und bereit sind, tief zu gehen',
    problem: 'Innere Leere trotz äußerem Erfolg. Das Gefühl, in einem "inneren Gefängnis" zu sitzen. Funktionieren statt leben. Unterdrückte Emotionen, fehlende Authentizität.',
    transformation: 'Von der inneren Leere zur echten Erfüllung. Emotionale Blockaden auflösen, authentischen Selbstwert aufbauen, wieder wirklich leben statt nur funktionieren.',
    preis: 15000,
    waehrung: 'EUR',
    format: 'einzel' as const,
    status: 6 as FundamentStatus,
    updatedAt: '2024-11-01'
  },

  // Bereich 8: Value-Ladder
  valueLadder: {
    id: 'te-vl-1',
    projectId: '2',
    stufen: [
      {
        id: 'te-st1',
        name: 'The Self-Mastery Podcast',
        preis: 0,
        beschreibung: 'Tägliche Episoden über emotionale Intelligenz, Transformation, Authentizität. 113+ Episoden.',
        typ: 'freebie' as const,
        reihenfolge: 1
      },
      {
        id: 'te-st2',
        name: 'Breakthrough Session',
        preis: 0,
        beschreibung: 'Kostenlose Einstiegssession zum Kennenlernen und erste Klarheit gewinnen.',
        typ: 'freebie' as const,
        reihenfolge: 2
      },
      {
        id: 'te-st3',
        name: 'Online Academy',
        preis: 497,
        beschreibung: 'Selbstlern-Kurse zu Self-Mastery Grundlagen auf der Edudip-Plattform.',
        typ: 'einstieg' as const,
        reihenfolge: 3
      },
      {
        id: 'te-st4',
        name: 'Sharing Rooms',
        preis: 997,
        beschreibung: 'Gruppen-Format für Community und gegenseitige Unterstützung.',
        typ: 'einstieg' as const,
        reihenfolge: 4
      },
      {
        id: 'te-st5',
        name: 'Self-Mastery Experience',
        preis: 5000,
        beschreibung: 'Mehrtägiges Gruppen-Retreat auf Mallorca mit intensiver Transformationsarbeit.',
        typ: 'core' as const,
        reihenfolge: 5
      },
      {
        id: 'te-st6',
        name: 'Self-Mastery Intensive',
        preis: 15000,
        beschreibung: '1:1 Intensiv-Coaching auf Mallorca. Persönliche Begleitung, maximale Tiefe.',
        typ: 'premium' as const,
        reihenfolge: 6
      },
      {
        id: 'te-st7',
        name: 'VIP Year',
        preis: 50000,
        beschreibung: '12-Monats-Begleitung mit mehreren Retreats, unlimitiertem Zugang und Deep Transformation.',
        typ: 'vip' as const,
        reihenfolge: 7
      }
    ],
    status: 5 as FundamentStatus,
    updatedAt: '2024-10-15'
  },

  // Bereich 9: Pricing
  pricing: {
    id: 'te-price-1',
    projectId: '2',
    preismodell: 'hybrid' as const,
    pakete: [
      {
        id: 'te-p1',
        name: 'Experience',
        preis: 5000,
        features: [
          'Mehrtägiges Gruppen-Retreat',
          'House of Self-Mastery, Mallorca',
          'Vollpension inklusive',
          'Gruppen-Transformationsarbeit',
          'Community-Zugang'
        ],
        empfohlen: false
      },
      {
        id: 'te-p2',
        name: 'Intensive',
        preis: 15000,
        features: [
          '1:1 Intensiv-Coaching',
          'Mehrere Tage auf Mallorca',
          'Volle persönliche Begleitung',
          'Follow-Up Sessions',
          '6 Monate Support',
          'Alle Online-Programme inklusive'
        ],
        empfohlen: true
      },
      {
        id: 'te-p3',
        name: 'VIP Year',
        preis: 50000,
        features: [
          '12 Monate Begleitung',
          '3x Intensiv-Retreats',
          'Unlimitierter Zugang',
          'Priority Support',
          'Persönliche Hotline',
          'Exklusive Mastermind'
        ],
        empfohlen: false
      }
    ],
    zahlungsanbieter: 'Stripe + Überweisung + Ratenzahlung möglich',
    status: 4 as FundamentStatus,
    updatedAt: '2024-10-10'
  },

  // Bereich 10: Kanäle
  kanaele: {
    id: 'te-kan-1',
    projectId: '2',
    aktiveKanaele: [
      {
        id: 'te-k1',
        name: 'Podcast',
        prioritaet: 1 as const,
        profilUrl: 'https://podcasts.apple.com/de/podcast/the-self-mastery-podcast',
        frequenz: 'Täglich',
        kanalStatus: 'aktiv' as const
      },
      {
        id: 'te-k2',
        name: 'YouTube',
        prioritaet: 1 as const,
        profilUrl: 'https://youtube.com/@tomeiberger',
        frequenz: '2-3x pro Woche',
        kanalStatus: 'aktiv' as const
      },
      {
        id: 'te-k3',
        name: 'Instagram',
        prioritaet: 2 as const,
        profilUrl: 'https://instagram.com/tom_eiberger_official',
        frequenz: 'Täglich Stories, 3x Posts/Woche',
        kanalStatus: 'aktiv' as const
      },
      {
        id: 'te-k4',
        name: 'LinkedIn',
        prioritaet: 2 as const,
        profilUrl: 'https://linkedin.com/in/tomeiberger',
        frequenz: '2-3x pro Woche',
        kanalStatus: 'aktiv' as const
      },
      {
        id: 'te-k5',
        name: 'E-Mail Newsletter',
        prioritaet: 2 as const,
        frequenz: '1x pro Woche',
        kanalStatus: 'geplant' as const
      }
    ],
    status: 5 as FundamentStatus,
    updatedAt: '2024-11-15'
  },

  // Bereich 11: Content-Formate
  contentFormate: {
    id: 'te-cf-1',
    projectId: '2',
    formate: [
      {
        id: 'te-f1',
        typ: 'Podcast-Episoden',
        kanal: 'Podcast / YouTube',
        frequenzProWoche: 7,
        laenge: '15-45 Minuten',
        beispiel: 'Solo-Episoden über Self-Mastery Themen, Interviews mit Veit Voss'
      },
      {
        id: 'te-f2',
        typ: 'YouTube Long-Form',
        kanal: 'YouTube',
        frequenzProWoche: 2,
        laenge: '10-30 Minuten',
        beispiel: 'Transformations-Stories, Deep Dives in Themen'
      },
      {
        id: 'te-f3',
        typ: 'Instagram Reels',
        kanal: 'Instagram',
        frequenzProWoche: 5,
        laenge: '30-90 Sekunden',
        beispiel: 'Kurze Insights, Quotes, Behind-the-Scenes Mallorca'
      },
      {
        id: 'te-f4',
        typ: 'LinkedIn Artikel',
        kanal: 'LinkedIn',
        frequenzProWoche: 2,
        laenge: '500-1000 Wörter',
        beispiel: 'Tiefere Reflexionen, Business + Transformation'
      },
      {
        id: 'te-f5',
        typ: 'Live Coaching',
        kanal: 'Zoom / Edudip',
        frequenzProWoche: 1,
        laenge: '60-90 Minuten',
        beispiel: 'Webinare, Q&A Sessions, Sharing Rooms'
      }
    ],
    status: 4 as FundamentStatus,
    updatedAt: '2024-10-20'
  },

  // Bereich 12: Lead-Generierung
  leadGenerierung: {
    id: 'te-lead-1',
    projectId: '2',
    leadMagnets: [
      {
        id: 'te-lm1',
        name: 'Kostenlose Breakthrough Session',
        typ: 'andere' as const,
        beschreibung: '30-45 Min persönliches Gespräch zum Kennenlernen und erste Klarheit',
        landingPageUrl: 'https://tom-eiberger.com/breakthrough',
        optInRate: 35
      },
      {
        id: 'te-lm2',
        name: 'The Self-Mastery Podcast',
        typ: 'andere' as const,
        beschreibung: '113+ kostenlose Episoden als Vertrauensaufbau und Expertise-Beweis',
        optInRate: 15
      },
      {
        id: 'te-lm3',
        name: 'Self-Mastery Framework PDF',
        typ: 'pdf' as const,
        beschreibung: 'Die 3-Stufen-Methode: Erkennen → Auflösen → Integrieren',
        optInRate: 28
      }
    ],
    leadQuellen: [
      'Podcast-Hörer (organisch)',
      'YouTube-Zuschauer',
      'Instagram Discovery',
      'LinkedIn Content',
      'Empfehlungen von Klienten',
      'Gastauftritte (z.B. INSIDE Podcast mit Veit Voss)',
      'Google Suche "Self Mastery Coach"'
    ],
    status: 4 as FundamentStatus,
    updatedAt: '2024-11-01'
  }
}

// ============================================
// NOTIZEN-SYSTEM
// ============================================

export interface Note {
  id: string
  projectId: string
  title: string
  content: string
  source: 'manual' | 'agent' | 'import'
  sourceDetail?: string // z.B. "WhatsApp", "Meeting 15.11.", "Google Doc Import"
  tags: string[]
  suggestedCategory?: string // Agent-Vorschlag für Kategorie
  status: 'new' | 'processed' | 'archived'
  createdAt: string
  updatedAt: string
}

export const mockNotes: Note[] = [
  // Tom Eiberger Notizen
  {
    id: 'note-te-1',
    projectId: '2',
    title: 'YouTube SEO Konzepte',
    content: `Konzept 1: Der Viral-Hit (Thema: Leere & Erfolg)
Ziel: Den "Dubai-Traum" zerstören und die Leute abholen, die merken, dass Geld nicht glücklich macht.
- Video-Titel: Ich verdiente 250.000€/Monat und war depressiv (Die Dubai-Lüge)
- Alternative: Warum ich meine Millionen-Firma geschlossen habe
- Thumbnail-Bild: Links (Grau/Trist): Tom im Anzug/Rolex vor dem Burj Khalifa (unglücklich schauend). Rechts (Hell/Natur): Tom im T-Shirt auf der Finca in Mallorca (friedlich/lachend). Text im Bild: „Ich fühlte NICHTS."

Konzept 2: Der Traffic-Magnet (Thema: Dopamin / ADHS / Sucht)
Ziel: High Performer ansprechen, die "süchtig" nach Erfolg sind (Neuro-Wissenschafts-Angle).`,
    source: 'import',
    sourceDetail: 'Google Doc Import',
    tags: ['youtube', 'content', 'video-konzepte'],
    suggestedCategory: 'content-formate',
    status: 'new',
    createdAt: '2024-11-20T10:00:00',
    updatedAt: '2024-11-20T10:00:00'
  },
  {
    id: 'note-te-2',
    projectId: '2',
    title: 'Roadmap & 180 Tage Plan',
    content: `180 Tage Plan für Tom Eiberger:
- Phase 1 (Tag 1-60): Content Foundation
  - Täglicher Podcast weiter
  - YouTube auf 2x/Woche hochfahren
  - Viral Hooks testen
  
- Phase 2 (Tag 61-120): Funnel Optimierung
  - Neue Breakthrough Session Page
  - E-Mail Automation aufsetzen
  - Testimonial Videos sammeln
  
- Phase 3 (Tag 121-180): Skalierung
  - Paid Ads testen
  - Neues Retreat Format
  - Team erweitern`,
    source: 'import',
    sourceDetail: 'Google Doc Import',
    tags: ['roadmap', 'strategie', '180-tage'],
    suggestedCategory: undefined, // Eigener Bereich?
    status: 'new',
    createdAt: '2024-11-20T10:05:00',
    updatedAt: '2024-11-20T10:05:00'
  },
  {
    id: 'note-te-3',
    projectId: '2',
    title: 'Erfolgreiche Videos in der Nische',
    content: `Recherche erfolgreicher Videos:
- https://www.youtube.com/watch?v=Hgw9QEByISc
- https://www.youtube.com/watch?v=T64DQziW0CY
- https://www.youtube.com/watch?v=biTR3aOm6-0

Analyse: Was macht diese Videos erfolgreich?
→ Persönliche Story
→ Kontrast (Vorher/Nachher)
→ Emotionale Trigger im Thumbnail
→ Polarisierende Titel`,
    source: 'import',
    sourceDetail: 'Google Doc Import',
    tags: ['youtube', 'recherche', 'wettbewerber'],
    suggestedCategory: 'content-formate',
    status: 'new',
    createdAt: '2024-11-20T10:10:00',
    updatedAt: '2024-11-20T10:10:00'
  },
  // Pizzeria Milano Notizen
  {
    id: 'note-pm-1',
    projectId: '1',
    title: 'Zweiter Standort Schwabing',
    content: `Lars plant Expansion:
- Zweiter Standort in Schwabing geplant
- Budget kann auf 2.500€/Monat erhöht werden
- Marketing für beide Standorte zusammen`,
    source: 'agent',
    sourceDetail: 'WhatsApp Chat',
    tags: ['expansion', 'budget'],
    suggestedCategory: 'icp',
    status: 'processed',
    createdAt: '2024-11-20T14:23:00',
    updatedAt: '2024-11-20T14:30:00'
  }
]

// Helper functions
export function getNotesByProject(projectId: string): Note[] {
  return mockNotes.filter(n => n.projectId === projectId)
}

export function getUnprocessedNotes(projectId: string): Note[] {
  return mockNotes.filter(n => n.projectId === projectId && n.status === 'new')
}

export function getNotesByTag(projectId: string, tag: string): Note[] {
  return mockNotes.filter(n => n.projectId === projectId && n.tags.includes(tag))
}

