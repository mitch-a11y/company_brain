// Meeting Protocols Types and Mock Data

export interface Meeting {
  id: string
  projectId: string
  title: string
  date: Date
  duration: number // minutes
  attendees: string[]
  type: 'kickoff' | 'weekly' | 'review' | 'workshop' | 'ad-hoc'
  status: 'scheduled' | 'completed' | 'cancelled'
  recordingUrl?: string
  transcript?: string
  summary?: string
  extractedTasks: ExtractedTask[]
  keyDecisions: string[]
  nextSteps: string[]
  notes?: string
}

export interface ExtractedTask {
  id: string
  title: string
  assignee?: string
  dueDate?: string
  priority: 'low' | 'medium' | 'high'
  category: 'fundament' | 'urgent' | 'client'
  approved: boolean
  createdFromMeeting: string
}

// Mock meetings
export const mockMeetings: Meeting[] = [
  {
    id: 'm1',
    projectId: 'pizzeria-milano',
    title: 'Weekly Check-in KW 49',
    date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2), // 2 days ago
    duration: 45,
    attendees: ['Mitch', 'Max', 'Marco (Kunde)'],
    type: 'weekly',
    status: 'completed',
    summary: 'Fortschritt beim ICP besprochen. Kunde bestätigt Zielgruppe 30-45. Landing Page muss noch diese Woche live gehen.',
    extractedTasks: [
      { id: 'et1', title: 'ICP Altersgruppe auf 30-45 anpassen', assignee: 'Max', priority: 'medium', category: 'fundament', approved: true, createdFromMeeting: 'm1' },
      { id: 'et2', title: 'Landing Page live schalten', assignee: 'Tobi', dueDate: 'Diese Woche', priority: 'high', category: 'urgent', approved: true, createdFromMeeting: 'm1' },
      { id: 'et3', title: 'Social Media Accounts erstellen', assignee: 'Kunde', priority: 'medium', category: 'client', approved: false, createdFromMeeting: 'm1' },
    ],
    keyDecisions: [
      'Zielgruppe wird auf 30-45 Jahre eingegrenzt',
      'Launch-Termin bleibt 15. Januar',
      'Instagram wird primärer Kanal'
    ],
    nextSteps: [
      'Max passt ICP an',
      'Tobi bereitet Landing Page für Go-Live vor',
      'Marco erstellt Unternehmens-Accounts'
    ],
    notes: 'Kunde war sehr zufrieden mit dem Fortschritt. Besonders die Brand Identity hat gefallen.'
  },
  {
    id: 'm2',
    projectId: 'pizzeria-milano',
    title: 'Brand Review Session',
    date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 7), // 1 week ago
    duration: 60,
    attendees: ['Mitch', 'Ellen', 'Marco (Kunde)', 'Lisa (Kunde)'],
    type: 'review',
    status: 'completed',
    summary: 'Brand Identity präsentiert und genehmigt. Kleinere Anpassungen an den Farben gewünscht.',
    extractedTasks: [
      { id: 'et4', title: 'Sekundärfarbe auf wärmeres Rot anpassen', assignee: 'Ellen', priority: 'low', category: 'fundament', approved: true, createdFromMeeting: 'm2' },
    ],
    keyDecisions: [
      'Logo final approved',
      'Farbpalette mit Anpassung bestätigt',
      'Tone of Voice: Freundlich, authentisch, regional'
    ],
    nextSteps: [
      'Ellen finalisiert Styleguide',
      'Designsystem dokumentieren'
    ]
  },
  {
    id: 'm3',
    projectId: 'pizzeria-milano',
    title: 'Nächstes Weekly',
    date: new Date(Date.now() + 1000 * 60 * 60 * 24 * 2), // In 2 days
    duration: 30,
    attendees: ['Mitch', 'Max', 'Marco (Kunde)'],
    type: 'weekly',
    status: 'scheduled',
    extractedTasks: [],
    keyDecisions: [],
    nextSteps: []
  },
  {
    id: 'm4',
    projectId: 'tom-eiberger',
    title: 'Kickoff Meeting',
    date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 14), // 2 weeks ago
    duration: 90,
    attendees: ['Mitch', 'Tom Eiberger'],
    type: 'kickoff',
    status: 'completed',
    summary: 'Ausführliches Briefing zu Toms Geschichte und Vision. Self-Mastery als Kern-Positionierung bestätigt.',
    extractedTasks: [
      { id: 'et5', title: 'Personal Brand Map erstellen', assignee: 'Mitch', priority: 'high', category: 'fundament', approved: true, createdFromMeeting: 'm4' },
      { id: 'et6', title: 'Bisherige Testimonials sammeln', assignee: 'Kunde', priority: 'medium', category: 'client', approved: true, createdFromMeeting: 'm4' },
    ],
    keyDecisions: [
      'Fokus auf High-Performer als Zielgruppe',
      'Premium-Pricing beibehalten',
      'Mallorca-Retreats als Kern-Angebot'
    ],
    nextSteps: [
      'Fundament-Bereiche durcharbeiten',
      'Tom liefert bisherige Materialien'
    ]
  }
]

// Helper functions
export function getMeetingsByProject(projectId: string): Meeting[] {
  return mockMeetings.filter(m => m.projectId === projectId)
    .sort((a, b) => b.date.getTime() - a.date.getTime())
}

export function getUpcomingMeetings(projectId: string): Meeting[] {
  return mockMeetings.filter(m => 
    m.projectId === projectId && 
    m.status === 'scheduled' &&
    m.date > new Date()
  ).sort((a, b) => a.date.getTime() - b.date.getTime())
}

export function getCompletedMeetings(projectId: string): Meeting[] {
  return mockMeetings.filter(m => 
    m.projectId === projectId && 
    m.status === 'completed'
  ).sort((a, b) => b.date.getTime() - a.date.getTime())
}

export function getPendingTasks(projectId: string): ExtractedTask[] {
  return mockMeetings
    .filter(m => m.projectId === projectId)
    .flatMap(m => m.extractedTasks)
    .filter(t => !t.approved)
}

export function getMeetingTypeLabel(type: Meeting['type']): string {
  const labels: Record<Meeting['type'], string> = {
    kickoff: 'Kickoff',
    weekly: 'Weekly',
    review: 'Review',
    workshop: 'Workshop',
    'ad-hoc': 'Ad-hoc'
  }
  return labels[type]
}

export function getMeetingTypeColor(type: Meeting['type']): string {
  const colors: Record<Meeting['type'], string> = {
    kickoff: 'purple',
    weekly: 'blue',
    review: 'amber',
    workshop: 'emerald',
    'ad-hoc': 'slate'
  }
  return colors[type]
}

