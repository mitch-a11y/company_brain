// ============================================
// FUNDAMENT PHASE - TYPE DEFINITIONS
// ============================================

// Status-System (1-6)
export type FundamentStatus = 1 | 2 | 3 | 4 | 5 | 6

export const statusConfig: Record<FundamentStatus, { 
  label: string
  color: string
  bgColor: string
  description: string 
}> = {
  1: { 
    label: 'Noch nicht angegangen', 
    color: '#9CA3AF', 
    bgColor: 'bg-gray-400',
    description: 'Bereich identifiziert, keine Aktivität' 
  },
  2: { 
    label: 'In Planung', 
    color: '#3B82F6', 
    bgColor: 'bg-blue-500',
    description: 'Wird konzipiert' 
  },
  3: { 
    label: 'In Umsetzung', 
    color: '#F59E0B', 
    bgColor: 'bg-amber-500',
    description: 'Aktive Implementierung' 
  },
  4: { 
    label: 'Testing', 
    color: '#8B5CF6', 
    bgColor: 'bg-purple-500',
    description: 'Erste Version live, wird optimiert' 
  },
  5: { 
    label: 'Erste Ergebnisse', 
    color: '#10B981', 
    bgColor: 'bg-emerald-500',
    description: 'Positive Ergebnisse sichtbar' 
  },
  6: { 
    label: 'Läuft', 
    color: '#059669', 
    bgColor: 'bg-green-600',
    description: 'System etabliert' 
  }
}

// Bereich 1: Das echte Business
export interface DasEchteBusiness {
  id: string
  projectId: string
  vehikel: string
  echtesGeschaeft: string
  skillBedarf: string
  status: FundamentStatus
  updatedAt: string
}

// Bereich 2: Idealer Kunde (ICP)
export interface ICP {
  id: string
  projectId: string
  personaName: string
  alter: string
  beruf: string
  einkommen: string
  herausforderung: string
  wunsch: string
  kanaele: string[]
  bisherVersucht: string
  warumNichtFunktioniert: string
  profilbild?: string
  status: FundamentStatus
  updatedAt: string
}

// Bereich 3: Positionierung
export interface Positionierung {
  id: string
  projectId: string
  nische: string
  wettbewerber: Array<{
    id: string
    name: string
    wasSieMachen: string
    unsereDifferenzierung: string
  }>
  positionierungsStatement: string
  status: FundamentStatus
  updatedAt: string
}

// Bereich 4: Brand Identity
export interface BrandIdentity {
  id: string
  projectId: string
  toneOfVoice: {
    formalitaet: number // 1-5
    serioesitaet: number // 1-5
    energie: number // 1-5
  }
  adjektive: string[]
  farben: {
    primaer: string
    sekundaer: string
    akzent: string
  }
  font: string
  logo?: string
  beispielTexte: {
    vorher: string
    nachher: string
  }
  status: FundamentStatus
  updatedAt: string
}

// Bereich 5: Kernbotschaft
export interface Kernbotschaft {
  id: string
  projectId: string
  hauptversprechen: string
  uvp: string
  warumWir: string[]
  elevatorPitch: string
  status: FundamentStatus
  updatedAt: string
}

// Bereich 6: Vision & Werte
export interface VisionWerte {
  id: string
  projectId: string
  vision: string
  mission: string
  werte: Array<{
    id: string
    name: string
    beschreibung: string
  }>
  langfristigesZiel: string
  status: FundamentStatus
  updatedAt: string
}

// Bereich 7: Core-Angebot
export interface CoreAngebot {
  id: string
  projectId: string
  name: string
  beschreibung: string
  fuerWen: string
  problem: string
  transformation: string
  preis: number
  waehrung: string
  format: 'einzel' | 'gruppe' | 'selbstlern' | 'hybrid'
  status: FundamentStatus
  updatedAt: string
}

// Bereich 8: Value-Ladder
export interface ValueLadder {
  id: string
  projectId: string
  stufen: Array<{
    id: string
    name: string
    preis: number
    beschreibung: string
    typ: 'freebie' | 'einstieg' | 'core' | 'premium' | 'vip'
    reihenfolge: number
  }>
  status: FundamentStatus
  updatedAt: string
}

// Bereich 9: Pricing
export interface Pricing {
  id: string
  projectId: string
  preismodell: 'einmalig' | 'abo' | 'raten' | 'hybrid'
  pakete: Array<{
    id: string
    name: string
    preis: number
    features: string[]
    empfohlen: boolean
  }>
  zahlungsanbieter: string
  status: FundamentStatus
  updatedAt: string
}

// Bereich 10: Kanäle
export interface Kanaele {
  id: string
  projectId: string
  aktiveKanaele: Array<{
    id: string
    name: string
    prioritaet: 1 | 2 | 3
    profilUrl?: string
    frequenz: string
    kanalStatus: 'aktiv' | 'geplant' | 'pausiert'
  }>
  status: FundamentStatus
  updatedAt: string
}

// Bereich 11: Content-Formate
export interface ContentFormate {
  id: string
  projectId: string
  formate: Array<{
    id: string
    typ: string
    kanal: string
    frequenzProWoche: number
    laenge: string
    beispiel?: string
  }>
  status: FundamentStatus
  updatedAt: string
}

