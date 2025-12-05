import { 
  Project, 
  KnowledgeEntry, 
  KnowledgeVersion, 
  Milestone, 
  Task, 
  ActivityItem,
  TeamMember,
  SourceChannel,
  SourceMessage,
  AgentInsight,
  ReviewTask
} from './types'

// Team Members - Digital Sun Team
export const mockTeamMembers: TeamMember[] = [
  {
    id: 'tm1',
    name: 'Mitch',
    avatar: 'M',
    role: 'Geschäftsführer',
    type: 'team'
  },
  {
    id: 'tm2',
    name: 'Max',
    avatar: 'MX',
    role: 'Performance Marketing',
    type: 'team'
  },
  {
    id: 'tm3',
    name: 'Tobi',
    avatar: 'T',
    role: 'Content Strategy',
    type: 'team'
  },
  {
    id: 'tm4',
    name: 'Ellen',
    avatar: 'E',
    role: 'Design & Branding',
    type: 'team'
  },
  {
    id: 'tm5',
    name: 'Hossain',
    avatar: 'H',
    role: 'Web Development',
    type: 'team'
  },
  {
    id: 'tm6',
    name: 'Leonard',
    avatar: 'L',
    role: 'SEO & Analytics',
    type: 'team'
  }
]

// Client Team Members - Pizzeria Milano
export const mockClientMembers: TeamMember[] = [
  {
    id: 'cm1',
    name: 'Lars',
    avatar: 'LA',
    role: 'Inhaber',
    type: 'client'
  },
  {
    id: 'cm2',
    name: 'Lisa',
    avatar: 'LI',
    role: 'Marketing',
    type: 'client'
  },
  {
    id: 'cm3',
    name: 'Lorenz',
    avatar: 'LO',
    role: 'Küchenchef',
    type: 'client'
  }
]

// All team members combined
export const allMembers: TeamMember[] = [...mockTeamMembers, ...mockClientMembers]

// Helper to get member by ID
export function getMemberById(id: string): TeamMember | undefined {
  return allMembers.find(m => m.id === id)
}

// Helper to get members by type
export function getMembersByType(type: 'team' | 'client'): TeamMember[] {
  return allMembers.filter(m => m.type === type)
}

// Demo Projekt
export const mockProject: Project = {
  id: '1',
  name: 'Pizzeria Milano',
  slug: 'pizzeria-milano',
  industry: 'Gastronomie',
  logo: '🍕',
  createdAt: '2024-07-15'
}

