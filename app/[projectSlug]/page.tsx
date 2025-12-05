'use client'

import { useParams } from 'next/navigation'
import { useState } from 'react'
import { Header } from '@/components/layout/Header'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { getProjectBySlug, projects } from '@/lib/projects-data'
import { cn } from '@/lib/utils'
import { 
  ChevronLeft,
  ChevronRight,
  Rocket,
  Video,
  Flag,
  Calendar,
  Clock,
  Phone,
  FileText,
  Zap,
  ArrowRight,
  Plus,
  X,
  CalendarPlus,
  CheckCircle2,
  Circle,
  Users,
  Link as LinkIcon,
  GripVertical,
  User,
  AlertTriangle,
  CheckSquare,
  Square
} from 'lucide-react'
import Link from 'next/link'
import { GeniusFloatingHelper } from '@/components/GeniusHelper'

// Types
interface TeamMember {
  id: string
  name: string
  avatar: string
  role: string
}

interface FundamentRequirement {
  id: string
  bereich: string
  title: string
  status: 'done' | 'in_progress' | 'missing'
  icon: string
}

interface EventChecklist {
  id: string
  title: string
  done: boolean
}

interface RoadmapEvent {
  id: string
  title: string
  date: string
  month: number
  type: 'launch' | 'webinar' | 'milestone' | 'deadline' | 'call' | 'review'
  status: 'planned' | 'in_progress' | 'done'
  description?: string
  owner?: TeamMember
  team?: TeamMember[]
  dependencies?: string[]
  fundpiRequirements?: FundamentRequirement[]
  checklist?: EventChecklist[]
  progress?: number
}

// Mock team members
const teamMembers: TeamMember[] = [
  { id: 't1', name: 'Tom', avatar: '👨‍💼', role: 'CEO' },
  { id: 't2', name: 'Lisa', avatar: '👩‍🎨', role: 'Design' },
  { id: 't3', name: 'Max', avatar: '👨‍💻', role: 'Tech' },
  { id: 't4', name: 'Sarah', avatar: '👩‍💼', role: 'Marketing' },
]

// Month names
const monthNames = ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez']
const fullMonthNames = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember']

// Quarter config
const quarters = [
  { id: 'Q1', label: 'Q1', months: [0, 1, 2], color: 'from-blue-500 to-cyan-500' },
  { id: 'Q2', label: 'Q2', months: [3, 4, 5], color: 'from-emerald-500 to-green-500' },
  { id: 'Q3', label: 'Q3', months: [6, 7, 8], color: 'from-amber-500 to-orange-500' },
  { id: 'Q4', label: 'Q4', months: [9, 10, 11], color: 'from-purple-500 to-pink-500' },
]

// Mock roadmap events with full data
const mockEvents: RoadmapEvent[] = [
  {
    id: 'e1',
    title: 'Content-Sprint Start',
    date: '1. Feb',
    month: 1,
    type: 'milestone',
    status: 'done',
    description: 'Kick-off für den Content-Sprint mit Fokus auf Video-Content',
    owner: teamMembers[0],
    progress: 100,
    checklist: [
      { id: 'c1', title: 'Content-Kalender erstellen', done: true },
      { id: 'c2', title: 'Video-Skripte vorbereiten', done: true },
      { id: 'c3', title: 'Equipment checken', done: true },
    ]
  },
  {
    id: 'e2',
    title: 'Brand Guidelines Final',
    date: '15. Feb',
    month: 1,
    type: 'deadline',
    status: 'done',
    owner: teamMembers[1],
    progress: 100,
  },
  {
    id: 'e3',
    title: 'Webinar: Self-Mastery Intro',
    date: '15. März',
    month: 2,
    type: 'webinar',
    status: 'in_progress',
    description: 'Erstes öffentliches Webinar zur Einführung in Self-Mastery',
    owner: teamMembers[0],
    team: [teamMembers[1], teamMembers[3]],
    progress: 57,
    dependencies: ['e2'],
    fundpiRequirements: [
      { id: 'f1', bereich: 'kernbotschaft', title: 'Kernbotschaft', status: 'done', icon: '💬' },
      { id: 'f2', bereich: 'positionierung', title: 'Positionierung', status: 'done', icon: '🎯' },
      { id: 'f3', bereich: 'core-angebot', title: 'Core Angebot', status: 'in_progress', icon: '📦' },
      { id: 'f4', bereich: 'content-formate', title: 'Content Formate', status: 'missing', icon: '📝' },
    ],
    checklist: [
      { id: 'c1', title: 'Webinar-Slides erstellen', done: true },
      { id: 'c2', title: 'Landing Page bauen', done: true },
      { id: 'c3', title: 'E-Mail Sequenz aufsetzen', done: true },
      { id: 'c4', title: 'Ads schalten', done: true },
      { id: 'c5', title: 'Reminder-Mails vorbereiten', done: false },
      { id: 'c6', title: 'Tech-Check durchführen', done: false },
      { id: 'c7', title: 'Generalprobe', done: false },
    ]
  },
  {
    id: 'e4',
    title: 'Podcast Launch',
    date: '20. März',
    month: 2,
    type: 'launch',
    status: 'planned',
    description: 'Start des Self-Mastery Podcasts auf allen Plattformen',
    owner: teamMembers[0],
    team: [teamMembers[2]],
    progress: 35,
    dependencies: ['e3'],
    checklist: [
      { id: 'c1', title: '10 Episoden aufnehmen', done: true },
      { id: 'c2', title: 'Podcast-Cover designen', done: true },
      { id: 'c3', title: 'Intro/Outro produzieren', done: false },
      { id: 'c4', title: 'Bei Spotify einreichen', done: false },
      { id: 'c5', title: 'Marketing-Assets erstellen', done: false },
    ]
  },
  {
    id: 'e5',
    title: 'Newsletter Start',
    date: '25. März',
    month: 2,
    type: 'milestone',
    status: 'planned',
    owner: teamMembers[3],
    progress: 20,
    dependencies: ['e3'],
  },
  {
    id: 'e6',
    title: 'Kurs-Launch: Level 1',
    date: '10. April',
    month: 3,
    type: 'launch',
    status: 'planned',
    description: 'Launch des ersten Online-Kurses',
    owner: teamMembers[0],
    team: teamMembers,
    progress: 15,
    dependencies: ['e3', 'e4', 'e5'],
    fundpiRequirements: [
      { id: 'f1', bereich: 'core-angebot', title: 'Core Angebot', status: 'done', icon: '📦' },
      { id: 'f2', bereich: 'pricing', title: 'Pricing', status: 'done', icon: '💰' },
      { id: 'f3', bereich: 'value-ladder', title: 'Value Ladder', status: 'in_progress', icon: '📈' },
      { id: 'f4', bereich: 'lead-generierung', title: 'Lead Gen', status: 'missing', icon: '🧲' },
    ],
    checklist: [
      { id: 'c1', title: 'Kurs-Inhalte erstellen', done: true },
      { id: 'c2', title: 'Sales Page bauen', done: false },
      { id: 'c3', title: 'Checkout einrichten', done: false },
      { id: 'c4', title: 'Launch-Emails schreiben', done: false },
      { id: 'c5', title: 'Ads vorbereiten', done: false },
    ]
  },
  {
    id: 'e7',
    title: 'Live Q&A Session',
    date: '20. April',
    month: 3,
    type: 'webinar',
    status: 'planned',
    owner: teamMembers[0],
    progress: 0,
  },
  {
    id: 'e8',
    title: 'Retreat Mallorca',
    date: '15-18. Mai',
    month: 4,
    type: 'milestone',
    status: 'planned',
    owner: teamMembers[0],
    team: [teamMembers[1]],
    progress: 10,
  },
  {
    id: 'e9',
    title: 'Sommerpause',
    date: 'August',
    month: 7,
    type: 'milestone',
    status: 'planned',
    progress: 0,
  },
  {
    id: 'e10',
    title: 'Kurs-Launch: Level 2',
    date: '15. Sep',
    month: 8,
    type: 'launch',
    status: 'planned',
    owner: teamMembers[0],
    progress: 0,
    dependencies: ['e6'],
  },
  {
    id: 'e11',
    title: 'Black Friday Campaign',
    date: '25. Nov',
    month: 10,
    type: 'launch',
    status: 'planned',
    owner: teamMembers[3],
    progress: 0,
  },
]

