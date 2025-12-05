// ============================================
// IMPORT HUB - TYPE DEFINITIONS
// ============================================

export type ImportSourceType = 
  | 'call_transcript'
  | 'chat_log'
  | 'email'
  | 'meeting_notes'
  | 'voice_memo'
  | 'document'
  | 'other'

export type ImportStatus = 
  | 'pending'      // Neu importiert, noch nicht verarbeitet
  | 'processing'   // Agent verarbeitet gerade
  | 'reviewed'     // Insights extrahiert, warten auf Zuweisung
  | 'distributed'  // In Bereiche verteilt
  | 'archived'     // Archiviert

export interface ImportedContent {
  id: string
  projectId: string
  sourceType: ImportSourceType
  title: string
  content: string
  metadata: {
    date?: string
    participants?: string[]
    duration?: string
    source?: string // z.B. "Zoom Call", "WhatsApp", "Slack #channel"
  }
  status: ImportStatus
  createdAt: string
  processedAt?: string
}

export interface ExtractedInsight {
  id: string
  importId: string
  projectId: string
  content: string
  suggestedBereich: string // z.B. "icp", "kernbotschaft", etc.
  confidence: number // 0-100
  reasoning: string
  status: 'pending' | 'approved' | 'rejected' | 'modified'
  createdAt: string
}

export const sourceTypeConfig: Record<ImportSourceType, {
  label: string
  icon: string
  color: string
  description: string
}> = {
  call_transcript: {
    label: 'Call-Transkript',
    icon: '📞',
    color: '#3B82F6',
    description: 'Zoom, Teams, Google Meet Aufnahmen'
  },
  chat_log: {
    label: 'Chat-Verlauf',
    icon: '💬',
    color: '#10B981',
    description: 'Slack, WhatsApp, Discord, etc.'
  },
  email: {
    label: 'E-Mail',
    icon: '📧',
    color: '#8B5CF6',
    description: 'E-Mail-Konversationen'
  },
  meeting_notes: {
    label: 'Meeting-Notizen',
    icon: '📝',
    color: '#F59E0B',
    description: 'Handschriftliche oder getippte Notizen'
  },
  voice_memo: {
    label: 'Sprachnotiz',
    icon: '🎤',
    color: '#EC4899',
    description: 'Voice Memos, Audio-Transkripte'
  },
  document: {
    label: 'Dokument',
    icon: '📄',
    color: '#6366F1',
    description: 'PDFs, Word-Docs, etc.'
  },
  other: {
    label: 'Sonstiges',
    icon: '📎',
    color: '#6B7280',
    description: 'Andere Quellen'
  }
}

// Bereich-Mapping für AI-Suggestions
export const bereichKeywords: Record<string, string[]> = {
  'das-echte-business': ['geschäft', 'business', 'skill', 'vehikel', 'kernkompetenz', 'was wir wirklich machen'],
  'icp': ['kunde', 'zielgruppe', 'avatar', 'persona', 'ideal', 'wer kauft', 'target'],
  'positionierung': ['wettbewerb', 'konkurrenz', 'differenzierung', 'nische', 'markt', 'positioning'],
  'brand-identity': ['brand', 'marke', 'logo', 'farbe', 'ton', 'stimme', 'voice', 'look'],
  'kernbotschaft': ['botschaft', 'message', 'versprechen', 'uvp', 'warum wir', 'unique'],
  'vision-werte': ['vision', 'mission', 'werte', 'values', 'ziel', 'wohin'],
  'core-angebot': ['angebot', 'produkt', 'service', 'dienstleistung', 'preis', 'offer'],
  'value-ladder': ['upsell', 'premium', 'stufe', 'ladder', 'einstieg', 'freebie'],
  'pricing': ['preis', 'pricing', 'paket', 'zahlung', 'kosten', 'investition'],
  'kanaele': ['kanal', 'channel', 'instagram', 'linkedin', 'youtube', 'podcast', 'social'],
  'content-formate': ['content', 'format', 'video', 'post', 'artikel', 'reel', 'story'],
  'lead-generierung': ['lead', 'funnel', 'magnet', 'opt-in', 'conversion', 'akquise']
}