// Knowledge Base Einträge
export const mockKnowledge: KnowledgeEntry[] = [
  {
    id: 'k1',
    projectId: '1',
    category: 'icp',
    title: 'Idealer Kunde (ICP)',
    content: {
      demographic: {
        typ: 'Gastronom / Restaurant-Inhaber',
        mitarbeiter: '5-15 Mitarbeiter',
        standort: 'Urban, DACH-Region',
        umsatz: '500k-2M EUR Jahresumsatz',
        betriebsart: 'Inhabergeführt, keine Kette'
      },
      psychographic: {
        painPoints: [
          'Zu wenig Neukunden über eigene Kanäle',
          'Hohe Abhängigkeit von Lieferando & Co (30% Provision)',
          'Keine Zeit und Know-how für Marketing',
          'Fachkräftemangel im Service'
        ],
        ziele: [
          'Mehr Direktkunden ohne Plattform-Gebühren',
          'Höhere Margen durch eigene Bestellungen',
          'Digitale Sichtbarkeit in der Region',
          'Stammkunden-Aufbau und Bindung'
        ],
        werte: ['Qualität', 'Tradition', 'Familie', 'Authentizität']
      },
      behavioral: {
        entscheider: 'Inhaber / Geschäftsführer',
        kaufzyklus: '2-4 Wochen nach Erstkontakt',
        budget: '500-2.000 EUR/Monat',
        triggerpunkte: [
          'Neue Konkurrenz in der Nähe',
          'Umsatzrückgang',
          'Schlechte Google-Bewertungen'
        ]
      }
    },
    version: 3,
    status: 'current',
    source: 'agent',
    sourceDetail: 'Workshop 15.10.2024',
    createdAt: '2024-07-20',
    updatedAt: '2024-10-15'
  },
  {
    id: 'k1-pending',
    projectId: '1',
    category: 'icp',
    title: 'Idealer Kunde (ICP)',
    content: {
      demographic: {
        typ: 'Gastronom / Restaurant-Inhaber',
        mitarbeiter: '10-25 Mitarbeiter',
        standort: 'Urban & Suburban, DACH-Region',
        umsatz: '750k-3M EUR Jahresumsatz',
        betriebsart: 'Inhabergeführt, max. 2 Standorte'
      },
      psychographic: {
        painPoints: [
          'Zu wenig Neukunden über eigene Kanäle',
          'Hohe Abhängigkeit von Lieferando & Co (30% Provision)',
          'Keine Zeit und Know-how für Marketing',
          'Fachkräftemangel im Service',
          'Steigende Energiekosten'
        ],
        ziele: [
          'Mehr Direktkunden ohne Plattform-Gebühren',
          'Höhere Margen durch eigene Bestellungen',
          'Digitale Sichtbarkeit in der Region',
          'Stammkunden-Aufbau und Bindung',
          'Employer Branding für Recruiting'
        ],
        werte: ['Qualität', 'Tradition', 'Familie', 'Authentizität', 'Nachhaltigkeit']
      },
      behavioral: {
        entscheider: 'Inhaber / Geschäftsführer',
        kaufzyklus: '2-4 Wochen nach Erstkontakt',
        budget: '800-3.000 EUR/Monat',
        triggerpunkte: [
          'Neue Konkurrenz in der Nähe',
          'Umsatzrückgang',
          'Schlechte Google-Bewertungen',
          'Personalprobleme'
        ]
      }
    },
    version: 4,
    status: 'pending_review',
    source: 'agent',
    sourceDetail: 'Meeting 20.11.2024',
    createdAt: '2024-11-20',
    updatedAt: '2024-11-20'
  },
  {
    id: 'k2',
    projectId: '1',
    category: 'core-offer',
    title: 'Core-Angebot',
    content: {
      name: 'Gastro Digital Paket',
      preis: '1.500 EUR/Monat',
      laufzeit: '12 Monate',
      leistungen: [
        'Google Business Optimierung',
        'Social Media Management (Instagram + Facebook)',
        'Lokale SEO für "Restaurant + Stadt"',
        'Bewertungsmanagement',
        'Monatliches Reporting'
      ],
      ergebnis: 'Durchschnittlich 40% mehr Direktanfragen nach 6 Monaten',
      garantie: '30 Tage Geld-zurück-Garantie'
    },
    version: 2,
    status: 'current',
    source: 'manual',
    sourceDetail: 'Strategieworkshop',
    createdAt: '2024-08-01',
    updatedAt: '2024-09-15'
  },
  {
    id: 'k3',
    projectId: '1',
    category: 'pre-offer',
    title: 'Pre-Angebot',
    content: {
      name: 'Gastro-Check',
      preis: 'Kostenlos',
      format: '30-Min Video-Call',
      inhalt: [
        'Analyse der aktuellen Online-Präsenz',
        'Google Business Audit',
        'Konkurrenz-Quick-Check',
        '3 sofort umsetzbare Tipps'
      ],
      ziel: 'Vertrauen aufbauen, Pain Points bestätigen, zum Core-Angebot überleiten',
      conversionRate: '35% buchen nach dem Call'
    },
    version: 1,
    status: 'current',
    source: 'agent',
    sourceDetail: 'Kick-off Call',
    createdAt: '2024-07-20',
    updatedAt: '2024-07-20'
  },
  {
    id: 'k4',
    projectId: '1',
    category: 'value-ladder',
    title: 'Value-Ladder',
    content: {
      stufen: [
        {
          name: 'Lead Magnet',
          angebot: 'Checkliste: 10 Google-Fehler die Gäste kosten',
          preis: 'Kostenlos (E-Mail)',
          ziel: 'E-Mail Liste aufbauen'
        },
        {
          name: 'Tripwire',
          angebot: 'Gastro-Check (Video-Call)',
          preis: 'Kostenlos',
          ziel: 'Qualifizierung & Vertrauen'
        },
        {
          name: 'Core',
          angebot: 'Gastro Digital Paket',
          preis: '1.500 EUR/Monat',
          ziel: 'Hauptumsatz'
        },
        {
          name: 'Premium',
          angebot: 'Full-Service + Ads',
          preis: '3.000 EUR/Monat',
          ziel: 'Maximaler Kundennutzen'
        }
      ]
    },
    version: 2,
    status: 'current',
    source: 'manual',
    createdAt: '2024-08-10',
    updatedAt: '2024-10-01'
  },
  {
    id: 'k5',
    projectId: '1',
    category: 'channels',
    title: 'Kanäle',
    content: {
      primary: {
        kanal: 'Instagram',
        grund: 'Zielgruppe aktiv, visueller Content passt zur Gastro',
        strategie: 'Reels mit Behind-the-Scenes, Food Porn, Team-Vorstellung',
        frequenz: '4-5x pro Woche'
      },
      secondary: [
        {
          kanal: 'Facebook',
          strategie: 'Event-Promotion, lokale Gruppen',
          frequenz: '2-3x pro Woche'
        },
        {
          kanal: 'Google Business',
          strategie: 'Posts, Fotos, Angebote, Bewertungsantworten',
          frequenz: 'Täglich Monitoring'
        }
      ],
      paid: {
        kanal: 'Meta Ads (später)',
        budget: '500 EUR/Monat',
        zielgruppe: 'Lookalike der Stammkunden, Umkreis 15km'
      }
    },
    version: 1,
    status: 'current',
    source: 'agent',
    sourceDetail: 'Strategie-Meeting 25.09.2024',
    createdAt: '2024-09-25',
    updatedAt: '2024-09-25'
  },
  {
    id: 'k6',
    projectId: '1',
    category: 'messaging',
    title: 'Messaging',
    content: {
      positioning: 'Der Marketing-Partner für authentische Gastronomen, die unabhängig von Lieferplattformen wachsen wollen.',
      tagline: 'Mehr Gäste. Weniger Provision. Dein Restaurant, dein Erfolg.',
      kernbotschaften: [
        'Raus aus der Lieferando-Falle',
        'Deine Stammgäste warten auf dich – online',
        'Marketing, das so authentisch ist wie deine Küche'
      ],
      tonality: [
        'Bodenständig, nicht abgehoben',
        'Direkt und ehrlich',
        'Lösungsorientiert',
        'Mit Humor, wo passend'
      ],
      vermeiden: [
        'Buzzwords wie "Synergien", "leveragen"',
        'Übertriebene Versprechen',
        'Herablassender Ton'
      ]
    },
    version: 2,
    status: 'current',
    source: 'manual',
    createdAt: '2024-08-15',
    updatedAt: '2024-10-20'
  }
]

