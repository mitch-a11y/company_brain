// ============================================
// IMPORT HUB - MOCK DATA
// ============================================

import { ImportedContent, ExtractedInsight, bereichKeywords } from './import-types'

// Mock imported content
export const mockImports: ImportedContent[] = [
  {
    id: 'imp-1',
    projectId: '2', // Tom Eiberger
    sourceType: 'call_transcript',
    title: 'Discovery Call mit potenziellem Kunden Max',
    content: `Transkript vom 28.11.2024

Tom: Hi Max, schön dich kennenzulernen. Erzähl mir mal, was dich zu mir geführt hat.

Max: Ja also, ich bin Unternehmer, hab meine Firma auf 2 Millionen Umsatz gebracht, aber irgendwie... ich weiß nicht. Ich fühle mich leer. Alles läuft, aber ich hab keine Erfüllung.

Tom: Das kenne ich gut. Was hast du bisher versucht?

Max: Ich war bei einem Business Coach, der hat mir nur gesagt ich soll mehr delegieren. Dann hab ich Meditation probiert, aber das war zu oberflächlich. Ich brauch was Tieferes.

Tom: Genau das ist der Punkt. Die meisten Coaches kratzen nur an der Oberfläche. Bei mir geht es um echte Transformation - nicht nur Business-Taktiken.

Max: Das klingt gut. Was kostet sowas bei dir?

Tom: Mein Intensive-Programm liegt bei 15.000 Euro für mehrere Tage 1:1 auf Mallorca. Aber erstmal sollten wir schauen ob wir zusammenpassen.

Max: Das klingt intensiv. Ich muss drüber nachdenken, aber grundsätzlich bin ich sehr interessiert.`,
    metadata: {
      date: '2024-11-28',
      participants: ['Tom Eiberger', 'Max (Interessent)'],
      duration: '45 Min',
      source: 'Zoom Call'
    },
    status: 'reviewed',
    createdAt: '2024-11-28T15:30:00Z',
    processedAt: '2024-11-28T16:00:00Z'
  },
  {
    id: 'imp-2',
    projectId: '2',
    sourceType: 'chat_log',
    title: 'WhatsApp mit Sandra (Team)',
    content: `Sandra: Hey Tom, der Max von gestern hat sich gemeldet. Er will buchen! 🎉

Tom: Nice! Hat er was zum Preis gesagt?

Sandra: Er meinte 15k ist fair, er hätte erwartet dass es teurer ist bei dem was er über dich gehört hat.

Tom: Interessant. Vielleicht sollten wir über eine Preisanpassung nachdenken?

Sandra: Könnte sein. Die letzten 3 Kunden haben alle sofort zugesagt. Vielleicht sind wir unter Wert.

Tom: Lass uns das nächste Woche besprechen. Erstmal den Max onboarden.`,
    metadata: {
      date: '2024-11-29',
      participants: ['Tom Eiberger', 'Sandra Graser'],
      source: 'WhatsApp'
    },
    status: 'pending',
    createdAt: '2024-11-29T10:15:00Z'
  },
  {
    id: 'imp-3',
    projectId: '2',
    sourceType: 'meeting_notes',
    title: 'Strategie-Meeting Q1 2025',
    content: `Strategie-Meeting 01.12.2024

Teilnehmer: Tom, Sandra, Veit

THEMEN:

1. Podcast Performance
- 113 Episoden, gutes Wachstum
- Beste Episoden: Authentizität, Transformation Stories
- Idee: Mehr Gast-Interviews mit ehemaligen Klienten

2. Neue Angebotsidee
- "Self-Mastery Bootcamp" - 3-Tage Intensiv für Gruppen
- Preis: 3.000-5.000 Euro
- Ziel: Mehr Volumen, Pipeline für Intensive füllen

3. Positionierung
- Fokus stärker auf "High Performer die innerlich leer sind"
- Abgrenzung zu klassischen Business Coaches wichtig
- Kernbotschaft: "Von außen nach innen"

4. Q1 Ziele
- 10 neue Intensive-Klienten
- Podcast auf 150 Episoden
- Bootcamp Pilotieren

NEXT STEPS:
- Sandra: Bootcamp Landing Page
- Tom: 3 Testimonial-Videos aufnehmen
- Veit: Podcast-Contentplan Q1`,
    metadata: {
      date: '2024-12-01',
      participants: ['Tom Eiberger', 'Sandra Graser', 'Veit Voss'],
      duration: '90 Min',
      source: 'Notion Meeting Notes'
    },
    status: 'pending',
    createdAt: '2024-12-01T14:00:00Z'
  },
  {
    id: 'imp-4',
    projectId: '1', // Pizzeria Milano
    sourceType: 'call_transcript',
    title: 'Kundenfeedback-Gespräch',
    content: `Telefonat mit Stammkunde Marco

Marco: Hallo, ich wollte mal sagen dass eure neue Online-Bestellung super ist!

Pizzeria: Freut uns! Was gefällt dir besonders?

Marco: Dass ich direkt bei euch bestellen kann ohne Lieferando. Die Gebühren dort sind echt nervig.

Pizzeria: Ja, das war uns auch wichtig. Wie findest du die Pizza-Qualität?

Marco: Immer top! Deshalb bestell ich ja nur bei euch. Die Margherita ist die beste in der Stadt.

Pizzeria: Danke! Hast du Verbesserungsvorschläge?

Marco: Vielleicht könnte man ein Treueprogramm machen? Jede 10. Pizza gratis oder so?

Pizzeria: Gute Idee, notiere ich mir!`,
    metadata: {
      date: '2024-11-25',
      participants: ['Marco (Stammkunde)', 'Team Pizzeria'],
      duration: '10 Min',
      source: 'Telefon'
    },
    status: 'reviewed',
    createdAt: '2024-11-25T18:30:00Z',
    processedAt: '2024-11-25T19:00:00Z'
  }
]

