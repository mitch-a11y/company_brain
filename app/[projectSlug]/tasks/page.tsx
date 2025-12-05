'use client'

import { useState, DragEvent, useRef, useEffect } from 'react'
import { useParams } from 'next/navigation'
import { Header } from '@/components/layout/Header'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { getProjectBySlug, projects } from '@/lib/projects-data'
import { fundamentBereiche } from '@/lib/fundament-types'
import { mockTasks, mockMilestones, allMembers, getMemberById } from '@/lib/mock-data'
import type { Task, TeamMember } from '@/lib/types'
import { formatDate, cn } from '@/lib/utils'
import { 
  Check, 
  Circle, 
  Clock, 
  User, 
  Users, 
  Flag,
  Plus,
  GripVertical,
  X,
  ChevronRight,
  ChevronDown,
  ExternalLink,
  Layers,
  Rocket,
  TrendingUp,
  Lock,
  Sparkles,
  AlertCircle,
  CheckCircle2,
  UserPlus,
  Calendar,
  Zap,
  // Fundament Icons
  Crosshair,
  Award,
  Palette,
  MessageCircle,
  Compass,
  Package,
  BarChart3,
  CreditCard,
  Radio,
  FileText,
  Magnet
} from 'lucide-react'
import Link from 'next/link'
import { GeniusFloatingHelper } from '@/components/GeniusHelper'