// Versionshistorie für ICP
export const mockVersions: KnowledgeVersion[] = [
  {
    id: 'v1',
    entryId: 'k1',
    version: 1,
    content: { /* ... */ },
    changes: ['Erste Version erstellt'],
    createdAt: '2024-07-20',
    approvedAt: '2024-07-20',
    approvedBy: 'Mitch'
  },
  {
    id: 'v2',
    entryId: 'k1',
    version: 2,
    content: { /* ... */ },
    changes: [
      'Umsatzspanne angepasst (300k-1.5M → 500k-2M)',
      'Pain Point "Fachkräftemangel" hinzugefügt'
    ],
    createdAt: '2024-09-01',
    approvedAt: '2024-09-02',
    approvedBy: 'Ellen'
  },
  {
    id: 'v3',
    entryId: 'k1',
    version: 3,
    content: { /* ... */ },
    changes: [
      'Betriebsart spezifiziert',
      'Triggerpunkte erweitert'
    ],
    createdAt: '2024-10-15',
    approvedAt: '2024-10-15',
    approvedBy: 'Mitch'
  }
]

// Meilensteine
export const mockMilestones: Milestone[] = [
  {
    id: 'm1',
    projectId: '1',
    title: 'Kick-off & Onboarding',
    description: 'Erstes Kennenlernen, Zugänge einrichten, Ziele definieren',
    phase: 'discovery',
    status: 'completed',
    dueDate: '2024-07-20',
    completedAt: '2024-07-18'
  },
  {
    id: 'm2',
    projectId: '1',
    title: 'ICP & Positionierung',
    description: 'Idealkunde definieren, Marktanalyse, Wettbewerber-Check',
    phase: 'discovery',
    status: 'completed',
    dueDate: '2024-08-01',
    completedAt: '2024-07-30'
  },
  {
    id: 'm3',
    projectId: '1',
    title: 'Angebots-Architektur',
    description: 'Core-Angebot, Pre-Angebot und Value-Ladder entwickeln',
    phase: 'strategy',
    status: 'completed',
    dueDate: '2024-08-15',
    completedAt: '2024-08-12'
  },
  {
    id: 'm4',
    projectId: '1',
    title: 'Kanal-Strategie',
    description: 'Primäre und sekundäre Kanäle festlegen, Content-Plan erstellen',
    phase: 'strategy',
    status: 'completed',
    dueDate: '2024-09-01',
    completedAt: '2024-09-05'
  },
  {
    id: 'm5',
    projectId: '1',
    title: 'Content-Produktion Start',
    description: 'Erste Inhalte erstellen, Templates aufsetzen',
    phase: 'implementation',
    status: 'in_progress',
    dueDate: '2024-10-15'
  },
  {
    id: 'm6',
    projectId: '1',
    title: 'Kampagnen-Launch',
    description: 'Erste bezahlte Kampagne starten',
    phase: 'implementation',
    status: 'upcoming',
    dueDate: '2024-11-15'
  },
  {
    id: 'm7',
    projectId: '1',
    title: 'Performance Review Q4',
    description: 'Auswertung der ersten 3 Monate, Optimierungen ableiten',
    phase: 'optimization',
    status: 'upcoming',
    dueDate: '2024-12-15'
  }
]

