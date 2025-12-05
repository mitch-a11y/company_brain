// Knowledge Categories
export type KnowledgeCategory = 
  | 'icp' 
  | 'core-offer' 
  | 'pre-offer' 
  | 'value-ladder' 
  | 'channels' 
  | 'messaging'

// Project / Kunde
export interface Project {
  id: string
  name: string
  slug: string
  logo?: string
  industry: string
  createdAt: string
}

// Knowledge Base Entry
export interface KnowledgeEntry {
  id: string
  projectId: string
  category: KnowledgeCategory
  title: string
  content: Record<string, any>
  version: number
  status: 'current' | 'pending_review' | 'archived'
  source: 'agent' | 'manual'
  sourceDetail?: string
  createdAt: string
  updatedAt: string
}

// Version History
export interface KnowledgeVersion {
  id: string
  entryId: string
  version: number
  content: Record<string, any>
  changes: string[]
  createdAt: string
  approvedAt?: string
  approvedBy?: string
}

// Roadmap Milestone
export interface Milestone {
  id: string
  projectId: string
  title: string
  description: string
  phase: 'discovery' | 'strategy' | 'implementation' | 'optimization'
  status: 'completed' | 'in_progress' | 'upcoming'
  dueDate: string
  completedAt?: string
}

// Team Member
export interface TeamMember {
  id: string
  name: string
  avatar: string
  role: string
  type: 'team' | 'client'
}

// Task
export interface Task {
  id: string
  projectId: string
  milestoneId?: string
  title: string
  description?: string
  status: 'todo' | 'in_progress' | 'done'
  priority: 'low' | 'medium' | 'high'
  assignee?: 'team' | 'client'
  assignedTo?: string[] // Array of team member IDs
  dueDate?: string
}

// Activity Feed Item
export interface ActivityItem {
  id: string
  projectId: string
  type: 'knowledge_update' | 'task_completed' | 'milestone_reached' | 'review_needed'
  title: string
  description: string
  category?: KnowledgeCategory
  relatedId?: string
  createdAt: string
}

// Source Channels for Agent
export type SourceChannelType = 'slack' | 'whatsapp' | 'video_call' | 'email' | 'notes'

export interface SourceChannel {
  id: string
  projectId: string
  type: SourceChannelType
  name: string
  connected: boolean
  lastSync?: string
  config?: {
    channelId?: string
    phoneNumber?: string
    email?: string
  }
}

// Raw input from channels that agent processes
export interface SourceMessage {
  id: string
  projectId: string
  channelId: string
  channelType: SourceChannelType
  content: string
  sender: {
    name: string
    type: 'team' | 'client'
    avatar?: string
  }
  timestamp: string
  processed: boolean
  insightId?: string // Links to generated insight
}

// Agent-generated insight/suggestion
export interface AgentInsight {
  id: string
  projectId: string
  sourceMessages: string[] // IDs of source messages
  targetCategory: KnowledgeCategory
  type: 'new' | 'update' | 'conflict'
  title: string
  summary: string
  suggestedChanges: {
    field: string
    oldValue?: string | string[]
    newValue: string | string[]
    reasoning: string
  }[]
  confidence: number // 0-100
  status: 'pending' | 'approved' | 'rejected' | 'needs_edit'
  reviewedBy?: string
  reviewedAt?: string
  createdAt: string
}

// Review Task (auto-generated when insight is created)
export interface ReviewTask {
  id: string
  projectId: string
  insightId: string
  assignedTo: string // Team member ID
  priority: 'low' | 'medium' | 'high'
  status: 'pending' | 'in_review' | 'completed'
  dueDate?: string
  createdAt: string
}

// Channel Metadata
export const channelMeta: Record<SourceChannelType, { icon: string; title: string; color: string }> = {
  'slack': { icon: '💬', title: 'Slack', color: 'bg-purple-500' },
  'whatsapp': { icon: '📱', title: 'WhatsApp', color: 'bg-green-500' },
  'video_call': { icon: '🎥', title: 'Video Call', color: 'bg-blue-500' },
  'email': { icon: '📧', title: 'E-Mail', color: 'bg-red-500' },
  'notes': { icon: '📝', title: 'Notizen', color: 'bg-amber-500' }
}

// Category Metadata
export const categoryMeta: Record<KnowledgeCategory, { icon: string; title: string; description: string }> = {
  'icp': {
    icon: '🎯',
    title: 'Idealer Kunde (ICP)',
    description: 'Definition des idealen Kundenprofils'
  },
  'core-offer': {
    icon: '💎',
    title: 'Core-Angebot',
    description: 'Das Hauptangebot und Kernleistung'
  },
  'pre-offer': {
    icon: '🎁',
    title: 'Pre-Angebot',
    description: 'Einstiegsangebote und Lead Magnets'
  },
  'value-ladder': {
    icon: '📈',
    title: 'Value-Ladder',
    description: 'Produkttreppe und Upsell-Strategie'
  },
  'channels': {
    icon: '📢',
    title: 'Kanäle',
    description: 'Marketing- und Vertriebskanäle'
  },
  'messaging': {
    icon: '💬',
    title: 'Messaging',
    description: 'Kernbotschaften und Kommunikation'
  }
}

// Phase Metadata
export const phaseMeta: Record<Milestone['phase'], { title: string; color: string }> = {
  'discovery': { title: 'Discovery', color: 'bg-purple-500' },
  'strategy': { title: 'Strategie', color: 'bg-blue-500' },
  'implementation': { title: 'Umsetzung', color: 'bg-green-500' },
  'optimization': { title: 'Optimierung', color: 'bg-orange-500' }
}