// Mock extracted insights
export const mockExtractedInsights: ExtractedInsight[] = [
  {
    id: 'ins-1',
    importId: 'imp-1',
    projectId: '2',
    content: 'Idealer Kunde: Unternehmer mit 2M+ Umsatz, äußerlich erfolgreich aber innerlich leer. Hat bereits oberflächliche Lösungen (Business Coach, Meditation) probiert ohne Erfolg.',
    suggestedBereich: 'icp',
    confidence: 92,
    reasoning: 'Der Interessent Max beschreibt genau das Profil des idealen Kunden: erfolgreicher Unternehmer, innere Leere, bisherige Lösungsversuche gescheitert.',
    status: 'pending',
    createdAt: '2024-11-28T16:00:00Z'
  },
  {
    id: 'ins-2',
    importId: 'imp-1',
    projectId: '2',
    content: 'Differenzierung: "Echte Transformation statt oberflächlicher Taktiken" resoniert stark. Positionierung gegen klassische Business Coaches.',
    suggestedBereich: 'positionierung',
    confidence: 88,
    reasoning: 'Tom betont im Gespräch die Tiefe seiner Arbeit vs. oberflächliche Coaching-Ansätze - das ist ein klares Differenzierungsmerkmal.',
    status: 'pending',
    createdAt: '2024-11-28T16:00:00Z'
  },
  {
    id: 'ins-3',
    importId: 'imp-1',
    projectId: '2',
    content: 'Preis-Validierung: 15.000€ für Intensive wird als fair/angemessen wahrgenommen. Kunde erwartete sogar höheren Preis.',
    suggestedBereich: 'pricing',
    confidence: 85,
    reasoning: 'Sowohl im Call als auch im Follow-up Chat wird deutlich, dass der Preis als fair gilt - möglicherweise Spielraum nach oben.',
    status: 'pending',
    createdAt: '2024-11-28T16:00:00Z'
  },
  {
    id: 'ins-4',
    importId: 'imp-3',
    projectId: '2',
    content: 'Neue Angebotsidee: "Self-Mastery Bootcamp" als 3-Tage Gruppen-Format für 3-5k€. Dient als Pipeline für das Intensive-Programm.',
    suggestedBereich: 'value-ladder',
    confidence: 95,
    reasoning: 'Direkt aus dem Strategie-Meeting - neue Stufe in der Value Ladder zwischen Experience und Intensive.',
    status: 'pending',
    createdAt: '2024-12-01T14:30:00Z'
  },
  {
    id: 'ins-5',
    importId: 'imp-3',
    projectId: '2',
    content: 'Kernbotschaft-Verfeinerung: "Von außen nach innen" als zentrales Narrativ. Fokus auf High Performer mit innerer Leere.',
    suggestedBereich: 'kernbotschaft',
    confidence: 90,
    reasoning: 'Im Meeting wurde die Kernbotschaft diskutiert und "Von außen nach innen" als zentrales Thema identifiziert.',
    status: 'pending',
    createdAt: '2024-12-01T14:30:00Z'
  },
  {
    id: 'ins-6',
    importId: 'imp-4',
    projectId: '1',
    content: 'Kundenfeedback: Direkte Online-Bestellung (ohne Lieferando) wird sehr positiv aufgenommen. Gebühren-Ersparnis ist Kaufargument.',
    suggestedBereich: 'positionierung',
    confidence: 87,
    reasoning: 'Stammkunde Marco betont den Wert der direkten Bestellung - klare Differenzierung zu Lieferando.',
    status: 'approved',
    createdAt: '2024-11-25T19:00:00Z'
  },
  {
    id: 'ins-7',
    importId: 'imp-4',
    projectId: '1',
    content: 'Feature-Idee: Treueprogramm einführen (z.B. jede 10. Pizza gratis) für Stammkundenbindung.',
    suggestedBereich: 'lead-generierung',
    confidence: 82,
    reasoning: 'Kunde schlägt aktiv Treueprogramm vor - zeigt Bedarf und könnte Wiederholungskäufe steigern.',
    status: 'approved',
    createdAt: '2024-11-25T19:00:00Z'
  }
]

// Helper functions
export function getImportsByProject(projectId: string): ImportedContent[] {
  return mockImports.filter(i => i.projectId === projectId)
}

export function getInsightsByProject(projectId: string): ExtractedInsight[] {
  return mockExtractedInsights.filter(i => i.projectId === projectId)
}

export function getInsightsByImport(importId: string): ExtractedInsight[] {
  return mockExtractedInsights.filter(i => i.importId === importId)
}

export function getPendingInsightsByProject(projectId: string): ExtractedInsight[] {
  return mockExtractedInsights.filter(i => i.projectId === projectId && i.status === 'pending')
}

// Simple AI simulation for extracting insights from content
export function simulateAIExtraction(content: string, projectId: string): Partial<ExtractedInsight>[] {
  const insights: Partial<ExtractedInsight>[] = []
  const contentLower = content.toLowerCase()
  
  for (const [bereich, keywords] of Object.entries(bereichKeywords)) {
    const matchedKeywords = keywords.filter(kw => contentLower.includes(kw.toLowerCase()))
    if (matchedKeywords.length >= 2) {
      insights.push({
        suggestedBereich: bereich,
        confidence: Math.min(95, 60 + matchedKeywords.length * 10),
        reasoning: `Gefundene Schlüsselwörter: ${matchedKeywords.join(', ')}`
      })
    }
  }
  
  return insights
}