// Tasks
export const mockTasks: Task[] = [
  {
    id: 't1',
    projectId: '1',
    milestoneId: 'm5',
    title: 'Instagram Bio optimieren',
    description: 'Keywords einbauen, CTA hinzufügen',
    status: 'done',
    priority: 'high',
    assignee: 'team',
    assignedTo: ['tm3', 'tm4'], // Tobi & Ellen
    dueDate: '2024-10-10'
  },
  {
    id: 't2',
    projectId: '1',
    milestoneId: 'm5',
    title: '10 Reel-Ideen sammeln',
    description: 'Content-Ideen für die nächsten 2 Wochen',
    status: 'in_progress',
    priority: 'medium',
    assignee: 'team',
    assignedTo: ['tm3'], // Tobi
    dueDate: '2024-10-12'
  },
  {
    id: 't3',
    projectId: '1',
    milestoneId: 'm5',
    title: 'Foto-Shooting organisieren',
    description: 'Termin mit Fotografen für Food-Fotos',
    status: 'in_progress',
    priority: 'high',
    assignee: 'client',
    assignedTo: ['cm1', 'cm2'], // Lars & Lisa
    dueDate: '2024-10-20'
  },
  {
    id: 't4',
    projectId: '1',
    milestoneId: 'm5',
    title: 'Google Business Fotos aktualisieren',
    description: 'Neue Fotos hochladen, alte entfernen',
    status: 'in_progress',
    priority: 'medium',
    assignee: 'team',
    assignedTo: ['tm6'], // Leonard
    dueDate: '2024-10-25'
  },
  {
    id: 't5',
    projectId: '1',
    milestoneId: 'm5',
    title: 'Meta Business Manager einrichten',
    description: 'Account erstellen, Pixel installieren',
    status: 'in_progress',
    priority: 'high',
    assignee: 'team',
    assignedTo: ['tm2', 'tm5'], // Max & Hossain
    dueDate: '2024-11-01'
  },
  {
    id: 't6',
    projectId: '1',
    milestoneId: 'm6',
    title: 'Erste Ad-Creatives erstellen',
    description: '3 verschiedene Varianten für A/B Test',
    status: 'todo',
    priority: 'medium',
    assignee: 'team',
    assignedTo: ['tm4', 'tm2'], // Ellen & Max
    dueDate: '2024-11-10'
  }
]