const priorityConfig = {
  high: { label: 'Hoch', color: 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400' },
  medium: { label: 'Mittel', color: 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400' },
  low: { label: 'Niedrig', color: 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300' }
}

const statusConfig = {
  todo: { label: 'To Do', icon: Circle, color: 'text-slate-400', bgColor: 'bg-slate-50 dark:bg-slate-800/50' },
  in_progress: { label: 'In Arbeit', icon: Clock, color: 'text-blue-500', bgColor: 'bg-blue-50 dark:bg-blue-900/20' },
  done: { label: 'Erledigt', icon: Check, color: 'text-emerald-500', bgColor: 'bg-emerald-50 dark:bg-emerald-900/20' }
}

// Skill mapping for AI recommendations
const categorySkillMapping: Record<string, string[]> = {
  'strategie': ['Strategie', 'Business Development', 'Consulting'],
  'marketing': ['Marketing', 'Content', 'Social Media', 'Design'],
  'sales': ['Sales', 'Vertrieb', 'Kundenbetreuung'],
  'produkt': ['Produkt', 'Development', 'UX/UI'],
  'team': ['Management', 'HR', 'Operations'],
  'kunde': ['Kundenbetreuung', 'Account Management'],
}

// Team members with skills and availability (extended)
const teamMembersWithDetails: (TeamMember & { 
  skills: string[]; 
  workload: number; // 0-100
  availableSlots: string[];
})[] = [
  { id: 'mitch', name: 'Mitch', avatar: '👨‍💻', role: 'CEO & Strategie', type: 'team', skills: ['Strategie', 'Business Development', 'Sales'], workload: 75, availableSlots: ['Mo 14:00', 'Di 10:00', 'Mi 15:00'] },
  { id: 'ellen', name: 'Ellen', avatar: '👩‍🎨', role: 'Marketing & Design', type: 'team', skills: ['Marketing', 'Content', 'Design', 'Social Media'], workload: 45, availableSlots: ['Mo 09:00', 'Di 14:00', 'Mi 10:00', 'Do 09:00'] },
  { id: 'tobi', name: 'Tobi', avatar: '👨‍💼', role: 'Sales & Consulting', type: 'team', skills: ['Sales', 'Vertrieb', 'Consulting', 'Kundenbetreuung'], workload: 60, availableSlots: ['Di 11:00', 'Mi 14:00', 'Do 10:00'] },
  { id: 'lisa', name: 'Lisa', avatar: '👩‍💻', role: 'Produkt & UX', type: 'team', skills: ['Produkt', 'UX/UI', 'Development'], workload: 85, availableSlots: ['Fr 10:00'] },
]

const bereichIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  'das-echte-business': Crosshair,
  'icp': User,
  'positionierung': Award,
  'brand-identity': Palette,
  'kernbotschaft': MessageCircle,
  'vision-werte': Compass,
  'core-angebot': Package,
  'value-ladder': BarChart3,
  'pricing': CreditCard,
  'kanaele': Radio,
  'content-formate': FileText,
  'lead-generierung': Magnet,
}

const bereichPrefixes: Record<string, string> = {
  'das-echte-business': 'F1',
  'icp': 'F2',
  'positionierung': 'F3',
  'brand-identity': 'F4',
  'kernbotschaft': 'F5',
  'vision-werte': 'F6',
  'core-angebot': 'F7',
  'value-ladder': 'F8',
  'pricing': 'F9',
  'kanaele': 'F10',
  'content-formate': 'F11',
  'lead-generierung': 'F12',
}

// Get category from milestone
const getCategoryFromMilestone = (milestoneId?: string): string => {
  if (!milestoneId) return 'strategie'
  if (milestoneId.includes('marketing') || milestoneId.startsWith('F4') || milestoneId.startsWith('F5') || milestoneId.startsWith('F10') || milestoneId.startsWith('F11')) return 'marketing'
  if (milestoneId.includes('sales') || milestoneId.startsWith('F12')) return 'sales'
  if (milestoneId.includes('produkt') || milestoneId.startsWith('F7') || milestoneId.startsWith('F8')) return 'produkt'
  if (milestoneId.includes('team')) return 'team'
  return 'strategie'
}

// Extended mock tasks with Fundament assignments
const extendedTasks: Task[] = [
  ...mockTasks,
  // Tasks without assignees (for AI suggestion demo)
  { id: 't-f1-1', title: 'Echtes Geschäft definieren', description: 'Was ist das wirkliche Business?', status: 'in_progress', priority: 'high', milestoneId: 'F1-business' },
  { id: 't-f1-2', title: 'Skill-Bedarf analysieren', description: 'Welche Skills werden benötigt?', status: 'todo', priority: 'medium', milestoneId: 'F1-business' },
  { id: 't-f2-1', title: 'ICP Interview durchführen', description: '3 Ideal-Kunden interviewen', status: 'in_progress', priority: 'high', milestoneId: 'F2-icp' },
  { id: 't-f2-2', title: 'Avatar erstellen', description: 'Persona-Dokument anlegen', status: 'todo', priority: 'medium', milestoneId: 'F2-icp' },
  { id: 't-f2-3', title: 'Pain Points sammeln', description: 'Top 10 Probleme dokumentieren', status: 'todo', priority: 'medium', assignee: 'client', milestoneId: 'F2-icp' },
  { id: 't-f3-1', title: 'Wettbewerber analysieren', description: 'Top 5 Konkurrenten recherchieren', status: 'done', priority: 'medium', assignee: 'team', assignedTo: ['ellen'], milestoneId: 'F3-position' },
  { id: 't-f3-2', title: 'USP formulieren', description: 'Einzigartiges Verkaufsversprechen', status: 'in_progress', priority: 'high', milestoneId: 'F3-position' },
  { id: 't-f4-1', title: 'Brand Guidelines erstellen', description: 'Farben, Fonts, Tone of Voice', status: 'in_progress', priority: 'medium', milestoneId: 'F4-brand' },
  { id: 't-f4-2', title: 'Logo Varianten auswählen', description: 'Finale Version bestimmen', status: 'todo', priority: 'high', assignee: 'client', milestoneId: 'F4-brand' },
  { id: 't-f9-1', title: 'Pricing-Feedback einarbeiten', description: 'Anpassungen nach Kundenumfrage', status: 'todo', priority: 'medium', milestoneId: 'F9-pricing' },
  // Marketing tasks
  { id: 't-m1', title: 'Erste Ad-Creatives erstellen', description: '3 verschiedene Varianten für A/B Test', status: 'todo', priority: 'medium', milestoneId: 'marketing-launch' },
  { id: 't-m2', title: '10 Reel-Ideen sammeln', description: 'Content-Ideen für die nächsten 2 Wochen', status: 'in_progress', priority: 'medium', milestoneId: 'F11-content' },
  { id: 't-m3', title: 'Foto-Shooting organisieren', description: 'Termin mit Fotografen für Food-Fotos', status: 'in_progress', priority: 'high', assignedTo: ['lisa', 'ellen'], milestoneId: 'F11-content' },
]

type TaskStatus = Task['status']
type FilterCategory = 'all' | 'me' | 'team' | 'client' | string

// AI Recommendation function
function getAIRecommendation(task: Task): { member: typeof teamMembersWithDetails[0]; score: number; reasons: string[] } | null {
  if (task.assignedTo && task.assignedTo.length > 0) return null
  if (task.assignee === 'client') return null
  
  const category = getCategoryFromMilestone(task.milestoneId)
  const requiredSkills = categorySkillMapping[category] || []
  
  let bestMatch: typeof teamMembersWithDetails[0] | null = null
  let bestScore = 0
  let bestReasons: string[] = []
  
  for (const member of teamMembersWithDetails) {
    let score = 0
    const reasons: string[] = []
    
    // Skill match (0-50 points)
    const matchingSkills = member.skills.filter(s => requiredSkills.includes(s))
    const skillScore = (matchingSkills.length / Math.max(requiredSkills.length, 1)) * 50
    score += skillScore
    if (matchingSkills.length > 0) reasons.push(`Skills: ${matchingSkills.join(', ')}`)
    
    // Availability (0-30 points)
    const availabilityScore = ((100 - member.workload) / 100) * 30
    score += availabilityScore
    if (member.workload < 60) reasons.push(`${100 - member.workload}% Kapazität frei`)
    else if (member.workload >= 80) reasons.push(`⚠️ Hohe Auslastung`)
    
    // Available slots (0-20 points)
    if (member.availableSlots.length > 2) {
      score += 20
      reasons.push(`${member.availableSlots.length} freie Slots`)
    } else if (member.availableSlots.length > 0) {
      score += 10
      reasons.push(`Nächster Slot: ${member.availableSlots[0]}`)
    }
    
    if (score > bestScore) {
      bestScore = score
      bestMatch = member
      bestReasons = reasons
    }
  }
  
  return bestMatch ? { member: bestMatch, score: Math.round(bestScore), reasons: bestReasons } : null
}

export default function TasksPage() {
  const params = useParams()
  const projectSlug = params.projectSlug as string
  const project = getProjectBySlug(projectSlug) || projects[0]
  
  const [tasks, setTasks] = useState(extendedTasks)
  const [activeCategory, setActiveCategory] = useState<FilterCategory>('all')
  const [activeFundamentBereich, setActiveFundamentBereich] = useState<string | null>(null)
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    fundament: true,
    launch: false,
    scale: false
  })
  const [draggedTask, setDraggedTask] = useState<Task | null>(null)
  const [dragOverColumn, setDragOverColumn] = useState<TaskStatus | null>(null)
  const [selectedTask, setSelectedTask] = useState<Task | null>(null)
  const [showAssignmentDropdown, setShowAssignmentDropdown] = useState<string | null>(null)
  const [showUnassignedBanner, setShowUnassignedBanner] = useState(true)
  
  const toggleSection = (section: string) => {
    setExpandedSections(prev => ({ ...prev, [section]: !prev[section] }))
  }
  
  // Count unassigned tasks
  const unassignedTasks = tasks.filter(t => 
    !t.assignedTo?.length && 
    t.assignee !== 'client' && 
    t.status !== 'done'
  )
  
  // Filter tasks
  const filteredTasks = tasks.filter(task => {
    if (activeCategory === 'me') {
      if (task.assignee !== 'team') return false
    } else if (activeCategory === 'team') {
      if (task.assignee !== 'team') return false
    } else if (activeCategory === 'client') {
      if (task.assignee !== 'client') return false
    }
    
    if (activeFundamentBereich) {
      const prefix = bereichPrefixes[activeFundamentBereich]
      if (!task.milestoneId?.startsWith(prefix)) return false
    }
    
    return true
  })
  
  const updateTaskStatus = (taskId: string, newStatus: TaskStatus) => {
    setTasks(prev => prev.map(task => 
      task.id === taskId ? { ...task, status: newStatus } : task
    ))
  }
  
  const updateTaskAssignees = (taskId: string, memberIds: string[]) => {
    setTasks(prev => prev.map(task => {
      if (task.id !== taskId) return task
      const members = memberIds.map(id => getMemberById(id) || teamMembersWithDetails.find(m => m.id === id)).filter(Boolean) as TeamMember[]
      const hasTeam = members.some(m => m.type === 'team')
      const hasClient = members.some(m => m.type === 'client')
      let assignee: Task['assignee'] = undefined
      if (hasTeam && !hasClient) assignee = 'team'
      else if (hasClient && !hasTeam) assignee = 'client'
      else if (hasTeam && hasClient) assignee = 'team'
      return { ...task, assignedTo: memberIds, assignee }
    }))
    setShowAssignmentDropdown(null)
  }
  
  const assignAIRecommendation = (taskId: string) => {
    const task = tasks.find(t => t.id === taskId)
    if (!task) return
    const rec = getAIRecommendation(task)
    if (rec) {
      updateTaskAssignees(taskId, [rec.member.id])
    }
  }
  
  const assignAllUnassigned = () => {
    unassignedTasks.forEach(task => {
      const rec = getAIRecommendation(task)
      if (rec) {
        updateTaskAssignees(task.id, [rec.member.id])
      }
    })
  }
  
  const getMilestoneName = (milestoneId?: string): string | null => {
    if (!milestoneId) return null
    for (const [key, prefix] of Object.entries(bereichPrefixes)) {
      if (milestoneId.startsWith(prefix)) {
        const bereich = fundamentBereiche.find(b => b.key === key)
        return bereich?.shortTitle || null
      }
    }
    return mockMilestones.find(m => m.id === milestoneId)?.title ?? null
  }
  
  // Drag handlers
  const handleDragStart = (e: DragEvent<HTMLDivElement>, task: Task) => {
    setDraggedTask(task)
    e.dataTransfer.effectAllowed = 'move'
    if (e.currentTarget) e.currentTarget.style.opacity = '0.5'
  }
  
  const handleDragEnd = (e: DragEvent<HTMLDivElement>) => {
    if (e.currentTarget) e.currentTarget.style.opacity = '1'
    setDraggedTask(null)
    setDragOverColumn(null)
  }
  
  const handleDragOver = (e: DragEvent<HTMLDivElement>, status: TaskStatus) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
    setDragOverColumn(status)
  }
  
  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    const relatedTarget = e.relatedTarget as HTMLElement
    if (!e.currentTarget.contains(relatedTarget)) setDragOverColumn(null)
  }
  
  const handleDrop = (e: DragEvent<HTMLDivElement>, newStatus: TaskStatus) => {
    e.preventDefault()
    if (draggedTask && draggedTask.status !== newStatus) {
      updateTaskStatus(draggedTask.id, newStatus)
    }
    setDraggedTask(null)
    setDragOverColumn(null)
  }
  
  const todoTasks = filteredTasks.filter(t => t.status === 'todo')
  const inProgressTasks = filteredTasks.filter(t => t.status === 'in_progress')
  const doneTasks = filteredTasks.filter(t => t.status === 'done')
  
  const columns: { status: TaskStatus; tasks: Task[] }[] = [
    { status: 'todo', tasks: todoTasks },
    { status: 'in_progress', tasks: inProgressTasks },
    { status: 'done', tasks: doneTasks }
  ]
  
  const activeBereichInfo = activeFundamentBereich 
    ? fundamentBereiche.find(b => b.key === activeFundamentBereich)
    : null
  
  const categoryCounts = {
    all: tasks.length,
    me: tasks.filter(t => t.assignee === 'team').length,
    team: tasks.filter(t => t.assignee === 'team').length,
    client: tasks.filter(t => t.assignee === 'client').length,
  }
  
  const getBereichTaskCount = (bereichKey: string) => {
    const prefix = bereichPrefixes[bereichKey]
    return tasks.filter(t => t.milestoneId?.startsWith(prefix)).length
  }
  
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <Header 
        breadcrumbs={[
          { label: project.name, href: `/${project.slug}` },
          { label: 'Tasks' }
        ]} 
      />
      
      <div className="flex">
        {/* Left Sidebar */}
        <div className="w-60 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 min-h-[calc(100vh-56px)] p-3 overflow-y-auto">
          <div className="space-y-1 mb-4">
            <p className="text-xs font-medium text-slate-400 dark:text-slate-500 uppercase tracking-wide px-3 mb-2">Tasks</p>
            
            {[
              { key: 'all', label: 'Alle Tasks', icon: Flag, count: categoryCounts.all },
              { key: 'me', label: 'Meine Tasks', icon: User, count: categoryCounts.me },
              { key: 'team', label: 'Team Tasks', icon: Users, count: categoryCounts.team },
              { key: 'client', label: 'Kunden Tasks', icon: User, count: categoryCounts.client },
            ].map(item => {
              const Icon = item.icon
              return (
                <button
                  key={item.key}
                  onClick={() => { setActiveCategory(item.key); setActiveFundamentBereich(null) }}
                  className={cn(
                    "w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-all",
                    activeCategory === item.key && !activeFundamentBereich
                      ? "bg-[#F86A1B] text-white"
                      : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                  )}
                >
                  <div className="flex items-center gap-2">
                    <Icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </div>
                  <span className={cn(
                    "text-xs px-1.5 py-0.5 rounded-full",
                    activeCategory === item.key && !activeFundamentBereich
                      ? "bg-white/20"
                      : "bg-slate-100 dark:bg-slate-700"
                  )}>{item.count}</span>
                </button>
              )
            })}
          </div>
          
          {/* Fundament Section */}
          <div className="border-t border-slate-200 dark:border-slate-700 pt-4">
            <button
              onClick={() => toggleSection('fundament')}
              className="w-full flex items-center justify-between px-3 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg"
            >
              <div className="flex items-center gap-2">
                <Layers className="h-4 w-4 text-[#F86A1B]" />
                <span>Fundament</span>
              </div>
              <ChevronDown className={cn(
                "h-4 w-4 text-slate-400 transition-transform",
                !expandedSections.fundament && "-rotate-90"
              )} />
            </button>
            
            {expandedSections.fundament && (
              <div className="mt-1 space-y-0.5 ml-2">
                {fundamentBereiche.map(bereich => {
                  const Icon = bereichIcons[bereich.key] || Crosshair
                  const taskCount = getBereichTaskCount(bereich.key)
                  const isActive = activeFundamentBereich === bereich.key
                  
                  return (
                    <div
                      key={bereich.key}
                      className={cn(
                        "group flex items-center rounded-lg transition-all",
                        isActive
                          ? "bg-orange-50 dark:bg-orange-900/20"
                          : "hover:bg-slate-50 dark:hover:bg-slate-800"
                      )}
                    >
                      <button
                        onClick={() => {
                          setActiveFundamentBereich(isActive ? null : bereich.key)
                          setActiveCategory('all')
                        }}
                        className="flex-1 flex items-center gap-2 px-2 py-1.5 text-left"
                      >
                        <Icon className={cn(
                          "h-3.5 w-3.5",
                          isActive ? "text-[#F86A1B]" : "text-slate-400 dark:text-slate-500"
                        )} />
                        <span className={cn(
                          "text-xs truncate",
                          isActive 
                            ? "text-[#F86A1B] font-medium" 
                            : "text-slate-600 dark:text-slate-400"
                        )}>
                          {bereich.shortTitle}
                        </span>
                        {taskCount > 0 && (
                          <span className={cn(
                            "text-[10px] px-1.5 py-0.5 rounded-full ml-auto",
                            isActive
                              ? "bg-[#F86A1B]/20 text-[#F86A1B]"
                              : "bg-slate-100 dark:bg-slate-700 text-slate-500"
                          )}>
                            {taskCount}
                          </span>
                        )}
                      </button>
                      <Link
                        href={`/${project.slug}/fundament/${bereich.key}`}
                        className={cn(
                          "p-1 mr-1 rounded opacity-0 group-hover:opacity-100 transition-opacity",
                          "hover:bg-slate-200 dark:hover:bg-slate-700"
                        )}
                        title={`${bereich.shortTitle} bearbeiten`}
                      >
                        <ExternalLink className="h-3 w-3 text-slate-400" />
                      </Link>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
          
          {/* Launch Section */}
          <div className="border-t border-slate-200 dark:border-slate-700 pt-4 mt-4">
            <button className="w-full flex items-center justify-between px-3 py-2 text-sm font-medium text-slate-400 dark:text-slate-500 rounded-lg cursor-not-allowed">
              <div className="flex items-center gap-2">
                <Rocket className="h-4 w-4" />
                <span>Launch</span>
              </div>
              <div className="flex items-center gap-1">
                <Lock className="h-3 w-3" />
                <span className="text-[10px] bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded">Coming Soon</span>
              </div>
            </button>
          </div>
          
          {/* Scale Section */}
          <div className="border-t border-slate-200 dark:border-slate-700 pt-4 mt-4">
            <button className="w-full flex items-center justify-between px-3 py-2 text-sm font-medium text-slate-400 dark:text-slate-500 rounded-lg cursor-not-allowed">
              <div className="flex items-center gap-2">
                <TrendingUp className="h-4 w-4" />
                <span>Scale</span>
              </div>
              <div className="flex items-center gap-1">
                <Lock className="h-3 w-3" />
                <span className="text-[10px] bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded">Coming Soon</span>
              </div>
            </button>
          </div>
        </div>
        
        {/* Main Content */}
        <div className="flex-1 p-6">
          {/* Unassigned Tasks Banner */}
          {showUnassignedBanner && unassignedTasks.length > 0 && (
            <div className="mb-4 p-4 bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 rounded-xl border border-amber-200 dark:border-amber-800">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-amber-100 dark:bg-amber-900/40 rounded-lg">
                    <AlertCircle className="h-5 w-5 text-amber-600 dark:text-amber-400" />
                  </div>
                  <div>
                    <p className="font-medium text-amber-900 dark:text-amber-200">
                      {unassignedTasks.length} Tasks ohne Verantwortlichen
                    </p>
                    <p className="text-sm text-amber-700 dark:text-amber-400">
                      Genius kann passende Teammitglieder vorschlagen
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button 
                    onClick={assignAllUnassigned}
                    className="gap-2 bg-amber-500 hover:bg-amber-600 text-white"
                    size="sm"
                  >
                    <Sparkles className="h-4 w-4" />
                    Alle zuweisen
                  </Button>
                  <button 
                    onClick={() => setShowUnassignedBanner(false)}
                    className="p-1 hover:bg-amber-200 dark:hover:bg-amber-800 rounded"
                  >
                    <X className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                  </button>
                </div>
              </div>
            </div>
          )}
          
          <div className="mb-4 flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold text-slate-900 dark:text-white">
                  {activeBereichInfo ? activeBereichInfo.shortTitle : 
                   activeCategory === 'all' ? 'Alle Tasks' : 
                   activeCategory === 'me' ? 'Meine Tasks' :
                   activeCategory === 'team' ? 'Team Tasks' : 'Kunden Tasks'}
                </h1>
                {activeBereichInfo && (
                  <Link
                    href={`/${project.slug}/fundament/${activeFundamentBereich}`}
                    className="flex items-center gap-1 text-sm text-[#F86A1B] hover:underline"
                  >
                    <span>Bearbeiten</span>
                    <ExternalLink className="h-3 w-3" />
                  </Link>
                )}
              </div>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {filteredTasks.length} Tasks
                {activeBereichInfo && ` für ${activeBereichInfo.title}`}
              </p>
            </div>
            <Button className="gap-2 bg-[#F86A1B] hover:bg-[#E85A0B]">
              <Plus className="h-4 w-4" />
              Neuer Task
            </Button>
          </div>
          
          {/* Active Bereich Hint */}
          {activeBereichInfo && (
            <div className="mb-4 p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg border border-orange-200 dark:border-orange-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                {(() => {
                  const Icon = bereichIcons[activeFundamentBereich!] || Crosshair
                  return <Icon className="h-4 w-4 text-[#F86A1B]" />
                })()}
                <span className="text-sm text-orange-800 dark:text-orange-300">
                  Tasks für <strong>{activeBereichInfo.shortTitle}</strong>: {activeBereichInfo.description}
                </span>
              </div>
              <button
                onClick={() => setActiveFundamentBereich(null)}
                className="text-orange-600 hover:text-orange-700 dark:text-orange-400"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          )}
          
          {/* Kanban Columns */}
          <div className="grid grid-cols-3 gap-4">
            {columns.map(({ status, tasks: columnTasks }) => {
              const config = statusConfig[status]
              const StatusIcon = config.icon
              const isDropTarget = dragOverColumn === status && draggedTask?.status !== status
              
              return (
                <div
                  key={status}
                  onDragOver={(e) => handleDragOver(e, status)}
                  onDragLeave={handleDragLeave}
                  onDrop={(e) => handleDrop(e, status)}
                  className={cn(
                    "rounded-xl p-4 transition-all duration-200 min-h-[400px]",
                    isDropTarget 
                      ? "bg-amber-50 dark:bg-amber-900/20 ring-2 ring-amber-400 ring-dashed" 
                      : config.bgColor
                  )}
                >
                  <div className="mb-4 flex items-center gap-2">
                    <StatusIcon className={cn("h-4 w-4", config.color)} />
                    <h2 className="font-medium text-slate-700 dark:text-slate-200">{config.label}</h2>
                    <Badge variant={status === 'done' ? 'success' : status === 'in_progress' ? 'info' : 'secondary'}>
                      {columnTasks.length}
                    </Badge>
                  </div>
                  
                  <div className="space-y-3">
                    {columnTasks.map(task => (
                      <TaskCard 
                        key={task.id} 
                        task={task} 
                        onStatusChange={(newStatus) => updateTaskStatus(task.id, newStatus)}
                        onAssigneesChange={(memberIds) => updateTaskAssignees(task.id, memberIds)}
                        milestoneName={getMilestoneName(task.milestoneId)}
                        onDragStart={handleDragStart}
                        onDragEnd={handleDragEnd}
                        isDragging={draggedTask?.id === task.id}
                        isSelected={selectedTask?.id === task.id}
                        onSelect={() => setSelectedTask(selectedTask?.id === task.id ? null : task)}
                        showAssignmentDropdown={showAssignmentDropdown === task.id}
                        onToggleDropdown={() => setShowAssignmentDropdown(showAssignmentDropdown === task.id ? null : task.id)}
                        onAssignAI={() => assignAIRecommendation(task.id)}
                        teamMembers={teamMembersWithDetails}
                      />
                    ))}
                    {columnTasks.length === 0 && (
                      <p className="text-sm text-slate-400 dark:text-slate-500 text-center py-8">
                        {isDropTarget ? 'Hier ablegen' : 'Keine Tasks'}
                      </p>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
      
      {/* Team Assignment Modal */}
      {selectedTask && (
        <TeamAssignmentModal
          task={selectedTask}
          projectName={project.name}
          onClose={() => setSelectedTask(null)}
          onAssign={(memberIds) => {
            updateTaskAssignees(selectedTask.id, memberIds)
          }}
          teamMembers={teamMembersWithDetails}
        />
      )}
      
      <GeniusFloatingHelper context="tasks" />
    </div>
  )
}

function TaskCard({ 
  task, 
  onStatusChange,
  onAssigneesChange,
  milestoneName,
  onDragStart,
  onDragEnd,
  isDragging,
  isSelected,
  onSelect,
  showAssignmentDropdown,
  onToggleDropdown,
  onAssignAI,
  teamMembers
}: { 
  task: Task
  onStatusChange: (status: TaskStatus) => void
  onAssigneesChange: (memberIds: string[]) => void
  milestoneName: string | null
  onDragStart: (e: DragEvent<HTMLDivElement>, task: Task) => void
  onDragEnd: (e: DragEvent<HTMLDivElement>) => void
  isDragging: boolean
  isSelected: boolean
  onSelect: () => void
  showAssignmentDropdown: boolean
  onToggleDropdown: () => void
  onAssignAI: () => void
  teamMembers: typeof teamMembersWithDetails
}) {
  const dropdownRef = useRef<HTMLDivElement>(null)
  const assignedMembers = task.assignedTo?.map(id => getMemberById(id) || teamMembers.find(m => m.id === id)).filter(Boolean) as TeamMember[] || []
  const needsAssignment = !task.assignedTo?.length && task.assignee !== 'client' && task.status !== 'done'
  const aiRecommendation = needsAssignment ? getAIRecommendation(task) : null
  
  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        onToggleDropdown()
      }
    }
    if (showAssignmentDropdown) {
      document.addEventListener('mousedown', handleClickOutside)
      return () => document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [showAssignmentDropdown, onToggleDropdown])
  
  return (
    <Card 
      draggable
      onDragStart={(e) => onDragStart(e as unknown as DragEvent<HTMLDivElement>, task)}
      onDragEnd={onDragEnd as unknown as React.DragEventHandler<HTMLDivElement>}
      className={cn(
        "cursor-grab transition-all hover:shadow-md active:cursor-grabbing select-none relative",
        "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700",
        task.status === 'done' && "opacity-60",
        isDragging && "opacity-50 shadow-lg scale-105",
        isSelected && "ring-2 ring-amber-400",
        needsAssignment && "ring-1 ring-amber-300 dark:ring-amber-700"
      )}
    >
      <CardContent className="p-3">
        <div className="flex items-start gap-2">
          <div className="flex flex-col items-center gap-1">
            <GripVertical className="h-3 w-3 text-slate-300 dark:text-slate-600" />
            <button
              onClick={(e) => {
                e.stopPropagation()
                const statusOrder: TaskStatus[] = ['todo', 'in_progress', 'done']
                const currentIndex = statusOrder.indexOf(task.status)
                const nextStatus = statusOrder[(currentIndex + 1) % statusOrder.length]
                onStatusChange(nextStatus)
              }}
              className={cn(
                "flex h-4 w-4 shrink-0 items-center justify-center rounded-full border-2 transition-colors",
                task.status === 'done' 
                  ? "border-emerald-500 bg-emerald-500" 
                  : "border-slate-300 dark:border-slate-600 hover:border-slate-400"
              )}
            >
              {task.status === 'done' && <Check className="h-2.5 w-2.5 text-white" />}
            </button>
          </div>
          
          <div className="flex-1 min-w-0">
            <p className={cn(
              "text-sm font-medium text-slate-900 dark:text-white",
              task.status === 'done' && "line-through text-slate-500 dark:text-slate-400"
            )}>
              {task.title}
            </p>
            
            {task.description && (
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400 line-clamp-1">
                {task.description}
              </p>
            )}
            
            <div className="mt-2 flex flex-wrap items-center gap-1.5">
              <Badge className={cn("text-[10px] py-0", priorityConfig[task.priority].color)}>
                {priorityConfig[task.priority].label}
              </Badge>
              
              {/* Assignment Button / Display */}
              {assignedMembers.length > 0 ? (
                <button onClick={(e) => { e.stopPropagation(); onSelect() }} className="flex -space-x-1">
                  {assignedMembers.slice(0, 2).map(member => (
                    <div
                      key={member.id}
                      className={cn(
                        "flex h-5 w-5 items-center justify-center rounded-full text-[9px] font-medium border border-white dark:border-slate-800",
                        member.type === 'team' 
                          ? "bg-slate-700 text-white" 
                          : "bg-amber-500 text-white"
                      )}
                      title={member.name}
                    >
                      {member.avatar.slice(0, 2)}
                    </div>
                  ))}
                </button>
              ) : needsAssignment ? (
                <div className="relative" ref={dropdownRef}>
                  <button 
                    onClick={(e) => { e.stopPropagation(); onToggleDropdown() }} 
                    className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 text-[10px] font-medium hover:bg-amber-200 dark:hover:bg-amber-900/50 transition-colors"
                  >
                    <UserPlus className="h-3 w-3" />
                    Zuweisen
                  </button>
                  
                  {/* Assignment Dropdown */}
                  {showAssignmentDropdown && (
                    <div className="absolute left-0 top-full mt-1 z-50 w-72 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
                      {/* AI Recommendation */}
                      {aiRecommendation && (
                        <div className="p-3 bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 border-b border-amber-200 dark:border-amber-800">
                          <div className="flex items-center gap-2 mb-2">
                            <Sparkles className="h-4 w-4 text-amber-500" />
                            <span className="text-xs font-medium text-amber-700 dark:text-amber-300">Genius Empfehlung</span>
                            <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-amber-200 dark:bg-amber-800 text-amber-700 dark:text-amber-300">
                              {aiRecommendation.score}% Match
                            </span>
                          </div>
                          <button
                            onClick={(e) => { e.stopPropagation(); onAssignAI() }}
                            className="w-full flex items-center gap-3 p-2 rounded-lg bg-white dark:bg-slate-700 hover:bg-amber-100 dark:hover:bg-amber-900/30 transition-colors"
                          >
                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-700 text-white text-sm">
                              {aiRecommendation.member.avatar}
                            </div>
                            <div className="flex-1 text-left">
                              <p className="text-sm font-medium text-slate-900 dark:text-white">{aiRecommendation.member.name}</p>
                              <div className="flex items-center gap-1 text-[10px] text-slate-500 dark:text-slate-400">
                                {aiRecommendation.reasons.slice(0, 2).map((r, i) => (
                                  <span key={i} className="flex items-center gap-0.5">
                                    {r.includes('⚠️') ? r : <><CheckCircle2 className="h-2.5 w-2.5 text-emerald-500" />{r}</>}
                                    {i < 1 && ' • '}
                                  </span>
                                ))}
                              </div>
                            </div>
                            <Zap className="h-4 w-4 text-amber-500" />
                          </button>
                        </div>
                      )}
                      
                      {/* Manual Selection */}
                      <div className="p-2">
                        <p className="text-[10px] font-medium text-slate-500 dark:text-slate-400 uppercase px-2 mb-1">Oder manuell wählen</p>
                        <div className="space-y-0.5 max-h-40 overflow-y-auto">
                          {teamMembers.map(member => (
                            <button
                              key={member.id}
                              onClick={(e) => { e.stopPropagation(); onAssigneesChange([member.id]) }}
                              className="w-full flex items-center gap-2 p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                            >
                              <div className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-700 text-white text-xs">
                                {member.avatar}
                              </div>
                              <div className="flex-1 text-left">
                                <p className="text-xs font-medium text-slate-900 dark:text-white">{member.name}</p>
                              </div>
                              {/* Workload indicator */}
                              <div className="flex items-center gap-1">
                                {[...Array(5)].map((_, i) => (
                                  <div
                                    key={i}
                                    className={cn(
                                      "h-1.5 w-1.5 rounded-full",
                                      i < Math.ceil(member.workload / 20) 
                                        ? member.workload >= 80 ? "bg-red-400" : member.workload >= 60 ? "bg-amber-400" : "bg-emerald-400"
                                        : "bg-slate-200 dark:bg-slate-600"
                                    )}
                                  />
                                ))}
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <button onClick={(e) => { e.stopPropagation(); onSelect() }} className="text-slate-400 hover:text-slate-600">
                  <Users className="h-3.5 w-3.5" />
                </button>
              )}
              
              {milestoneName && (
                <Badge variant="secondary" className="text-[10px] py-0 gap-0.5">
                  <Flag className="h-2.5 w-2.5" />
                  {milestoneName}
                </Badge>
              )}
            </div>
            
            {task.dueDate && (
              <p className="mt-1.5 flex items-center gap-1 text-[10px] text-slate-400">
                <Clock className="h-2.5 w-2.5" />
                {formatDate(task.dueDate)}
              </p>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function TeamAssignmentModal({
  task,
  projectName,
  onClose,
  onAssign,
  teamMembers
}: {
  task: Task
  projectName: string
  onClose: () => void
  onAssign: (memberIds: string[]) => void
  teamMembers: typeof teamMembersWithDetails
}) {
  const [selectedMembers, setSelectedMembers] = useState<string[]>(task.assignedTo || [])
  const aiRecommendation = getAIRecommendation(task)
  
  const clientMembers = allMembers.filter(m => m.type === 'client')
  
  const toggleMember = (memberId: string) => {
    setSelectedMembers(prev => 
      prev.includes(memberId) ? prev.filter(id => id !== memberId) : [...prev, memberId]
    )
  }
  
  const handleSave = () => { onAssign(selectedMembers); onClose() }
  
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full max-w-md mx-4 overflow-hidden border border-slate-200 dark:border-slate-700">
        <div className="p-4 border-b border-slate-200 dark:border-slate-700">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Team zuweisen</h3>
            <button onClick={onClose} className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800">
              <X className="h-5 w-5 text-slate-400" />
            </button>
          </div>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{task.title}</p>
        </div>
        
        {/* AI Recommendation */}
        {aiRecommendation && !task.assignedTo?.length && (
          <div className="p-4 bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 border-b border-amber-200 dark:border-amber-800">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="h-4 w-4 text-amber-500" />
              <span className="text-sm font-medium text-amber-700 dark:text-amber-300">Genius Empfehlung</span>
            </div>
            <button
              onClick={() => { setSelectedMembers([aiRecommendation.member.id]) }}
              className={cn(
                "w-full flex items-center gap-3 p-3 rounded-lg transition-colors border",
                selectedMembers.includes(aiRecommendation.member.id)
                  ? "bg-amber-100 dark:bg-amber-900/50 border-amber-400"
                  : "bg-white dark:bg-slate-700 border-transparent hover:bg-amber-100 dark:hover:bg-amber-900/30"
              )}
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-700 text-white">
                {aiRecommendation.member.avatar}
              </div>
              <div className="flex-1 text-left">
                <div className="flex items-center gap-2">
                  <p className="font-medium text-slate-900 dark:text-white">{aiRecommendation.member.name}</p>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-amber-200 dark:bg-amber-800 text-amber-700 dark:text-amber-300">
                    {aiRecommendation.score}% Match
                  </span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">{aiRecommendation.member.role}</p>
                <div className="flex flex-wrap gap-1 mt-1">
                  {aiRecommendation.reasons.map((r, i) => (
                    <span key={i} className="text-[10px] px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-600 text-slate-600 dark:text-slate-300">
                      {r}
                    </span>
                  ))}
                </div>
              </div>
              {selectedMembers.includes(aiRecommendation.member.id) && (
                <CheckCircle2 className="h-5 w-5 text-amber-500" />
              )}
            </button>
          </div>
        )}
        
        <div className="p-4 max-h-[350px] overflow-y-auto">
          <div className="mb-4">
            <div className="flex items-center gap-2 mb-2">
              <Users className="h-4 w-4 text-slate-600 dark:text-slate-400" />
              <h4 className="text-sm font-medium text-slate-700 dark:text-slate-300">Digital Sun Team</h4>
            </div>
            <div className="space-y-1">
              {teamMembers.map(member => (
                <MemberRowWithWorkload 
                  key={member.id} 
                  member={member} 
                  isSelected={selectedMembers.includes(member.id)} 
                  onToggle={() => toggleMember(member.id)} 
                />
              ))}
            </div>
          </div>
          
          <div>
            <div className="flex items-center gap-2 mb-2">
              <User className="h-4 w-4 text-amber-600" />
              <h4 className="text-sm font-medium text-slate-700 dark:text-slate-300">Kunde - {projectName}</h4>
            </div>
            <div className="space-y-1">
              {clientMembers.map(member => (
                <MemberRow key={member.id} member={member} isSelected={selectedMembers.includes(member.id)} onToggle={() => toggleMember(member.id)} />
              ))}
            </div>
          </div>
        </div>
        
        <div className="p-4 border-t border-slate-200 dark:border-slate-700 flex gap-3">
          <Button variant="outline" onClick={onClose} className="flex-1">Abbrechen</Button>
          <Button onClick={handleSave} className="flex-1 bg-[#F86A1B] hover:bg-[#E85A0B]">Speichern</Button>
        </div>
      </div>
    </div>
  )
}

function MemberRowWithWorkload({ 
  member, 
  isSelected, 
  onToggle 
}: { 
  member: typeof teamMembersWithDetails[0]
  isSelected: boolean
  onToggle: () => void 
}) {
  return (
    <button
      onClick={onToggle}
      className={cn(
        "w-full flex items-center gap-3 p-2 rounded-lg transition-all",
        isSelected ? "bg-amber-50 dark:bg-amber-900/30 ring-1 ring-amber-400" : "hover:bg-slate-50 dark:hover:bg-slate-800"
      )}
    >
      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-700 text-white text-xs">
        {member.avatar}
      </div>
      <div className="flex-1 text-left">
        <p className="text-sm font-medium text-slate-900 dark:text-white">{member.name}</p>
        <p className="text-xs text-slate-500 dark:text-slate-400">{member.role}</p>
      </div>
      <div className="flex flex-col items-end gap-1">
        {/* Workload bar */}
        <div className="flex items-center gap-1">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className={cn(
                "h-1.5 w-1.5 rounded-full",
                i < Math.ceil(member.workload / 20) 
                  ? member.workload >= 80 ? "bg-red-400" : member.workload >= 60 ? "bg-amber-400" : "bg-emerald-400"
                  : "bg-slate-200 dark:bg-slate-600"
              )}
            />
          ))}
        </div>
        <span className="text-[10px] text-slate-400">{member.availableSlots[0] || 'Keine Slots'}</span>
      </div>
      <div className={cn(
        "h-4 w-4 rounded-full border-2 flex items-center justify-center",
        isSelected ? "border-amber-500 bg-amber-500" : "border-slate-300 dark:border-slate-600"
      )}>
        {isSelected && <Check className="h-2.5 w-2.5 text-white" />}
      </div>
    </button>
  )
}

function MemberRow({ member, isSelected, onToggle }: { member: TeamMember; isSelected: boolean; onToggle: () => void }) {
  return (
    <button
      onClick={onToggle}
      className={cn(
        "w-full flex items-center gap-3 p-2 rounded-lg transition-all",
        isSelected ? "bg-amber-50 dark:bg-amber-900/30 ring-1 ring-amber-400" : "hover:bg-slate-50 dark:hover:bg-slate-800"
      )}
    >
      <div className={cn(
        "flex h-8 w-8 items-center justify-center rounded-full text-xs font-medium",
        member.type === 'team' ? "bg-slate-700 text-white" : "bg-amber-500 text-white"
      )}>
        {member.avatar}
      </div>
      <div className="flex-1 text-left">
        <p className="text-sm font-medium text-slate-900 dark:text-white">{member.name}</p>
        <p className="text-xs text-slate-500 dark:text-slate-400">{member.role}</p>
      </div>
      <div className={cn(
        "h-4 w-4 rounded-full border-2 flex items-center justify-center",
        isSelected ? "border-amber-500 bg-amber-500" : "border-slate-300 dark:border-slate-600"
      )}>
        {isSelected && <Check className="h-2.5 w-2.5 text-white" />}
      </div>
    </button>
  )
}
