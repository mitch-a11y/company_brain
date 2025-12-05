// Comments System Types and Mock Data

export interface Comment {
  id: string
  entityType: 'fundament' | 'task' | 'meeting' | 'general'
  entityId: string
  projectId: string
  authorId: string
  authorName: string
  authorAvatar?: string
  content: string
  createdAt: Date
  updatedAt?: Date
  replies?: Comment[]
  mentions?: string[] // User IDs
  attachments?: {
    name: string
    url: string
    type: 'image' | 'file' | 'link'
  }[]
}

// Mock comments
export const mockComments: Comment[] = [
  {
    id: 'c1',
    entityType: 'fundament',
    entityId: 'icp',
    projectId: 'pizzeria-milano',
    authorId: 'max',
    authorName: 'Max',
    content: 'Ich denke wir sollten den ICP noch genauer definieren. Die Altersgruppe 28-45 ist sehr breit. @Mitch was denkst du?',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
    mentions: ['mitch'],
  },
  {
    id: 'c2',
    entityType: 'fundament',
    entityId: 'icp',
    projectId: 'pizzeria-milano',
    authorId: 'mitch',
    authorName: 'Mitch',
    content: 'Stimmt, lass uns das im nächsten Call mit dem Kunden besprechen. Ich vermute 30-40 wäre präziser.',
    createdAt: new Date(Date.now() - 1000 * 60 * 60), // 1 hour ago
  },
  {
    id: 'c3',
    entityType: 'fundament',
    entityId: 'brand-identity',
    projectId: 'pizzeria-milano',
    authorId: 'ellen',
    authorName: 'Ellen',
    content: 'Die Farbpalette gefällt mir sehr gut! 🎨 Passt perfekt zum italienischen Flair.',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 day ago
  },
  {
    id: 'c4',
    entityType: 'task',
    entityId: 't1',
    projectId: 'pizzeria-milano',
    authorId: 'tobi',
    authorName: 'Tobi',
    content: 'Landing Page ist live! Link: https://pizzeria-milano.de',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 48), // 2 days ago
    attachments: [
      { name: 'screenshot.png', url: '#', type: 'image' }
    ]
  },
  {
    id: 'c5',
    entityType: 'fundament',
    entityId: 'pricing',
    projectId: 'tom-eiberger',
    authorId: 'mitch',
    authorName: 'Mitch',
    content: 'Tom hat im letzten Call bestätigt, dass 15.000€ für das Intensiv-Coaching fair ist. Kunden zahlen gerne mehr für Premium-Qualität.',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5), // 5 hours ago
  },
]

// Helper functions
export function getCommentsByEntity(entityType: string, entityId: string, projectId: string): Comment[] {
  return mockComments.filter(c => 
    c.entityType === entityType && 
    c.entityId === entityId && 
    c.projectId === projectId
  ).sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
}

export function getCommentsByProject(projectId: string): Comment[] {
  return mockComments.filter(c => c.projectId === projectId)
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
}

export function getRecentComments(projectId: string, limit: number = 5): Comment[] {
  return getCommentsByProject(projectId).slice(0, limit)
}

export function formatTimeAgo(date: Date): string {
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000)
  if (seconds < 60) return 'Gerade eben'
  const minutes = Math.floor(seconds / 60)
  if (minutes < 60) return `vor ${minutes} Min.`
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `vor ${hours} Std.`
  const days = Math.floor(hours / 24)
  if (days < 7) return `vor ${days} Tag${days > 1 ? 'en' : ''}`
  return date.toLocaleDateString('de-DE', { day: 'numeric', month: 'short' })
}