// Activity Feed
export const mockActivity: ActivityItem[] = [
  {
    id: 'a1',
    projectId: '1',
    type: 'review_needed',
    title: 'ICP aktualisiert',
    description: 'Agent hat basierend auf Meeting vom 20.11. Änderungen vorgeschlagen',
    category: 'icp',
    relatedId: 'k1-pending',
    createdAt: '2024-11-20T14:30:00'
  },
  {
    id: 'a2',
    projectId: '1',
    type: 'task_completed',
    title: 'Task erledigt',
    description: '10 Reel-Ideen wurden gesammelt',
    relatedId: 't2',
    createdAt: '2024-11-19T10:15:00'
  },
  {
    id: 'a3',
    projectId: '1',
    type: 'milestone_reached',
    title: 'Meilenstein erreicht',
    description: 'Kanal-Strategie wurde abgeschlossen',
    relatedId: 'm4',
    createdAt: '2024-11-18T16:00:00'
  },
  {
    id: 'a4',
    projectId: '1',
    type: 'knowledge_update',
    title: 'Messaging verfeinert',
    description: 'Tonality und Kernbotschaften wurden angepasst',
    category: 'messaging',
    relatedId: 'k6',
    createdAt: '2024-11-15T09:30:00'
  },
  {
    id: 'a5',
    projectId: '1',
    type: 'task_completed',
    title: 'Task erledigt',
    description: 'Instagram Bio wurde optimiert',
    relatedId: 't1',
    createdAt: '2024-11-14T11:45:00'
  }
]

// Helper Functions
export function getKnowledgeByCategory(category: string): KnowledgeEntry | undefined {
  return mockKnowledge.find(k => k.category === category && k.status === 'current')
}

export function getPendingReview(category: string): KnowledgeEntry | undefined {
  return mockKnowledge.find(k => k.category === category && k.status === 'pending_review')
}

export function getPendingReviewCount(): number {
  return mockKnowledge.filter(k => k.status === 'pending_review').length
}

export function getOpenTasksCount(): number {
  return mockTasks.filter(t => t.status !== 'done').length
}

export function getNextMilestone(): Milestone | undefined {
  return mockMilestones.find(m => m.status === 'upcoming' || m.status === 'in_progress')
}

// ============================================
// AGENT INBOX - Channels, Messages, Insights
// ============================================

// Connected Source Channels
export const mockChannels: SourceChannel[] = [
  {
    id: 'ch1',
    projectId: '1',
    type: 'slack',
    name: '#pizzeria-milano',
    connected: true,
    lastSync: '2024-11-20T15:30:00',
    config: { channelId: 'C0123456789' }
  },
  {
    id: 'ch2',
    projectId: '1',
    type: 'whatsapp',
    name: 'Lars (Pizzeria)',
    connected: true,
    lastSync: '2024-11-20T14:00:00',
    config: { phoneNumber: '+49151...' }
  },
  {
    id: 'ch3',
    projectId: '1',
    type: 'video_call',
    name: 'Zoom Meetings',
    connected: true,
    lastSync: '2024-11-18T11:00:00'
  },
  {
    id: 'ch4',
    projectId: '1',
    type: 'email',
    name: 'projekt@digitalsun.de',
    connected: true,
    lastSync: '2024-11-20T09:00:00',
    config: { email: 'projekt@digitalsun.de' }
  },
  {
    id: 'ch5',
    projectId: '1',
    type: 'notes',
    name: 'Team Notizen',
    connected: true,
    lastSync: '2024-11-19T16:45:00'
  }
]