// Event type config
const eventTypeConfig: Record<string, { icon: any, color: string, bg: string, bgDark: string, label: string }> = {
  launch: { icon: Rocket, color: 'text-orange-500', bg: 'bg-orange-100', bgDark: 'dark:bg-orange-900/30', label: 'Launch' },
  webinar: { icon: Video, color: 'text-purple-500', bg: 'bg-purple-100', bgDark: 'dark:bg-purple-900/30', label: 'Webinar' },
  milestone: { icon: Flag, color: 'text-emerald-500', bg: 'bg-emerald-100', bgDark: 'dark:bg-emerald-900/30', label: 'Meilenstein' },
  deadline: { icon: Clock, color: 'text-red-500', bg: 'bg-red-100', bgDark: 'dark:bg-red-900/30', label: 'Deadline' },
  call: { icon: Phone, color: 'text-blue-500', bg: 'bg-blue-100', bgDark: 'dark:bg-blue-900/30', label: 'Call' },
  review: { icon: FileText, color: 'text-amber-500', bg: 'bg-amber-100', bgDark: 'dark:bg-amber-900/30', label: 'Review' },
}

const statusConfig = {
  planned: { label: 'Geplant', color: 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300' },
  in_progress: { label: 'In Arbeit', color: 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400' },
  done: { label: 'Erledigt', color: 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400' },
}

// Event types for the modal
const eventTypes = [
  { id: 'launch', label: 'Launch', icon: Rocket, color: 'text-orange-500' },
  { id: 'webinar', label: 'Webinar', icon: Video, color: 'text-purple-500' },
  { id: 'milestone', label: 'Meilenstein', icon: Flag, color: 'text-emerald-500' },
  { id: 'deadline', label: 'Deadline', icon: Clock, color: 'text-red-500' },
  { id: 'call', label: 'Call', icon: Phone, color: 'text-blue-500' },
  { id: 'review', label: 'Review', icon: FileText, color: 'text-amber-500' },
] as const

export default function RoadmapPage() {
  const params = useParams()
  const projectSlug = params.projectSlug as string
  const project = getProjectBySlug(projectSlug) || projects[0]
  
  // State
  const [viewMode, setViewMode] = useState<'year' | 'quarter'>('year')
  const [selectedQuarter, setSelectedQuarter] = useState<string>('Q1')
  const [selectedEvent, setSelectedEvent] = useState<RoadmapEvent | null>(null)
  const [showAddModal, setShowAddModal] = useState(false)
  const [events, setEvents] = useState<RoadmapEvent[]>(mockEvents)
  const [draggedEvent, setDraggedEvent] = useState<RoadmapEvent | null>(null)
  const [dragOverMonth, setDragOverMonth] = useState<number | null>(null)
  
  // New event form state
  const [newEvent, setNewEvent] = useState({
    title: '',
    date: '',
    month: new Date().getMonth(),
    type: 'milestone' as RoadmapEvent['type'],
    status: 'planned' as RoadmapEvent['status'],
    description: '',
    owner: null as TeamMember | null,
    dependencies: [] as string[],
  })
  
  const currentMonth = new Date().getMonth()
  const currentYear = new Date().getFullYear()
  
  // Get events by month
  const getEventsByMonth = (month: number) => events.filter(e => e.month === month)
  
  // Get upcoming big events (launches, webinars, milestones only)
  const upcomingBigEvents = events
    .filter(e => ['launch', 'webinar', 'milestone'].includes(e.type) && e.status !== 'done')
    .sort((a, b) => a.month - b.month || a.date.localeCompare(b.date))
    .slice(0, 4)
  
  // Get events with dependencies on a specific event
  const getDependentEvents = (eventId: string) => 
    events.filter(e => e.dependencies?.includes(eventId))
  
  // Drag handlers
  const handleDragStart = (event: RoadmapEvent) => {
    setDraggedEvent(event)
  }
  
  const handleDragOver = (e: React.DragEvent, month: number) => {
    e.preventDefault()
    setDragOverMonth(month)
  }
  
  const handleDragLeave = () => {
    setDragOverMonth(null)
  }
  
  const handleDrop = (targetMonth: number) => {
    if (draggedEvent) {
      setEvents(prev => prev.map(e => 
        e.id === draggedEvent.id ? { ...e, month: targetMonth } : e
      ))
    }
    setDraggedEvent(null)
    setDragOverMonth(null)
  }
  
  // Toggle checklist item
  const toggleChecklistItem = (eventId: string, checklistId: string) => {
    setEvents(prev => prev.map(e => {
      if (e.id === eventId && e.checklist) {
        const updatedChecklist = e.checklist.map(c => 
          c.id === checklistId ? { ...c, done: !c.done } : c
        )
        const doneCount = updatedChecklist.filter(c => c.done).length
        const progress = Math.round((doneCount / updatedChecklist.length) * 100)
        return { ...e, checklist: updatedChecklist, progress }
      }
      return e
    }))
    // Update selected event too
    if (selectedEvent?.id === eventId) {
      setSelectedEvent(prev => {
        if (!prev?.checklist) return prev
        const updatedChecklist = prev.checklist.map(c => 
          c.id === checklistId ? { ...c, done: !c.done } : c
        )
        const doneCount = updatedChecklist.filter(c => c.done).length
        const progress = Math.round((doneCount / updatedChecklist.length) * 100)
        return { ...prev, checklist: updatedChecklist, progress }
      })
    }
  }
  
  // Add new event
  const handleAddEvent = () => {
    if (!newEvent.title.trim()) return
    
    // Convert checklist strings to objects
    const checklistItems = ((newEvent as any).checklist || []).map((title: string, idx: number) => ({
      id: `c${idx + 1}`,
      title,
      done: false
    }))
    
    const event: RoadmapEvent = {
      id: `custom-${Date.now()}`,
      title: newEvent.title,
      date: newEvent.date,
      month: newEvent.month,
      type: newEvent.type,
      status: newEvent.status,
      description: newEvent.description,
      owner: newEvent.owner || undefined,
      dependencies: newEvent.dependencies.length > 0 ? newEvent.dependencies : undefined,
      progress: 0,
      checklist: checklistItems.length > 0 ? checklistItems : undefined,
    }
    
    setEvents(prev => [...prev, event])
    setShowAddModal(false)
    setNewEvent({
      title: '',
      date: '',
      month: currentMonth,
      type: 'milestone',
      status: 'planned',
      description: '',
      owner: null,
      dependencies: [],
    })
  }
  
  // Get current quarter
  const currentQuarter = quarters.find(q => q.months.includes(currentMonth))?.id || 'Q1'
  
  // Get months to display based on view mode
  const displayMonths = viewMode === 'quarter' 
    ? quarters.find(q => q.id === selectedQuarter)?.months || [0, 1, 2]
    : [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <Header 
        breadcrumbs={[
          { label: project.name, href: `/${project.slug}` },
          { label: 'Roadmap' }
        ]} 
      />
      
      <div className="p-6 max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Roadmap {currentYear}</h1>
            <p className="text-slate-500 dark:text-slate-400">Plane und verfolge deine großen Meilensteine</p>
          </div>
          
          <div className="flex items-center gap-3">
            {/* View Toggle */}
            <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
              <button
                onClick={() => setViewMode('year')}
                className={cn(
                  "px-4 py-2 rounded-lg text-sm font-medium transition-all",
                  viewMode === 'year' 
                    ? "bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm" 
                    : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
                )}
              >
                Jahr
              </button>
              <button
                onClick={() => { setViewMode('quarter'); setSelectedQuarter(currentQuarter) }}
                className={cn(
                  "px-4 py-2 rounded-lg text-sm font-medium transition-all",
                  viewMode === 'quarter' 
                    ? "bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm" 
                    : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
                )}
              >
                Quartal
              </button>
            </div>
            
            {/* Quarter Selector (only in quarter view) */}
            {viewMode === 'quarter' && (
              <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
                {quarters.map(q => (
                  <button
                    key={q.id}
                    onClick={() => setSelectedQuarter(q.id)}
                    className={cn(
                      "px-3 py-1.5 rounded-lg text-sm font-medium transition-all",
                      selectedQuarter === q.id 
                        ? `bg-gradient-to-r ${q.color} text-white shadow-sm` 
                        : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
                    )}
                  >
                    {q.label}
                  </button>
                ))}
              </div>
            )}
            
            <button
              onClick={() => setShowAddModal(true)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-400 hover:to-amber-400 text-white text-sm font-medium shadow-lg shadow-orange-500/20 transition-all"
            >
              <Plus className="h-4 w-4" />
              Event hinzufügen
            </button>
          </div>
        </div>
        
        <div className="grid grid-cols-12 gap-6">
          {/* Main Content */}
          <div className="col-span-8">
            {/* Year View */}
            {viewMode === 'year' && (
              <Card 
                className="dark:bg-slate-800 dark:border-slate-700 overflow-hidden"
                onClick={() => setSelectedEvent(null)}
              >
                <CardContent className="p-0">
                  <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800">
                    <h2 className="text-xl font-bold text-slate-900 dark:text-white">Jahresübersicht {currentYear}</h2>
                    <div className="flex items-center gap-2">
                      <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors">
                        <ChevronLeft className="h-5 w-5 text-slate-500 dark:text-slate-400" />
                      </button>
                      <span className="text-base font-bold text-slate-800 dark:text-white px-2">{currentYear}</span>
                      <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors">
                        <ChevronRight className="h-5 w-5 text-slate-500 dark:text-slate-400" />
                      </button>
                    </div>
                  </div>
                  
                  <div className="p-6 bg-slate-50 dark:bg-slate-900/50">
                    <div className="grid grid-cols-4 gap-4">
                      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((monthIdx) => {
                        const monthEvents = getEventsByMonth(monthIdx)
                        const isPast = monthIdx < currentMonth
                        const isCurrent = monthIdx === currentMonth
                        const hasLaunch = monthEvents.some(e => e.type === 'launch')
                        const hasWebinar = monthEvents.some(e => e.type === 'webinar')
                        
                        return (
                          <button
                            key={monthIdx}
                            onClick={() => {
                              setViewMode('quarter')
                              setSelectedQuarter(quarters.find(q => q.months.includes(monthIdx))?.id || 'Q1')
                            }}
                            className={cn(
                              "relative p-4 rounded-2xl border-2 transition-all text-left group min-h-[140px]",
                              isPast && "opacity-60",
                              isCurrent && "ring-2 ring-orange-500 ring-offset-2 dark:ring-offset-slate-900",
                              hasLaunch || hasWebinar
                                ? "border-orange-400 dark:border-orange-500 bg-gradient-to-br from-orange-50 to-amber-50 dark:from-orange-950/50 dark:to-amber-950/30"
                                : "border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800",
                              "hover:shadow-xl hover:scale-[1.02] hover:border-orange-400 dark:hover:border-orange-500"
                            )}
                          >
                            <div className="flex items-center justify-between mb-3">
                              <span className={cn(
                                "text-xl font-bold",
                                isCurrent ? "text-orange-500" : "text-slate-800 dark:text-white"
                              )}>
                                {monthNames[monthIdx]}
                              </span>
                              <div className="flex gap-1">
                                {hasLaunch && <Rocket className="h-5 w-5 text-orange-500" />}
                                {hasWebinar && <Video className="h-5 w-5 text-purple-500" />}
                              </div>
                            </div>
                            
                            {monthEvents.length > 0 ? (
                              <div className="space-y-2">
                                {monthEvents.slice(0, 2).map(event => {
                                  const config = eventTypeConfig[event.type]
                                  const Icon = config.icon
                                  return (
                                    <div key={event.id} className={cn(
                                      "flex items-center gap-2 px-3 py-2.5 rounded-xl border",
                                      "bg-white dark:bg-slate-700 border-slate-200 dark:border-slate-600"
                                    )}>
                                      <div className={cn("p-1.5 rounded-lg", config.bg, config.bgDark)}>
                                        <Icon className={cn("h-4 w-4", config.color)} />
                                      </div>
                                      <span className="text-sm font-semibold text-slate-800 dark:text-white truncate">
                                        {event.title}
                                      </span>
                                    </div>
                                  )
                                })}
                                {monthEvents.length > 2 && (
                                  <div className="text-sm text-slate-600 dark:text-slate-300 pl-2 font-medium">+{monthEvents.length - 2} mehr</div>
                                )}
                              </div>
                            ) : (
                              <div className="text-sm text-slate-500 dark:text-slate-400 font-medium">Keine Events</div>
                            )}
                            
                            <ChevronRight className="absolute bottom-3 right-3 h-5 w-5 text-slate-400 dark:text-slate-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                          </button>
                        )
                      })}
                    </div>
                    
                    {/* Legend */}
                    <div className="flex items-center justify-center gap-8 mt-6 pt-4 border-t border-slate-200 dark:border-slate-700">
                      {Object.entries(eventTypeConfig).slice(0, 4).map(([key, config]) => {
                        const Icon = config.icon
                        return (
                          <div key={key} className="flex items-center gap-2">
                            <div className={cn("p-2 rounded-lg", config.bg, config.bgDark)}>
                              <Icon className={cn("h-4 w-4", config.color)} />
                            </div>
                            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{config.label}</span>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
            
            {/* Quarter View - Timeline Style */}
            {viewMode === 'quarter' && (
              <Card 
                className="dark:bg-slate-800 dark:border-slate-700 overflow-hidden"
                onClick={() => setSelectedEvent(null)}
              >
                <CardContent className="p-0">
                  <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800">
                    <h2 className="text-xl font-bold text-slate-900 dark:text-white">{selectedQuarter} {currentYear}</h2>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation()
                        setViewMode('year')
                      }}
                      className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-orange-500 dark:hover:text-orange-400 transition-colors"
                    >
                      ← Zurück zur Jahresübersicht
                    </button>
                  </div>
                  
                  <div className="p-6 bg-slate-50 dark:bg-slate-900/50">
                    {/* Month Columns */}
                    <div className="grid grid-cols-3 gap-6">
                      {displayMonths.map((monthIdx) => {
                        const monthEvents = getEventsByMonth(monthIdx)
                        const isCurrent = monthIdx === currentMonth
                        
                        return (
                          <div key={monthIdx} className="space-y-4">
                            {/* Month Header */}
                            <div className={cn(
                              "flex items-center justify-between p-4 rounded-xl",
                              isCurrent 
                                ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-lg shadow-orange-500/20" 
                                : "bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600"
                            )}>
                              <span className={cn(
                                "text-lg font-bold",
                                !isCurrent && "text-slate-800 dark:text-white"
                              )}>{fullMonthNames[monthIdx]}</span>
                              <span className={cn(
                                "text-sm font-semibold px-3 py-1 rounded-full",
                                isCurrent 
                                  ? "bg-white/20" 
                                  : "bg-slate-100 dark:bg-slate-600 text-slate-700 dark:text-slate-200"
                              )}>
                                {monthEvents.length} Events
                              </span>
                            </div>
                            
                            {/* Events List */}
                            <div 
                              className={cn(
                                "space-y-3 min-h-[300px] p-4 rounded-xl border-2 border-dashed transition-all bg-white/50 dark:bg-slate-800/30",
                                dragOverMonth === monthIdx 
                                  ? "border-orange-500 bg-orange-50 dark:bg-orange-900/30" 
                                  : "border-slate-300 dark:border-slate-600"
                              )}
                              onDragOver={(e) => handleDragOver(e, monthIdx)}
                              onDragLeave={handleDragLeave}
                              onDrop={() => handleDrop(monthIdx)}
                            >
                              {monthEvents.map(event => {
                                const config = eventTypeConfig[event.type]
                                const Icon = config.icon
                                const statusCfg = statusConfig[event.status]
                                
                                return (
                                  <div
                                    key={event.id}
                                    draggable
                                    onDragStart={() => handleDragStart(event)}
                                    onClick={(e) => {
                                      e.stopPropagation()
                                      setSelectedEvent(event)
                                    }}
                                    className={cn(
                                      "relative p-4 rounded-xl cursor-pointer transition-all group",
                                      "bg-white dark:bg-slate-700 border-2 border-slate-200 dark:border-slate-600",
                                      "hover:shadow-xl hover:scale-[1.02] hover:border-orange-400 dark:hover:border-orange-400",
                                      selectedEvent?.id === event.id && "ring-2 ring-orange-500 border-orange-400",
                                      draggedEvent?.id === event.id && "opacity-50 scale-95"
                                    )}
                                  >
                                    {/* Drag Handle */}
                                    <div className="absolute left-1 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity cursor-grab">
                                      <GripVertical className="h-4 w-4 text-slate-400" />
                                    </div>
                                    
                                    <div className="pl-3">
                                      {/* Header Row */}
                                      <div className="flex items-center gap-3 mb-3">
                                        <div className={cn(
                                          "h-10 w-10 rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm",
                                          config.bg, config.bgDark
                                        )}>
                                          <Icon className={cn("h-5 w-5", config.color)} />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                          <h4 className="font-bold text-base text-slate-900 dark:text-white group-hover:text-orange-500 transition-colors truncate">
                                            {event.title}
                                          </h4>
                                          <span className="text-sm text-slate-600 dark:text-slate-300">{event.date}</span>
                                        </div>
                                      </div>
                                      
                                      {/* Footer Row - Status, Owner, Progress */}
                                      <div className="flex items-center gap-2 flex-wrap">
                                        <span className={cn("text-xs px-2.5 py-1 rounded-lg font-semibold", statusCfg.color)}>
                                          {statusCfg.label}
                                        </span>
                                        {event.owner && (
                                          <span className="text-base" title={event.owner.name}>{event.owner.avatar}</span>
                                        )}
                                        {event.progress !== undefined && (
                                          <div className="flex-1 flex items-center gap-2 min-w-[80px]">
                                            <div className="flex-1 h-2 bg-slate-200 dark:bg-slate-600 rounded-full overflow-hidden">
                                              <div 
                                                className="h-full bg-gradient-to-r from-orange-500 to-amber-500 rounded-full"
                                                style={{ width: `${event.progress}%` }}
                                              />
                                            </div>
                                            <span className="text-sm font-bold text-slate-700 dark:text-white w-10">{event.progress}%</span>
                                          </div>
                                        )}
                                      </div>
                                    </div>
                                  </div>
                                )
                              })}
                              
                              {/* Empty State */}
                              {monthEvents.length === 0 && (
                                <div className="flex flex-col items-center justify-center h-full py-8 text-slate-400">
                                  <Calendar className="h-10 w-10 mb-2 opacity-50" />
                                  <p className="text-sm">Keine Events</p>
                                  <button 
                                    onClick={() => {
                                      setNewEvent(prev => ({ ...prev, month: monthIdx }))
                                      setShowAddModal(true)
                                    }}
                                    className="mt-2 text-xs text-orange-500 hover:text-orange-600 font-medium"
                                  >
                                    + Event hinzufügen
                                  </button>
                                </div>
                              )}
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
          
          {/* Right Sidebar - Upcoming Events & Details */}
          <div className="col-span-4 space-y-4">
            {/* Selected Event Detail */}
            {selectedEvent ? (
              <EventDetailCard 
                event={selectedEvent}
                events={events}
                projectSlug={projectSlug}
                onClose={() => setSelectedEvent(null)}
                onToggleChecklist={(checklistId) => toggleChecklistItem(selectedEvent.id, checklistId)}
              />
            ) : (
              /* Upcoming Big Steps - Shows automatically when no event is selected */
              <Card className="dark:bg-slate-900 dark:border-slate-800 overflow-hidden">
                <CardContent className="p-0">
                  {/* Header */}
                  <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 bg-gradient-to-r from-orange-500/10 to-amber-500/5 dark:from-orange-500/20 dark:to-amber-500/10">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center shadow-lg shadow-orange-500/20">
                        <Rocket className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <h3 className="font-bold text-lg text-slate-900 dark:text-white">Nächste Big Steps</h3>
                        <p className="text-sm text-slate-600 dark:text-slate-400">Anstehende Launches, Webinare & Meilensteine</p>
                      </div>
                    </div>
                  </div>
                  
                  {/* Events List */}
                  <div className="divide-y divide-slate-100 dark:divide-slate-800">
                    {upcomingBigEvents.length === 0 ? (
                      <div className="p-8 text-center">
                        <Calendar className="h-12 w-12 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
                        <p className="text-slate-500 dark:text-slate-400">Keine anstehenden Events</p>
                        <button 
                          onClick={() => setShowAddModal(true)}
                          className="mt-3 text-sm text-orange-500 hover:text-orange-600 font-medium"
                        >
                          + Erstes Event planen
                        </button>
                      </div>
                    ) : (
                      upcomingBigEvents.map((event, idx) => {
                        const config = eventTypeConfig[event.type]
                        const Icon = config.icon
                        const isFirst = idx === 0
                        
                        // Calculate days until event (mock)
                        const daysUntil = (event.month - currentMonth) * 30 + Math.floor(Math.random() * 15) + 5
                        
                        return (
                          <div
                            key={event.id}
                            onClick={() => setSelectedEvent(event)}
                            className={cn(
                              "p-5 cursor-pointer transition-all group",
                              "hover:bg-slate-50 dark:hover:bg-slate-800/50",
                              isFirst && "bg-gradient-to-r from-orange-50 to-amber-50 dark:from-orange-900/20 dark:to-amber-900/10"
                            )}
                          >
                            {isFirst && (
                              <div className="flex items-center gap-2 mb-3">
                                <span className="px-2.5 py-1 bg-orange-500 text-white text-xs font-bold uppercase rounded-lg">
                                  🎯 Als Nächstes
                                </span>
                                <span className="text-sm font-semibold text-orange-600 dark:text-orange-400">
                                  In {daysUntil} Tagen
                                </span>
                              </div>
                            )}
                            
                            <div className="flex items-start gap-4">
                              <div className={cn(
                                "rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg",
                                isFirst ? "h-14 w-14" : "h-12 w-12",
                                config.bg, config.bgDark,
                                isFirst && "shadow-orange-500/20"
                              )}>
                                <Icon className={cn(isFirst ? "h-7 w-7" : "h-6 w-6", config.color)} />
                              </div>
                              <div className="flex-1 min-w-0">
                                <h4 className={cn(
                                  "font-bold text-slate-900 dark:text-white group-hover:text-orange-500 transition-colors",
                                  isFirst ? "text-xl" : "text-base"
                                )}>
                                  {event.title}
                                </h4>
                                <div className="flex items-center gap-3 mt-1 text-sm text-slate-600 dark:text-slate-400">
                                  <span className="flex items-center gap-1">
                                    <Clock className="h-4 w-4" />
                                    {event.date}
                                  </span>
                                  {event.owner && (
                                    <span className="flex items-center gap-1">
                                      <span className="text-base">{event.owner.avatar}</span>
                                      {event.owner.name}
                                    </span>
                                  )}
                                </div>
                                
                                {/* Progress Bar */}
                                {event.progress !== undefined && (
                                  <div className="mt-3">
                                    <div className="flex items-center justify-between text-sm mb-1.5">
                                      <span className="text-slate-500 dark:text-slate-400">Vorbereitung</span>
                                      <span className="font-bold text-slate-700 dark:text-slate-200">{event.progress}%</span>
                                    </div>
                                    <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                                      <div 
                                        className="h-full bg-gradient-to-r from-orange-500 to-amber-500 rounded-full transition-all"
                                        style={{ width: `${event.progress}%` }}
                                      />
                                    </div>
                                  </div>
                                )}
                                
                                {!isFirst && (
                                  <p className="text-xs text-slate-400 dark:text-slate-500 mt-2">
                                    In {daysUntil} Tagen
                                  </p>
                                )}
                              </div>
                              <ChevronRight className="h-6 w-6 text-slate-300 dark:text-slate-600 group-hover:text-orange-500 transition-colors flex-shrink-0 mt-1" />
                            </div>
                          </div>
                        )
                      })
                    )}
                  </div>
                  
                  {/* Footer Hint */}
                  {upcomingBigEvents.length > 0 && (
                    <div className="px-5 py-3 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-800">
                      <p className="text-xs text-slate-500 dark:text-slate-400 text-center">
                        💡 Klicke auf ein Event um Details zu sehen und Tasks zu verwalten
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
      
      <GeniusFloatingHelper context="roadmap" />
      
      {/* Add Event Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full max-w-2xl animate-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-5 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <CalendarPlus className="h-5 w-5 text-orange-500" />
                <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Event hinzufügen</h2>
              </div>
              <button
                onClick={() => setShowAddModal(false)}
                className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <X className="h-5 w-5 text-slate-400" />
              </button>
            </div>
            
            {/* Modal Body */}
            <div className="p-5 space-y-5 max-h-[70vh] overflow-y-auto">
              {/* Templates */}
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  ⚡ Schnellstart mit Vorlage
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {[
                    { name: 'Webinar', icon: '🎥', type: 'webinar', checklist: ['Slides erstellen', 'Landing Page', 'E-Mail Sequenz', 'Tech-Check', 'Generalprobe'] },
                    { name: 'Launch', icon: '🚀', type: 'launch', checklist: ['Sales Page', 'Checkout', 'Launch-Emails', 'Ads vorbereiten', 'Content planen'] },
                    { name: 'Retreat', icon: '🏝️', type: 'milestone', checklist: ['Location buchen', 'Agenda erstellen', 'Teilnehmer einladen', 'Material vorbereiten'] },
                    { name: 'Leer', icon: '📋', type: 'milestone', checklist: [] },
                  ].map(template => (
                    <button
                      key={template.name}
                      onClick={() => setNewEvent(prev => ({
                        ...prev,
                        title: template.name === 'Leer' ? '' : template.name,
                        type: template.type as any,
                        checklist: template.checklist,
                      }))}
                      className={cn(
                        "p-3 rounded-xl border-2 text-center transition-all hover:scale-105",
                        newEvent.title === template.name
                          ? "border-orange-500 bg-orange-50 dark:bg-orange-900/20"
                          : "border-slate-200 dark:border-slate-700 hover:border-orange-300"
                      )}
                    >
                      <span className="text-2xl block mb-1">{template.icon}</span>
                      <span className="text-xs font-medium text-slate-700 dark:text-slate-300">{template.name}</span>
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Title */}
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Titel</label>
                <input
                  type="text"
                  placeholder="z.B. Webinar-Launch, Kurs Release..."
                  value={newEvent.title}
                  onChange={(e) => setNewEvent(prev => ({ ...prev, title: e.target.value }))}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400 focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  autoFocus
                />
              </div>
              
              {/* Date, Month, Recurring */}
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Datum</label>
                  <input
                    type="text"
                    placeholder="z.B. 15. März"
                    value={newEvent.date}
                    onChange={(e) => setNewEvent(prev => ({ ...prev, date: e.target.value }))}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400 focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Monat</label>
                  <select
                    value={newEvent.month}
                    onChange={(e) => setNewEvent(prev => ({ ...prev, month: parseInt(e.target.value) }))}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  >
                    {fullMonthNames.map((m, i) => (
                      <option key={i} value={i}>{m}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">🔄 Wiederholen</label>
                  <select
                    value={(newEvent as any).recurring || 'none'}
                    onChange={(e) => setNewEvent(prev => ({ ...prev, recurring: e.target.value } as any))}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  >
                    <option value="none">Einmalig</option>
                    <option value="weekly">Wöchentlich</option>
                    <option value="biweekly">Alle 2 Wochen</option>
                    <option value="monthly">Monatlich</option>
                    <option value="quarterly">Quartalsweise</option>
                  </select>
                </div>
              </div>
              
              {/* Type */}
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Typ</label>
                <div className="grid grid-cols-6 gap-2">
                  {eventTypes.map(type => {
                    const Icon = type.icon
                    const isSelected = newEvent.type === type.id
                    return (
                      <button
                        key={type.id}
                        onClick={() => setNewEvent(prev => ({ ...prev, type: type.id as RoadmapEvent['type'] }))}
                        className={cn(
                          "flex flex-col items-center gap-1 p-2 rounded-xl border-2 transition-all",
                          isSelected
                            ? "border-orange-500 bg-orange-50 dark:bg-orange-900/20"
                            : "border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600"
                        )}
                      >
                        <Icon className={cn("h-5 w-5", type.color)} />
                        <span className="text-[10px] font-medium text-slate-700 dark:text-slate-300">{type.label}</span>
                      </button>
                    )
                  })}
                </div>
              </div>
              
              {/* Owner & Reminders */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                    👤 Verantwortlich
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {teamMembers.map(member => (
                      <button
                        key={member.id}
                        onClick={() => setNewEvent(prev => ({ 
                          ...prev, 
                          owner: prev.owner?.id === member.id ? null : member 
                        }))}
                        className={cn(
                          "flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border-2 transition-all",
                          newEvent.owner?.id === member.id
                            ? "border-orange-500 bg-orange-50 dark:bg-orange-900/20"
                            : "border-slate-200 dark:border-slate-700 hover:border-slate-300"
                        )}
                      >
                        <span className="text-base">{member.avatar}</span>
                        <span className="text-xs font-medium text-slate-700 dark:text-slate-300">{member.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                    ⏰ Erinnerung
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {[
                      { value: '7d', label: '7 Tage' },
                      { value: '3d', label: '3 Tage' },
                      { value: '1d', label: '1 Tag' },
                      { value: 'same', label: 'Am Tag' },
                    ].map(reminder => (
                      <button
                        key={reminder.value}
                        onClick={() => setNewEvent(prev => ({ 
                          ...prev, 
                          reminder: (prev as any).reminder === reminder.value ? null : reminder.value 
                        } as any))}
                        className={cn(
                          "px-3 py-1.5 rounded-lg text-xs font-medium transition-all",
                          (newEvent as any).reminder === reminder.value
                            ? "bg-purple-500 text-white"
                            : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200"
                        )}
                      >
                        {reminder.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              
              {/* Checklist */}
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  ✅ Checkliste
                </label>
                <div className="space-y-2">
                  {((newEvent as any).checklist || []).map((item: string, idx: number) => (
                    <div key={idx} className="flex items-center gap-2">
                      <CheckSquare className="h-4 w-4 text-slate-400" />
                      <span className="flex-1 text-sm text-slate-700 dark:text-slate-300">{item}</span>
                      <button
                        onClick={() => setNewEvent(prev => ({
                          ...prev,
                          checklist: ((prev as any).checklist || []).filter((_: any, i: number) => i !== idx)
                        } as any))}
                        className="p-1 text-slate-400 hover:text-red-500"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Neue Aufgabe hinzufügen..."
                      className="flex-1 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && e.currentTarget.value.trim()) {
                          setNewEvent(prev => ({
                            ...prev,
                            checklist: [...((prev as any).checklist || []), e.currentTarget.value.trim()]
                          } as any))
                          e.currentTarget.value = ''
                        }
                      }}
                    />
                    <button
                      onClick={(e) => {
                        const input = (e.currentTarget.previousSibling as HTMLInputElement)
                        if (input.value.trim()) {
                          setNewEvent(prev => ({
                            ...prev,
                            checklist: [...((prev as any).checklist || []), input.value.trim()]
                          } as any))
                          input.value = ''
                        }
                      }}
                      className="px-3 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
              
              {/* Dependencies */}
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  🔗 Abhängig von (optional)
                </label>
                <div className="flex flex-wrap gap-2">
                  {events.filter(e => e.status !== 'done').slice(0, 6).map(event => (
                    <button
                      key={event.id}
                      onClick={() => setNewEvent(prev => ({
                        ...prev,
                        dependencies: prev.dependencies.includes(event.id)
                          ? prev.dependencies.filter(d => d !== event.id)
                          : [...prev.dependencies, event.id]
                      }))}
                      className={cn(
                        "px-3 py-1.5 rounded-lg text-xs font-medium transition-all",
                        newEvent.dependencies.includes(event.id)
                          ? "bg-blue-500 text-white"
                          : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200"
                      )}
                    >
                      {event.title}
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Show in Wochenplan */}
              <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800">
                <input
                  type="checkbox"
                  id="showInWochenplan"
                  checked={(newEvent as any).showInWochenplan || false}
                  onChange={(e) => setNewEvent(prev => ({ ...prev, showInWochenplan: e.target.checked } as any))}
                  className="h-4 w-4 rounded border-slate-300 text-orange-500 focus:ring-orange-500"
                />
                <label htmlFor="showInWochenplan" className="text-sm text-slate-700 dark:text-slate-300">
                  📅 Im Wochenplan anzeigen (wenn Datum in aktueller Woche)
                </label>
              </div>
              
              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Beschreibung (optional)</label>
                <textarea
                  placeholder="Details zum Event..."
                  value={newEvent.description}
                  onChange={(e) => setNewEvent(prev => ({ ...prev, description: e.target.value }))}
                  rows={3}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400 focus:ring-2 focus:ring-orange-500 focus:border-transparent resize-none"
                />
              </div>
            </div>
            
            {/* Modal Footer */}
            <div className="flex gap-3 p-5 border-t border-slate-200 dark:border-slate-800">
              <button
                onClick={() => setShowAddModal(false)}
                className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-medium hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
              >
                Abbrechen
              </button>
              <button
                onClick={handleAddEvent}
                disabled={!newEvent.title.trim()}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-white font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:from-orange-400 hover:to-amber-400 transition-all"
              >
                <Plus className="h-4 w-4" />
                Hinzufügen
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

// Event Detail Card Component
function EventDetailCard({ 
  event, 
  events,
  projectSlug,
  onClose,
  onToggleChecklist
}: { 
  event: RoadmapEvent
  events: RoadmapEvent[]
  projectSlug: string
  onClose: () => void
  onToggleChecklist: (checklistId: string) => void
}) {
  const config = eventTypeConfig[event.type]
  const Icon = config.icon
  const status = statusConfig[event.status]
  
  // Get dependent events
  const dependentEvents = events.filter(e => e.dependencies?.includes(event.id))
  const dependsOn = events.filter(e => event.dependencies?.includes(e.id))
  
  return (
    <Card className="dark:bg-slate-900 dark:border-slate-800 overflow-hidden">
      <CardContent className="p-0">
        {/* Header */}
        <div className={cn("px-5 py-4 border-b border-slate-200 dark:border-slate-800", config.bg, config.bgDark)}>
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className={cn("h-12 w-12 rounded-xl flex items-center justify-center bg-white/50 dark:bg-slate-800/50")}>
                <Icon className={cn("h-6 w-6", config.color)} />
              </div>
              <div>
                <h3 className="font-bold text-lg text-slate-900 dark:text-white">{event.title}</h3>
                <div className="flex items-center gap-2 text-sm">
                  <span className={cn("px-2 py-0.5 rounded-full text-xs font-medium", status.color)}>
                    {status.label}
                  </span>
                  <span className="text-slate-500">{event.date}</span>
                </div>
              </div>
            </div>
            <button onClick={onClose} className="p-1.5 hover:bg-white/50 dark:hover:bg-slate-800/50 rounded-lg transition-colors">
              <X className="h-5 w-5 text-slate-400" />
            </button>
          </div>
        </div>
        
        <div className="p-5 space-y-5 max-h-[calc(100vh-300px)] overflow-y-auto">
          {/* Description */}
          {event.description && (
            <p className="text-sm text-slate-600 dark:text-slate-400">{event.description}</p>
          )}
          
          {/* Progress */}
          {event.progress !== undefined && (
            <div>
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-slate-500">Fortschritt</span>
                <span className="font-semibold text-slate-900 dark:text-white">{event.progress}%</span>
              </div>
              <div className="h-2.5 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-orange-500 to-amber-500 rounded-full transition-all"
                  style={{ width: `${event.progress}%` }}
                />
              </div>
            </div>
          )}
          
          {/* Team */}
          {(event.owner || event.team) && (
            <div>
              <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-2 flex items-center gap-1">
                <Users className="h-3 w-3" /> Team
              </h4>
              <div className="flex items-center gap-2">
                {event.owner && (
                  <div className="flex items-center gap-2 px-3 py-2 bg-orange-50 dark:bg-orange-900/20 rounded-xl border border-orange-200 dark:border-orange-800">
                    <span className="text-lg">{event.owner.avatar}</span>
                    <div>
                      <p className="text-sm font-medium text-slate-900 dark:text-white">{event.owner.name}</p>
                      <p className="text-xs text-orange-600 dark:text-orange-400">Owner</p>
                    </div>
                  </div>
                )}
                {event.team?.map(member => (
                  <div key={member.id} className="flex items-center gap-2 px-3 py-2 bg-slate-50 dark:bg-slate-800 rounded-xl">
                    <span className="text-lg">{member.avatar}</span>
                    <div>
                      <p className="text-sm font-medium text-slate-900 dark:text-white">{member.name}</p>
                      <p className="text-xs text-slate-500">{member.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          
          {/* Fundament Requirements */}
          {event.fundpiRequirements && event.fundpiRequirements.length > 0 && (
            <div>
              <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-2 flex items-center gap-1">
                <Flag className="h-3 w-3" /> Fundament-Voraussetzungen
              </h4>
              <div className="space-y-2">
                {event.fundpiRequirements.map(req => (
                  <Link 
                    key={req.id}
                    href={`/${projectSlug}/fundament/${req.bereich}`}
                    className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors group"
                  >
                    <span className="text-lg">{req.icon}</span>
                    <span className="flex-1 text-sm font-medium text-slate-700 dark:text-slate-300">{req.title}</span>
                    {req.status === 'done' && (
                      <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                    )}
                    {req.status === 'in_progress' && (
                      <div className="h-5 w-5 rounded-full border-2 border-blue-500 border-t-transparent animate-spin" />
                    )}
                    {req.status === 'missing' && (
                      <AlertTriangle className="h-5 w-5 text-amber-500" />
                    )}
                    <ChevronRight className="h-4 w-4 text-slate-300 group-hover:text-orange-500 transition-colors" />
                  </Link>
                ))}
              </div>
            </div>
          )}
          
          {/* Checklist */}
          {event.checklist && event.checklist.length > 0 && (
            <div>
              <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-2 flex items-center gap-1">
                <CheckSquare className="h-3 w-3" /> Checkliste
              </h4>
              <div className="space-y-1">
                {event.checklist.map(item => (
                  <button
                    key={item.id}
                    onClick={() => onToggleChecklist(item.id)}
                    className="w-full flex items-center gap-3 p-2.5 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-left group"
                  >
                    {item.done ? (
                      <CheckCircle2 className="h-5 w-5 text-emerald-500 flex-shrink-0" />
                    ) : (
                      <Circle className="h-5 w-5 text-slate-300 dark:text-slate-600 flex-shrink-0 group-hover:text-orange-500" />
                    )}
                    <span className={cn(
                      "text-sm",
                      item.done 
                        ? "text-slate-400 line-through" 
                        : "text-slate-700 dark:text-slate-300"
                    )}>
                      {item.title}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
          
          {/* Dependencies */}
          {(dependsOn.length > 0 || dependentEvents.length > 0) && (
            <div>
              <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-2 flex items-center gap-1">
                <LinkIcon className="h-3 w-3" /> Abhängigkeiten
              </h4>
              
              {dependsOn.length > 0 && (
                <div className="mb-3">
                  <p className="text-xs text-slate-500 mb-1">Hängt ab von:</p>
                  <div className="flex flex-wrap gap-2">
                    {dependsOn.map(e => {
                      const c = eventTypeConfig[e.type]
                      return (
                        <span 
                          key={e.id}
                          className={cn("px-2 py-1 rounded-lg text-xs font-medium flex items-center gap-1", c.bg, c.bgDark, c.color)}
                        >
                          {e.status === 'done' && <CheckCircle2 className="h-3 w-3" />}
                          {e.title}
                        </span>
                      )
                    })}
                  </div>
                </div>
              )}
              
              {dependentEvents.length > 0 && (
                <div>
                  <p className="text-xs text-slate-500 mb-1">Blockiert:</p>
                  <div className="flex flex-wrap gap-2">
                    {dependentEvents.map(e => {
                      const c = eventTypeConfig[e.type]
                      return (
                        <span 
                          key={e.id}
                          className={cn("px-2 py-1 rounded-lg text-xs font-medium", c.bg, c.bgDark, c.color)}
                        >
                          {e.title}
                        </span>
                      )
                    })}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
        
        {/* Actions */}
        <div className="p-4 border-t border-slate-200 dark:border-slate-800">
          <Link href={`/${projectSlug}/tasks`}>
            <button className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-400 hover:to-amber-400 text-white text-sm font-medium transition-all">
              Tasks anzeigen
              <ArrowRight className="h-4 w-4" />
            </button>
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}
