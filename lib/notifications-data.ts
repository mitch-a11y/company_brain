// Notification Types and Mock Data

export type NotificationType = 
  | 'agent_insight'      // Agent hat etwas gefunden
  | 'task_due'           // Task ist fällig
  | 'task_overdue'       // Task überfällig
  | 'comment'            // Neuer Kommentar
  | 'meeting_scheduled'  // Meeting geplant
  | 'report_ready'       // Wochenbericht fertig
  | 'client_action'      // Kunde hat etwas gemacht
  | 'reminder'           // Erinnerung

export interface Notification {
  id: string
  type: NotificationType
  title: string
  message: string
  projectId?: string
  link?: string
  read: boolean
  createdAt: Date
  priority: 'low' | 'medium' | 'high'
}

export interface NotificationSettings {
  email: {
    enabled: boolean
    digest: 'instant' | 'daily' | 'weekly'
    types: NotificationType[]
  }
  slack: {
    enabled: boolean
    webhookUrl?: string
    types: NotificationType[]
  }
  inApp: {
    enabled: boolean
    sound: boolean
    types: NotificationType[]
  }
}

// Mock notifications
export const mockNotifications: Notification[] = [
  {
    id: '1',
    type: 'agent_insight',
    title: 'Neuer Agent Insight',
    message: 'Der Agent hat eine neue ICP-Erkenntnis aus dem letzten Call extrahiert',
    projectId: 'pizzeria-milano',
    link: '/pizzeria-milano/inbox',
    read: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 5), // 5 min ago
    priority: 'high'
  },
  {
    id: '2',
    type: 'task_due',
    title: 'Task fällig heute',
    message: 'Landing Page Bug fixen ist heute fällig',
    projectId: 'pizzeria-milano',
    link: '/pizzeria-milano/tasks',
    read: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 30), // 30 min ago
    priority: 'high'
  },
  {
    id: '3',
    type: 'comment',
    title: 'Neuer Kommentar',
    message: 'Max hat einen Kommentar bei ICP hinterlassen',
    projectId: 'pizzeria-milano',
    link: '/pizzeria-milano/fundament/icp',
    read: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 60), // 1 hour ago
    priority: 'medium'
  },
  {
    id: '4',
    type: 'report_ready',
    title: 'Wochenbericht fertig',
    message: 'Der Wochenbericht für KW 49 ist bereit zum Ansehen',
    projectId: 'pizzeria-milano',
    link: '/pizzeria-milano/reports',
    read: true,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 day ago
    priority: 'low'
  },
  {
    id: '5',
    type: 'client_action',
    title: 'Kunde aktiv',
    message: 'Tom Eiberger hat seinen YouTube Kanal erstellt',
    projectId: 'tom-eiberger',
    link: '/tom-eiberger',
    read: true,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 48), // 2 days ago
    priority: 'medium'
  }
]

// Default notification settings
export const defaultNotificationSettings: NotificationSettings = {
  email: {
    enabled: true,
    digest: 'daily',
    types: ['agent_insight', 'task_overdue', 'report_ready']
  },
  slack: {
    enabled: false,
    types: ['agent_insight', 'task_due', 'task_overdue']
  },
  inApp: {
    enabled: true,
    sound: false,
    types: ['agent_insight', 'task_due', 'task_overdue', 'comment', 'meeting_scheduled', 'report_ready', 'client_action', 'reminder']
  }
}

// Helper functions
export function getUnreadCount(): number {
  return mockNotifications.filter(n => !n.read).length
}

export function getNotificationsByProject(projectId: string): Notification[] {
  return mockNotifications.filter(n => n.projectId === projectId || !n.projectId)
}

export function getNotificationIcon(type: NotificationType): string {
  const icons: Record<NotificationType, string> = {
    agent_insight: '🤖',
    task_due: '⏰',
    task_overdue: '🚨',
    comment: '💬',
    meeting_scheduled: '📅',
    report_ready: '📊',
    client_action: '👤',
    reminder: '🔔'
  }
  return icons[type]
}

export function getNotificationColor(type: NotificationType): string {
  const colors: Record<NotificationType, string> = {
    agent_insight: 'purple',
    task_due: 'amber',
    task_overdue: 'red',
    comment: 'blue',
    meeting_scheduled: 'green',
    report_ready: 'emerald',
    client_action: 'sky',
    reminder: 'orange'
  }
  return colors[type]
}