// Raw messages from channels
export const mockSourceMessages: SourceMessage[] = [
  {
    id: 'msg1',
    projectId: '1',
    channelId: 'ch2',
    channelType: 'whatsapp',
    content: 'Hey, ich wollte noch sagen: Wir haben jetzt auch einen zweiten Standort in Planung in Schwabing. Vielleicht können wir das Marketing dann für beide Läden zusammen machen?',
    sender: { name: 'Lars', type: 'client', avatar: 'LA' },
    timestamp: '2024-11-20T14:23:00',
    processed: true,
    insightId: 'ins1'
  },
  {
    id: 'msg2',
    projectId: '1',
    channelId: 'ch2',
    channelType: 'whatsapp',
    content: 'Das Budget könnten wir dann auch auf 2.500€ pro Monat erhöhen.',
    sender: { name: 'Lars', type: 'client', avatar: 'LA' },
    timestamp: '2024-11-20T14:25:00',
    processed: true,
    insightId: 'ins1'
  },
  {
    id: 'msg3',
    projectId: '1',
    channelId: 'ch1',
    channelType: 'slack',
    content: 'Im Call mit Lars kam raus: Die meisten Stammkunden kommen über Google Maps. Die Lieferando-Abhängigkeit ist echt ein Problem - fast 35% der Bestellungen gehen darüber mit 30% Provision.',
    sender: { name: 'Ellen', type: 'team', avatar: 'E' },
    timestamp: '2024-11-18T16:30:00',
    processed: true,
    insightId: 'ins2'
  },
  {
    id: 'msg4',
    projectId: '1',
    channelId: 'ch3',
    channelType: 'video_call',
    content: '[Transkript] Lars: "Was uns auch wichtig ist - wir wollen unbedingt auch auf TikTok aktiv werden. Die jüngere Zielgruppe erreichen wir über Instagram nicht so gut." Ellen: "Das können wir definitiv in die Strategie aufnehmen."',
    sender: { name: 'Zoom Bot', type: 'team', avatar: '🎥' },
    timestamp: '2024-11-18T11:45:00',
    processed: true,
    insightId: 'ins3'
  },
  {
    id: 'msg5',
    projectId: '1',
    channelId: 'ch4',
    channelType: 'email',
    content: 'Betreff: Neue Öffnungszeiten\n\nHallo Team,\nab Dezember haben wir erweiterte Öffnungszeiten: Mo-So 11-23 Uhr statt bisher bis 22 Uhr.\nBitte in allen Kanälen aktualisieren.\nVG Lars',
    sender: { name: 'Lars', type: 'client', avatar: 'LA' },
    timestamp: '2024-11-19T09:15:00',
    processed: false
  },
  {
    id: 'msg6',
    projectId: '1',
    channelId: 'ch5',
    channelType: 'notes',
    content: 'Feedback aus dem Review-Call: Die aktuelle Tagline "Mehr Gäste. Weniger Provision." kommt sehr gut an. Lars möchte das Thema "Familientradition seit 1985" stärker betonen.',
    sender: { name: 'Tobi', type: 'team', avatar: 'T' },
    timestamp: '2024-11-19T16:45:00',
    processed: true,
    insightId: 'ins4'
  }
]