// Bereich 12: Lead-Generierung
export interface LeadGenerierung {
  id: string
  projectId: string
  leadMagnets: Array<{
    id: string
    name: string
    typ: 'pdf' | 'video' | 'minikurs' | 'quiz' | 'template' | 'andere'
    beschreibung: string
    landingPageUrl?: string
    optInRate?: number
  }>
  leadQuellen: string[]
  status: FundamentStatus
  updatedAt: string
}

// Fundament Bereich Metadata
export type FundamentBereichKey = 
  | 'das-echte-business'
  | 'icp'
  | 'positionierung'
  | 'brand-identity'
  | 'kernbotschaft'
  | 'vision-werte'
  | 'core-angebot'
  | 'value-ladder'
  | 'pricing'
  | 'kanaele'
  | 'content-formate'
  | 'lead-generierung'
  | 'strategie'

export interface FundamentBereichMeta {
  key: FundamentBereichKey
  title: string
  shortTitle: string
  description: string
  iconName: string  // Lucide icon name
  order: number
}

export const fundamentBereiche: FundamentBereichMeta[] = [
  {
    key: 'das-echte-business',
    title: 'Business Case',
    shortTitle: 'Business Case',
    description: 'In welchem Geschäft bist du wirklich? Was ist dein Vehikel vs. dein echter Skill-Bedarf?',
    iconName: 'Crosshair',
    order: 1
  },
  {
    key: 'icp',
    title: 'Idealer Kunde (ICP)',
    shortTitle: 'ICP',
    description: 'Wer ist der ideale Kunde? Detaillierte Avatar-Definition',
    iconName: 'User',
    order: 2
  },
  {
    key: 'positionierung',
    title: 'Differenzierung',
    shortTitle: 'Differenzierung',
    description: 'Wo spielen wir? Abgrenzung zum Wettbewerb',
    iconName: 'Award',
    order: 3
  },
  {
    key: 'brand-identity',
    title: 'Brand Identity',
    shortTitle: 'Brand Identity',
    description: 'Wie klingen/wirken wir? Tone of Voice, CI, Look & Feel',
    iconName: 'Palette',
    order: 4
  },
  {
    key: 'kernbotschaft',
    title: 'Core Message',
    shortTitle: 'Core Message',
    description: 'Warum wir? Was macht uns einzigartig?',
    iconName: 'MessageCircle',
    order: 5
  },
  {
    key: 'vision-werte',
    title: 'Vision & Werte',
    shortTitle: 'Vision',
    description: 'Wohin wollen wir? Was treibt uns an?',
    iconName: 'Compass',
    order: 6
  },
  {
    key: 'core-angebot',
    title: 'Kernangebot',
    shortTitle: 'Kernangebot',
    description: 'Das eine Produkt/Service das verkauft werden kann',
    iconName: 'Package',
    order: 7
  },
  {
    key: 'value-ladder',
    title: 'Produkttreppe',
    shortTitle: 'Produkttreppe',
    description: 'Einstieg → Hauptprodukt → Premium → Upsells',
    iconName: 'BarChart3',
    order: 8
  },
  {
    key: 'pricing',
    title: 'Pricing',
    shortTitle: 'Pricing',
    description: 'Preise, Zahlungsmodelle, Pakete',
    iconName: 'CreditCard',
    order: 9
  },
  {
    key: 'kanaele',
    title: 'Kanäle',
    shortTitle: 'Kanäle',
    description: 'Welche Kanäle? Prioritäten?',
    iconName: 'Radio',
    order: 10
  },
  {
    key: 'content-formate',
    title: 'Content Formate',
    shortTitle: 'Content Formate',
    description: 'Welche Formate? Länge, Stil, Frequenz',
    iconName: 'FileText',
    order: 11
  },
  {
    key: 'lead-generierung',
    title: 'LeadGen & Journey',
    shortTitle: 'LeadGen',
    description: 'Customer Journey ins Unternehmen - Awareness Stufen & Content Pfade',
    iconName: 'Magnet',
    order: 12
  },
  {
    key: 'strategie',
    title: 'Strategie',
    shortTitle: 'Strategie',
    description: 'Gesamtstrategie, Roadmap und Prioritäten für den Businessaufbau',
    iconName: 'Target',
    order: 13
  }
]

// Helper to get bereich meta by key
export function getBereichMeta(key: FundamentBereichKey): FundamentBereichMeta | undefined {
  return fundamentBereiche.find(b => b.key === key)
}

// All Fundament Data combined
export interface FundamentData {
  dasEchteBusiness?: DasEchteBusiness
  icp?: ICP
  positionierung?: Positionierung
  brandIdentity?: BrandIdentity
  kernbotschaft?: Kernbotschaft
  visionWerte?: VisionWerte
  coreAngebot?: CoreAngebot
  valueLadder?: ValueLadder
  pricing?: Pricing
  kanaele?: Kanaele
  contentFormate?: ContentFormate
  leadGenerierung?: LeadGenerierung
}