// Agent-generated Insights
export const mockInsights: AgentInsight[] = [
  {
    id: 'ins1',
    projectId: '1',
    sourceMessages: ['msg1', 'msg2'],
    targetCategory: 'icp',
    type: 'update',
    title: 'ICP erweitern: Zweiter Standort & höheres Budget',
    summary: 'Lars plant einen zweiten Standort in Schwabing und ist bereit, das Budget auf 2.500€/Monat zu erhöhen. Dies deutet auf ein größeres Kundenprofil hin.',
    suggestedChanges: [
      {
        field: 'demographic.betriebsart',
        oldValue: 'Inhabergeführt, keine Kette',
        newValue: 'Inhabergeführt, max. 2 Standorte',
        reasoning: 'Lars plant Expansion auf zweiten Standort'
      },
      {
        field: 'behavioral.budget',
        oldValue: '500-2.000 EUR/Monat',
        newValue: '800-3.000 EUR/Monat',
        reasoning: 'Bereitschaft für höheres Budget (2.500€) wurde signalisiert'
      }
    ],
    confidence: 85,
    status: 'pending',
    createdAt: '2024-11-20T14:30:00'
  },
  {
    id: 'ins2',
    projectId: '1',
    sourceMessages: ['msg3'],
    targetCategory: 'icp',
    type: 'update',
    title: 'Pain Points konkretisieren: Lieferando-Abhängigkeit',
    summary: 'Die Lieferando-Abhängigkeit ist größer als angenommen (35% der Bestellungen). Google Maps als wichtigster Stammkunden-Kanal identifiziert.',
    suggestedChanges: [
      {
        field: 'psychographic.painPoints',
        oldValue: ['Hohe Abhängigkeit von Lieferando & Co (30% Provision)'],
        newValue: ['Hohe Abhängigkeit von Lieferando (35% der Bestellungen, 30% Provision)'],
        reasoning: 'Konkrete Zahlen aus Kundengespräch'
      },
      {
        field: 'behavioral.triggerpunkte',
        oldValue: ['Neue Konkurrenz in der Nähe', 'Umsatzrückgang', 'Schlechte Google-Bewertungen'],
        newValue: ['Neue Konkurrenz in der Nähe', 'Umsatzrückgang', 'Schlechte Google-Bewertungen', 'Steigende Lieferando-Kosten'],
        reasoning: 'Lieferando-Kosten als Triggerpunkt für Handlungsbedarf'
      }
    ],
    confidence: 92,
    status: 'pending',
    createdAt: '2024-11-18T16:45:00'
  },
  {
    id: 'ins3',
    projectId: '1',
    sourceMessages: ['msg4'],
    targetCategory: 'channels',
    type: 'update',
    title: 'Neuer Kanal: TikTok für jüngere Zielgruppe',
    summary: 'Kunde wünscht TikTok-Präsenz, um jüngere Zielgruppe zu erreichen. Dies sollte in die Kanal-Strategie aufgenommen werden.',
    suggestedChanges: [
      {
        field: 'secondary',
        oldValue: ['Facebook', 'Google Business'],
        newValue: ['Facebook', 'Google Business', 'TikTok'],
        reasoning: 'Expliziter Kundenwunsch für jüngere Zielgruppe'
      }
    ],
    confidence: 95,
    status: 'approved',
    reviewedBy: 'tm1',
    reviewedAt: '2024-11-19T10:00:00',
    createdAt: '2024-11-18T12:00:00'
  },
  {
    id: 'ins4',
    projectId: '1',
    sourceMessages: ['msg6'],
    targetCategory: 'messaging',
    type: 'update',
    title: 'Messaging: Familientradition betonen',
    summary: 'Tagline kommt gut an. Zusätzlich soll "Familientradition seit 1985" stärker in die Kommunikation einfließen.',
    suggestedChanges: [
      {
        field: 'kernbotschaften',
        oldValue: [
          'Raus aus der Lieferando-Falle',
          'Deine Stammgäste warten auf dich – online',
          'Marketing, das so authentisch ist wie deine Küche'
        ],
        newValue: [
          'Raus aus der Lieferando-Falle',
          'Deine Stammgäste warten auf dich – online',
          'Marketing, das so authentisch ist wie deine Küche',
          'Familientradition seit 1985 – jetzt auch digital'
        ],
        reasoning: 'Kundenfeedback: Familientradition soll stärker betont werden'
      }
    ],
    confidence: 88,
    status: 'pending',
    createdAt: '2024-11-19T17:00:00'
  }
]

// Auto-generated Review Tasks
export const mockReviewTasks: ReviewTask[] = [
  {
    id: 'rt1',
    projectId: '1',
    insightId: 'ins1',
    assignedTo: 'tm1', // Mitch
    priority: 'high',
    status: 'pending',
    createdAt: '2024-11-20T14:30:00'
  },
  {
    id: 'rt2',
    projectId: '1',
    insightId: 'ins2',
    assignedTo: 'tm1',
    priority: 'medium',
    status: 'pending',
    createdAt: '2024-11-18T16:45:00'
  },
  {
    id: 'rt3',
    projectId: '1',
    insightId: 'ins4',
    assignedTo: 'tm3', // Tobi
    priority: 'low',
    status: 'pending',
    createdAt: '2024-11-19T17:00:00'
  }
]

// Helper functions for Agent Inbox
export function getPendingInsights(): AgentInsight[] {
  return mockInsights.filter(i => i.status === 'pending')
}

export function getInsightsByCategory(category: string): AgentInsight[] {
  return mockInsights.filter(i => i.targetCategory === category)
}

export function getUnprocessedMessages(): SourceMessage[] {
  return mockSourceMessages.filter(m => !m.processed)
}

export function getMessagesByInsight(insightId: string): SourceMessage[] {
  const insight = mockInsights.find(i => i.id === insightId)
  if (!insight) return []
  return mockSourceMessages.filter(m => insight.sourceMessages.includes(m.id))
}
