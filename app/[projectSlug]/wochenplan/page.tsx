'use client'

import { useParams } from 'next/navigation'
import { useState, useEffect } from 'react'
import { Header } from '@/components/layout/Header'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { getProjectBySlug, projects } from '@/lib/projects-data'
import { cn } from '@/lib/utils'
import {
  ChevronLeft,
  ChevronRight,
  Video,
  Phone,
  Users,
  X,
  Flag,
  CalendarDays,
  Calendar,
  Plus,
  Search,
  Sparkles,
  PenLine,
  Briefcase,
  Megaphone,
  ShoppingCart,
  Box,
  UserCircle,
  Clock,
  CheckCircle2,
  Circle,
  AlertTriangle,
  Rocket,
  MessageSquare,
  Presentation,
  Coffee,
  Headphones,
  Target,
  Zap,
  ChevronDown,
  ListTodo,
  LayoutGrid,
  ArrowRight
} from 'lucide-react'
import { GeniusFloatingHelper } from '@/components/GeniusHelper'
import Link from 'next/link'

interface CalendarEvent {
  id: string
  title: string
  startTime: string
  endTime: string
  type: 'meeting' | 'call' | 'focus' | 'break' | 'task'
  category: 'strategie' | 'marketing' | 'sales' | 'produkt' | 'team' | 'kunde'
  attendees?: string[]
  dayIndex: number
  taskId?: string
}

interface Task {
  id: string
  title: string
  priority: 'high' | 'medium' | 'low'
  category: string
  estimatedMinutes: number
  deadline?: string
  isCustom?: boolean
  done?: boolean
  description?: string
}

interface EventTemplate {
  id: string
  title: string
  duration: number
  type: CalendarEvent['type']
  category: CalendarEvent['category']
  icon: React.ReactNode
  color: string
}

const categoryConfig: Record<string, { bg: string; border: string; text: string; icon: React.ReactNode; label: string }> = {
  strategie: { bg: 'bg-blue-500/20', border: 'border-l-blue-500', text: 'text-blue-400', icon: <Briefcase className="h-4 w-4" />, label: 'Strategie' },
  marketing: { bg: 'bg-purple-500/20', border: 'border-l-purple-500', text: 'text-purple-400', icon: <Megaphone className="h-4 w-4" />, label: 'Marketing' },
  sales: { bg: 'bg-orange-500/20', border: 'border-l-orange-500', text: 'text-orange-400', icon: <ShoppingCart className="h-4 w-4" />, label: 'Sales' },
  produkt: { bg: 'bg-emerald-500/20', border: 'border-l-emerald-500', text: 'text-emerald-400', icon: <Box className="h-4 w-4" />, label: 'Produkt' },
  team: { bg: 'bg-slate-500/20', border: 'border-l-slate-500', text: 'text-slate-400', icon: <Users className="h-4 w-4" />, label: 'Team' },
  kunde: { bg: 'bg-amber-500/20', border: 'border-l-amber-500', text: 'text-amber-400', icon: <UserCircle className="h-4 w-4" />, label: 'Kunde' },
}

const eventTemplates: EventTemplate[] = [
  { id: 'quick-call', title: 'Quick Call', duration: 15, type: 'call', category: 'team', icon: <Phone className="h-4 w-4" />, color: 'text-slate-400' },
  { id: 'sales-call', title: 'Sales Call', duration: 30, type: 'call', category: 'sales', icon: <Phone className="h-4 w-4" />, color: 'text-orange-400' },
  { id: 'kunden-call', title: 'Kunden Call', duration: 30, type: 'call', category: 'kunde', icon: <Headphones className="h-4 w-4" />, color: 'text-amber-400' },
  { id: 'team-sync', title: 'Team Sync', duration: 30, type: 'meeting', category: 'team', icon: <Users className="h-4 w-4" />, color: 'text-slate-400' },
  { id: 'strategie-meeting', title: 'Strategie Meeting', duration: 60, type: 'meeting', category: 'strategie', icon: <Target className="h-4 w-4" />, color: 'text-blue-400' },
  { id: 'content-review', title: 'Content Review', duration: 30, type: 'meeting', category: 'marketing', icon: <MessageSquare className="h-4 w-4" />, color: 'text-purple-400' },
  { id: 'produkt-demo', title: 'Produkt Demo', duration: 45, type: 'meeting', category: 'produkt', icon: <Presentation className="h-4 w-4" />, color: 'text-emerald-400' },
  { id: 'focus-time', title: 'Focus Time', duration: 90, type: 'focus', category: 'strategie', icon: <Zap className="h-4 w-4" />, color: 'text-yellow-400' },
  { id: 'pause', title: 'Pause', duration: 30, type: 'break', category: 'team', icon: <Coffee className="h-4 w-4" />, color: 'text-rose-400' },
]

const mockEvents: CalendarEvent[] = [
  { id: 'e1', title: 'Weekly Sync', startTime: '10:00', endTime: '11:00', type: 'meeting', category: 'team', attendees: ['Max', 'Ellen'], dayIndex: 0 },
  { id: 'e2', title: 'Sales Call', startTime: '14:00', endTime: '14:30', type: 'call', category: 'sales', attendees: ['Kunde'], dayIndex: 0 },
  { id: 'e3', title: 'Strategie Review', startTime: '09:00', endTime: '10:00', type: 'meeting', category: 'strategie', attendees: ['Mitch', 'Tobi'], dayIndex: 1 },
  { id: 'e4', title: 'Content Planning', startTime: '11:00', endTime: '12:00', type: 'meeting', category: 'marketing', dayIndex: 2 },
  { id: 'e5', title: 'Kunden Call', startTime: '15:00', endTime: '16:00', type: 'call', category: 'kunde', attendees: ['Tom'], dayIndex: 2 },
  { id: 'e6', title: 'Produkt Demo', startTime: '10:00', endTime: '11:30', type: 'meeting', category: 'produkt', dayIndex: 3 },
  { id: 'e7', title: 'Team Standup', startTime: '09:00', endTime: '09:30', type: 'meeting', category: 'team', dayIndex: 4 },
  { id: 'e8', title: 'Wochenreview', startTime: '16:00', endTime: '17:00', type: 'meeting', category: 'strategie', dayIndex: 4 },
]

const allTasks: Task[] = [
  // Strategie
  { id: 't1', title: 'ICP Interview vorbereiten', priority: 'high', category: 'strategie', estimatedMinutes: 60, deadline: 'Mo', description: 'Fragen und Gesprächsleitfaden erstellen' },
  { id: 't8', title: 'Konkurrenzanalyse updaten', priority: 'low', category: 'strategie', estimatedMinutes: 120, deadline: 'Fr', description: 'Top 5 Wettbewerber analysieren' },
  { id: 't10', title: 'Wochenreport erstellen', priority: 'medium', category: 'strategie', estimatedMinutes: 30, deadline: 'Fr' },
  { id: 't11', title: 'Business Case überarbeiten', priority: 'medium', category: 'strategie', estimatedMinutes: 90, deadline: 'Mi' },
  // Marketing
  { id: 't2', title: 'Landing Page Feedback einarbeiten', priority: 'high', category: 'marketing', estimatedMinutes: 45, deadline: 'Di' },
  { id: 't5', title: 'E-Mail Sequenz schreiben', priority: 'medium', category: 'marketing', estimatedMinutes: 60, deadline: 'Mi' },
  { id: 't9', title: 'Social Media Posts planen', priority: 'low', category: 'marketing', estimatedMinutes: 45, deadline: 'Fr' },
  { id: 't12', title: 'Content Kalender pflegen', priority: 'low', category: 'marketing', estimatedMinutes: 30, deadline: 'Fr' },
  // Sales
  { id: 't3', title: 'Sales Skript überarbeiten', priority: 'high', category: 'sales', estimatedMinutes: 30, deadline: 'Di' },
  { id: 't13', title: 'Lead-Liste aktualisieren', priority: 'medium', category: 'sales', estimatedMinutes: 45, deadline: 'Mi' },
  { id: 't14', title: 'Follow-up E-Mails senden', priority: 'high', category: 'sales', estimatedMinutes: 30, deadline: 'Mo' },
  // Produkt
  { id: 't4', title: 'Webinar Slides finalisieren', priority: 'high', category: 'produkt', estimatedMinutes: 90, deadline: 'Mi' },
  { id: 't15', title: 'Feature-Dokumentation', priority: 'medium', category: 'produkt', estimatedMinutes: 60, deadline: 'Do' },
  // Kunde
  { id: 't6', title: 'Onboarding Call vorbereiten', priority: 'medium', category: 'kunde', estimatedMinutes: 30, deadline: 'Do' },
  { id: 't16', title: 'Kundenfeedback auswerten', priority: 'low', category: 'kunde', estimatedMinutes: 45, deadline: 'Fr' },
  // Team
  { id: 't7', title: 'Team Meeting Agenda', priority: 'medium', category: 'team', estimatedMinutes: 15, deadline: 'Do' },
  { id: 't17', title: 'Onboarding neuer Mitarbeiter', priority: 'high', category: 'team', estimatedMinutes: 120, deadline: 'Mo' },
]

const START_HOUR = 6
const END_HOUR = 20
const SLOT_HEIGHT = 24
const weekDays = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So']
const fullDayNames = ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag', 'Sonntag']

const generateTimeSlots = () => {
  const slots: { hour: number; minute: number; label: string }[] = []
  for (let h = START_HOUR; h <= END_HOUR; h++) {
    slots.push({ hour: h, minute: 0, label: `${h.toString().padStart(2, '0')}:00` })
    if (h < END_HOUR) {
      slots.push({ hour: h, minute: 30, label: `${h.toString().padStart(2, '0')}:30` })
    }
  }
  return slots
}

const TIME_SLOTS = generateTimeSlots()

type ViewMode = 'day' | 'week'
type ModalTab = 'genius' | 'tasks' | 'vorlagen' | 'eigener'

export default function WochenplanPage() {
  const params = useParams()
  const projectSlug = params.projectSlug as string
  const project = getProjectBySlug(projectSlug) || projects[0]
  
  const [viewMode, setViewMode] = useState<ViewMode>('week')
  const [selectedDay, setSelectedDay] = useState(() => {
    const today = new Date().getDay()
    return today === 0 ? 6 : today - 1
  })
  const [currentWeekStart, setCurrentWeekStart] = useState(() => {
    const today = new Date()
    const day = today.getDay()
    const diff = today.getDate() - day + (day === 0 ? -6 : 1)
    return new Date(today.setDate(diff))
  })
  const [completedTasks, setCompletedTasks] = useState<string[]>([])
  const [scheduledTaskIds, setScheduledTaskIds] = useState<string[]>([])
  const [events, setEvents] = useState<CalendarEvent[]>(mockEvents)
  
  // Modal state
  const [selectedSlot, setSelectedSlot] = useState<{ day: number; hour: number; minute: number } | null>(null)
  const [showEventModal, setShowEventModal] = useState(false)
  const [modalTab, setModalTab] = useState<ModalTab>('genius')
  const [selectedTaskCategory, setSelectedTaskCategory] = useState<string | null>(null)
  const [taskSearchQuery, setTaskSearchQuery] = useState('')
  
  // Custom event state
  const [customEventTitle, setCustomEventTitle] = useState('')
  const [customEventDuration, setCustomEventDuration] = useState(30)
  const [customEventCategory, setCustomEventCategory] = useState<CalendarEvent['category']>('team')
  const [customEventType, setCustomEventType] = useState<CalendarEvent['type']>('meeting')
  
  const [currentTime, setCurrentTime] = useState(new Date())
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 60000)
    return () => clearInterval(timer)
  }, [])
  
  const getWeekDates = () => Array.from({ length: 7 }, (_, i) => {
    const date = new Date(currentWeekStart)
    date.setDate(currentWeekStart.getDate() + i)
    return date
  })
  
  const weekDates = getWeekDates()
  const todayIndex = weekDates.findIndex(d => {
    const today = new Date()
    return d.getDate() === today.getDate() && d.getMonth() === today.getMonth() && d.getFullYear() === today.getFullYear()
  })
  
  const navigateWeek = (dir: 'prev' | 'next') => {
    const newStart = new Date(currentWeekStart)
    newStart.setDate(currentWeekStart.getDate() + (dir === 'next' ? 7 : -7))
    setCurrentWeekStart(newStart)
  }
  
  const formatWeekRange = () => {
    const s = weekDates[0], e = weekDates[6]
    return `${s.getDate()}. ${s.toLocaleDateString('de-DE', { month: 'short' })} - ${e.getDate()}. ${e.toLocaleDateString('de-DE', { month: 'short' })}`
  }
  
  const getEventsForDay = (dayIdx: number) => events.filter(e => e.dayIndex === dayIdx)
  
  const getEventAtSlot = (hour: number, minute: number, dayIdx: number): CalendarEvent | null => {
    const slotTime = hour * 60 + minute
    return getEventsForDay(dayIdx).find(e => {
      const [sH, sM] = e.startTime.split(':').map(Number)
      const [eH, eM] = e.endTime.split(':').map(Number)
      const startTime = sH * 60 + sM
      const endTime = eH * 60 + eM
      return slotTime >= startTime && slotTime < endTime
    }) || null
  }
  
  const isEventStart = (ev: CalendarEvent, hour: number, minute: number) => {
    const [sH, sM] = ev.startTime.split(':').map(Number)
    return sH === hour && sM === minute
  }
  
  const getEventDurationSlots = (ev: CalendarEvent) => {
    const [sH, sM] = ev.startTime.split(':').map(Number)
    const [eH, eM] = ev.endTime.split(':').map(Number)
    return Math.ceil(((eH * 60 + eM) - (sH * 60 + sM)) / 30)
  }
  
  const getCurrentTimePos = () => {
    const h = currentTime.getHours(), m = currentTime.getMinutes()
    if (h < START_HOUR || h >= END_HOUR) return null
    const totalMinutes = (h - START_HOUR) * 60 + m
    return (totalMinutes / 30) * SLOT_HEIGHT
  }
  
  const toggleTask = (taskId: string) => {
    setCompletedTasks(prev => 
      prev.includes(taskId) ? prev.filter(id => id !== taskId) : [...prev, taskId]
    )
  }
  
  const handleSlotClick = (day: number, hour: number, minute: number) => {
    const existingEvent = getEventAtSlot(hour, minute, day)
    if (existingEvent) return
    
    setSelectedSlot({ day, hour, minute })
    setShowEventModal(true)
    setModalTab('genius')
    setSelectedTaskCategory(null)
    setTaskSearchQuery('')
    setCustomEventTitle('')
    setCustomEventDuration(30)
    setCustomEventCategory('team')
    setCustomEventType('meeting')
  }
  
  const closeModal = () => {
    setShowEventModal(false)
    setSelectedSlot(null)
  }
  
  // Schedule a task into calendar
  const scheduleTask = (task: Task) => {
    if (!selectedSlot) return
    
    const startHour = selectedSlot.hour
    const startMinute = selectedSlot.minute
    const endMinutes = startHour * 60 + startMinute + task.estimatedMinutes
    const endHour = Math.floor(endMinutes / 60)
    const endMinute = endMinutes % 60
    
    const newEvent: CalendarEvent = {
      id: `task-event-${Date.now()}`,
      title: task.title,
      startTime: `${startHour.toString().padStart(2, '0')}:${startMinute.toString().padStart(2, '0')}`,
      endTime: `${endHour.toString().padStart(2, '0')}:${endMinute.toString().padStart(2, '0')}`,
      type: 'task',
      category: task.category as CalendarEvent['category'],
      dayIndex: selectedSlot.day,
      taskId: task.id
    }
    
    setEvents(prev => [...prev, newEvent])
    setScheduledTaskIds(prev => [...prev, task.id])
    closeModal()
  }
  
  const createEventFromTemplate = (template: EventTemplate) => {
    if (!selectedSlot) return
    
    const startHour = selectedSlot.hour
    const startMinute = selectedSlot.minute
    const endMinutes = startHour * 60 + startMinute + template.duration
    const endHour = Math.floor(endMinutes / 60)
    const endMinute = endMinutes % 60
    
    const newEvent: CalendarEvent = {
      id: `event-${Date.now()}`,
      title: template.title,
      startTime: `${startHour.toString().padStart(2, '0')}:${startMinute.toString().padStart(2, '0')}`,
      endTime: `${endHour.toString().padStart(2, '0')}:${endMinute.toString().padStart(2, '0')}`,
      type: template.type,
      category: template.category,
      dayIndex: selectedSlot.day
    }
    
    setEvents(prev => [...prev, newEvent])
    closeModal()
  }
  
  const createCustomEvent = () => {
    if (!selectedSlot || !customEventTitle.trim()) return
    
    const startHour = selectedSlot.hour
    const startMinute = selectedSlot.minute
    const endMinutes = startHour * 60 + startMinute + customEventDuration
    const endHour = Math.floor(endMinutes / 60)
    const endMinute = endMinutes % 60
    
    const newEvent: CalendarEvent = {
      id: `event-${Date.now()}`,
      title: customEventTitle,
      startTime: `${startHour.toString().padStart(2, '0')}:${startMinute.toString().padStart(2, '0')}`,
      endTime: `${endHour.toString().padStart(2, '0')}:${endMinute.toString().padStart(2, '0')}`,
      type: customEventType,
      category: customEventCategory,
      dayIndex: selectedSlot.day
    }
    
    setEvents(prev => [...prev, newEvent])
    closeModal()
  }
  
  const deleteEvent = (eventId: string) => {
    const event = events.find(e => e.id === eventId)
    if (event?.taskId) {
      setScheduledTaskIds(prev => prev.filter(id => id !== event.taskId))
    }
    setEvents(prev => prev.filter(e => e.id !== eventId))
  }
  
  // Get Genius recommended tasks (sorted by priority and deadline)
  const getGeniusRecommendations = () => {
    const dayOrder = { 'Mo': 0, 'Di': 1, 'Mi': 2, 'Do': 3, 'Fr': 4, 'Sa': 5, 'So': 6 }
    const priorityOrder = { high: 0, medium: 1, low: 2 }
    const slotDay = selectedSlot?.day ?? todayIndex
    const slotDayName = weekDays[slotDay]
    
    return allTasks
      .filter(t => !scheduledTaskIds.includes(t.id) && !completedTasks.includes(t.id))
      .map(t => {
        // Calculate score
        let score = 0
        const deadlineIdx = dayOrder[t.deadline as keyof typeof dayOrder] ?? 7
        const slotIdx = dayOrder[slotDayName as keyof typeof dayOrder] ?? 0
        
        // Deadline urgency (higher score = more urgent)
        if (deadlineIdx <= slotIdx) score += 50 // Deadline today or passed
        else if (deadlineIdx === slotIdx + 1) score += 40 // Deadline tomorrow
        else if (deadlineIdx <= slotIdx + 3) score += 20 // Within 3 days
        
        // Priority
        score += (2 - priorityOrder[t.priority]) * 15
        
        return { ...t, score }
      })
      .sort((a, b) => b.score - a.score)
      .slice(0, 5)
  }
  
  // Get tasks filtered by category
  const getFilteredTasks = () => {
    return allTasks
      .filter(t => !scheduledTaskIds.includes(t.id) && !completedTasks.includes(t.id))
      .filter(t => !selectedTaskCategory || t.category === selectedTaskCategory)
      .filter(t => !taskSearchQuery || t.title.toLowerCase().includes(taskSearchQuery.toLowerCase()))
  }
  
  // Sidebar tasks
  const sortedTasks = [...allTasks]
    .filter(t => !completedTasks.includes(t.id))
    .sort((a, b) => {
      const priorityOrder = { high: 0, medium: 1, low: 2 }
      const dayOrder = { 'Mo': 0, 'Di': 1, 'Mi': 2, 'Do': 3, 'Fr': 4, 'Sa': 5, 'So': 6 }
      const deadlineDiff = (dayOrder[a.deadline as keyof typeof dayOrder] || 7) - (dayOrder[b.deadline as keyof typeof dayOrder] || 7)
      if (deadlineDiff !== 0) return deadlineDiff
      return priorityOrder[a.priority] - priorityOrder[b.priority]
    })
    .slice(0, 10)
  
  const todayTasks = sortedTasks.filter(t => {
    const dayName = weekDays[viewMode === 'day' ? selectedDay : todayIndex]
    return t.deadline === dayName
  })
  
  const completedCount = completedTasks.length
  const totalCount = allTasks.length
  const highPriorityLeft = allTasks.filter(t => t.priority === 'high' && !completedTasks.includes(t.id)).length

  const renderSlotCell = (slot: { hour: number; minute: number }, dayIdx: number, isMainDay: boolean = true) => {
    const ev = getEventAtSlot(slot.hour, slot.minute, dayIdx)
    const showEv = ev && isEventStart(ev, slot.hour, slot.minute)
    const skipRender = ev && !isEventStart(ev, slot.hour, slot.minute)
    const isToday = dayIdx === todayIndex
    const isHourMark = slot.minute === 0
    
    return (
      <div 
        key={`${dayIdx}-${slot.hour}-${slot.minute}`}
        className={cn(
          "relative border-l transition-all",
          isHourMark ? "border-t border-slate-800/50" : "border-t border-slate-800/20",
          isMainDay && isToday && "bg-[#F86A1B]/5",
          !isMainDay && "opacity-50"
        )}
        style={{ height: SLOT_HEIGHT }}
      >
        {showEv && ev ? (
          <div 
            className={cn(
              "absolute left-0.5 right-0.5 rounded-lg border-l-3 px-2 py-1 z-10 cursor-pointer hover:brightness-110 transition-all group",
              ev.type === 'task' ? "bg-gradient-to-r from-slate-700/80 to-slate-800/80 border-l-[#F86A1B]" : categoryConfig[ev.category]?.bg,
              ev.type === 'task' ? "border-l-[#F86A1B]" : categoryConfig[ev.category]?.border
            )}
            style={{ height: Math.max(getEventDurationSlots(ev) * SLOT_HEIGHT - 2, SLOT_HEIGHT - 2) }}
          >
            <div className="flex items-start justify-between h-full">
              <div className="flex-1 min-w-0 flex items-start gap-1.5">
                {ev.type === 'task' && <Flag className="h-3 w-3 text-[#F86A1B] flex-shrink-0 mt-0.5" />}
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-white truncate">{ev.title}</p>
                  {getEventDurationSlots(ev) >= 2 && (
                    <p className="text-[10px] text-slate-400">{ev.startTime} - {ev.endTime}</p>
                  )}
                </div>
              </div>
              <button 
                onClick={(e) => { e.stopPropagation(); deleteEvent(ev.id) }}
                className="opacity-0 group-hover:opacity-100 p-0.5 hover:bg-white/10 rounded transition-all"
              >
                <X className="h-3 w-3 text-white/70" />
              </button>
            </div>
          </div>
        ) : !skipRender && isMainDay && (
          <button 
            onClick={() => handleSlotClick(dayIdx, slot.hour, slot.minute)}
            className="absolute inset-0 opacity-0 hover:opacity-100 hover:bg-slate-800/30 transition-all flex items-center justify-center"
          >
            <Plus className="h-3 w-3 text-slate-500" />
          </button>
        )}
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-950">
      <Header breadcrumbs={[{ label: project.name, href: `/${project.slug}` }, { label: 'Wochenplan' }]} />
      
      <div className="p-4 max-w-[1600px] mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-bold text-white">Wochenplan</h1>
            <div className="flex bg-slate-800 rounded-lg p-1">
              <button onClick={() => setViewMode('day')} className={cn("flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-all", viewMode === 'day' ? "bg-[#F86A1B] text-white" : "text-slate-400 hover:text-white")}>
                <Calendar className="h-4 w-4" />Tag
              </button>
              <button onClick={() => setViewMode('week')} className={cn("flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-all", viewMode === 'week' ? "bg-[#F86A1B] text-white" : "text-slate-400 hover:text-white")}>
                <CalendarDays className="h-4 w-4" />Woche
              </button>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" onClick={() => navigateWeek('prev')} className="text-slate-400 hover:text-white hover:bg-slate-800"><ChevronLeft className="h-4 w-4" /></Button>
            <span className="text-sm font-medium text-slate-300 min-w-[140px] text-center">{formatWeekRange()}</span>
            <Button variant="ghost" size="sm" onClick={() => navigateWeek('next')} className="text-slate-400 hover:text-white hover:bg-slate-800"><ChevronRight className="h-4 w-4" /></Button>
          </div>
        </div>
        
        <div className="grid grid-cols-12 gap-4">
          {/* Calendar */}
          <div className="col-span-8">
            <div className={cn("grid gap-1 mb-3", viewMode === 'week' ? "grid-cols-8" : "grid-cols-4")}>
              <div className="w-10" />
              {viewMode === 'week' ? (
                weekDates.map((d, i) => (
                  <button key={i} onClick={() => { setSelectedDay(i); setViewMode('day') }}
                    className={cn("flex flex-col items-center py-2 rounded-xl transition-all",
                      i === todayIndex ? "bg-slate-800 text-white ring-2 ring-[#F86A1B]/50" : "bg-slate-900 text-slate-400 hover:bg-slate-800 hover:text-white")}>
                    <span className="text-xs font-medium uppercase">{weekDays[i]}</span>
                    <span className={cn("text-lg font-bold", i === todayIndex ? "text-[#F86A1B]" : "")}>{d.getDate()}</span>
                    {events.some(e => e.dayIndex === i) && (
                      <div className="h-1.5 w-1.5 rounded-full bg-[#F86A1B] mt-0.5" />
                    )}
                  </button>
                ))
              ) : (
                [selectedDay === 0 ? 6 : selectedDay - 1, selectedDay, selectedDay === 6 ? 0 : selectedDay + 1].map((dayIdx, colIdx) => {
                  const isMain = colIdx === 1
                  const isToday = dayIdx === todayIndex
                  return (
                    <button 
                      key={dayIdx}
                      onClick={() => !isMain && setSelectedDay(dayIdx)}
                      className={cn(
                        "flex flex-col items-center py-3 rounded-xl transition-all",
                        isMain ? "bg-[#F86A1B] text-white" : isToday ? "bg-slate-800 ring-2 ring-[#F86A1B]/50" : "bg-slate-900 text-slate-400 hover:bg-slate-800",
                        !isMain && "opacity-60"
                      )}
                    >
                      <span className="text-xs font-medium uppercase">{weekDays[dayIdx]}</span>
                      <span className="text-xl font-bold">{weekDates[dayIdx]?.getDate()}</span>
                      <span className="text-xs mt-1">{getEventsForDay(dayIdx).length} Termine</span>
                    </button>
                  )
                })
              )}
            </div>
            
            <Card className="bg-slate-900 border-slate-800 overflow-hidden">
              <div className="max-h-[calc(100vh-260px)] overflow-y-auto">
                <div className="relative">
                  {getCurrentTimePos() !== null && (viewMode === 'week' ? todayIndex >= 0 : true) && (
                    <div className="absolute left-0 right-0 z-20 flex items-center pointer-events-none" style={{ top: getCurrentTimePos()! }}>
                      <div className="w-10 flex justify-end pr-1"><div className="h-3 w-3 rounded-full bg-red-500 shadow-lg shadow-red-500/50" /></div>
                      <div className="flex-1 h-0.5 bg-red-500 shadow-lg shadow-red-500/30" />
                    </div>
                  )}
                  
                  {TIME_SLOTS.map((slot, slotIdx) => (
                    <div key={slotIdx} className="flex">
                      <div className="w-10 flex-shrink-0 flex items-start justify-end pr-2" style={{ height: SLOT_HEIGHT }}>
                        {slot.minute === 0 && (
                          <span className="text-xs text-slate-500 font-medium -mt-2">{slot.label}</span>
                        )}
                      </div>
                      
                      {viewMode === 'week' ? (
                        <div className="flex-1 grid grid-cols-7">
                          {weekDates.map((_, dayIdx) => renderSlotCell(slot, dayIdx, true))}
                        </div>
                      ) : (
                        <div className="flex-1 grid grid-cols-3">
                          {[selectedDay === 0 ? 6 : selectedDay - 1, selectedDay, selectedDay === 6 ? 0 : selectedDay + 1].map((dayIdx, colIdx) => 
                            renderSlotCell(slot, dayIdx, colIdx === 1)
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </div>
          
          {/* Sidebar */}
          <div className="col-span-4 space-y-4">
            <Card className="bg-slate-900 border-slate-800">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold text-white">Wochenfortschritt</h3>
                  <span className="text-sm font-bold text-[#F86A1B]">{completedCount}/{totalCount}</span>
                </div>
                <div className="h-2 bg-slate-800 rounded-full overflow-hidden mb-3">
                  <div 
                    className="h-full bg-gradient-to-r from-[#F86A1B] to-amber-500 rounded-full transition-all"
                    style={{ width: `${(completedCount / totalCount) * 100}%` }}
                  />
                </div>
                <div className="flex gap-4 text-xs">
                  <div className="flex items-center gap-1.5">
                    <div className="h-2 w-2 rounded-full bg-red-500" />
                    <span className="text-slate-400">{highPriorityLeft} High-Prio offen</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-3 w-3 text-emerald-500" />
                    <span className="text-slate-400">{completedCount} erledigt</span>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            {todayTasks.length > 0 && (
              <Card className="bg-gradient-to-br from-[#F86A1B]/10 to-amber-500/5 border-[#F86A1B]/30">
                <CardContent className="p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Rocket className="h-4 w-4 text-[#F86A1B]" />
                    <h3 className="font-semibold text-white">
                      {viewMode === 'day' ? fullDayNames[selectedDay] : 'Heute'} Tasks
                    </h3>
                  </div>
                  <div className="space-y-2">
                    {todayTasks.map(task => (
                      <div 
                        key={task.id}
                        onClick={() => toggleTask(task.id)}
                        className={cn(
                          "flex items-center gap-3 p-2 rounded-lg cursor-pointer transition-all",
                          completedTasks.includes(task.id) ? "bg-slate-800/50 opacity-60" : "bg-slate-800/30 hover:bg-slate-800"
                        )}
                      >
                        {completedTasks.includes(task.id) ? (
                          <CheckCircle2 className="h-5 w-5 text-emerald-500 flex-shrink-0" />
                        ) : (
                          <Circle className="h-5 w-5 text-slate-500 flex-shrink-0" />
                        )}
                        <p className={cn("text-sm font-medium truncate flex-1", completedTasks.includes(task.id) ? "text-slate-500 line-through" : "text-white")}>
                          {task.title}
                        </p>
                        {task.priority === 'high' && !completedTasks.includes(task.id) && (
                          <AlertTriangle className="h-4 w-4 text-red-400 flex-shrink-0" />
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
            
            <Card className="bg-slate-900 border-slate-800">
              <CardContent className="p-0">
                <div className="p-4 border-b border-slate-800">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-white">Wochentasks</h3>
                    <Link href={`/${projectSlug}/tasks`}>
                      <span className="text-xs text-[#F86A1B] hover:underline cursor-pointer">Alle Tasks →</span>
                    </Link>
                  </div>
                </div>
                
                <div className="max-h-[280px] overflow-y-auto">
                  {sortedTasks.map(task => {
                    const isScheduled = scheduledTaskIds.includes(task.id)
                    const config = categoryConfig[task.category]
                    
                    return (
                      <div 
                        key={task.id}
                        className={cn("flex items-center gap-3 p-3 border-b border-slate-800/50 transition-all", isScheduled && "opacity-50")}
                      >
                        <Circle className={cn("h-5 w-5 flex-shrink-0", task.priority === 'high' ? "text-red-400" : task.priority === 'medium' ? "text-amber-400" : "text-slate-500")} />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-white truncate">{task.title}</p>
                          <div className="flex items-center gap-2 mt-0.5">
                            <span className={cn("text-xs px-1.5 py-0.5 rounded", config?.bg, config?.text)}>{config?.label}</span>
                            <span className="text-xs text-slate-500">{task.estimatedMinutes}min</span>
                            {isScheduled && <span className="text-xs text-emerald-400">✓ Geplant</span>}
                          </div>
                        </div>
                        <span className={cn("text-xs font-medium", task.deadline === weekDays[todayIndex] ? "text-[#F86A1B]" : "text-slate-400")}>{task.deadline}</span>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      
      {/* Event Modal with Tabs */}
      {showEventModal && selectedSlot && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60" onClick={closeModal}>
          <div className="bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl w-[520px] max-h-[85vh] overflow-hidden" onClick={e => e.stopPropagation()}>
            {/* Header */}
            <div className="p-4 border-b border-slate-800 bg-gradient-to-r from-slate-800/50 to-slate-900">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-white">Zeitblock planen</h3>
                  <p className="text-sm text-slate-400">
                    {fullDayNames[selectedSlot.day]}, {selectedSlot.hour.toString().padStart(2, '0')}:{selectedSlot.minute.toString().padStart(2, '0')} Uhr
                  </p>
                </div>
                <button onClick={closeModal} className="p-2 hover:bg-slate-800 rounded-lg transition-colors">
                  <X className="h-5 w-5 text-slate-400" />
                </button>
              </div>
            </div>
            
            {/* Tabs */}
            <div className="flex border-b border-slate-800">
              {[
                { id: 'genius' as const, label: 'Genius', icon: <Sparkles className="h-4 w-4" /> },
                { id: 'tasks' as const, label: 'Tasks', icon: <ListTodo className="h-4 w-4" /> },
                { id: 'vorlagen' as const, label: 'Vorlagen', icon: <LayoutGrid className="h-4 w-4" /> },
                { id: 'eigener' as const, label: 'Eigener', icon: <PenLine className="h-4 w-4" /> },
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setModalTab(tab.id)}
                  className={cn(
                    "flex-1 flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium transition-all border-b-2",
                    modalTab === tab.id 
                      ? "text-[#F86A1B] border-[#F86A1B] bg-[#F86A1B]/5" 
                      : "text-slate-400 border-transparent hover:text-white hover:bg-slate-800/50"
                  )}
                >
                  {tab.icon}
                  {tab.label}
                </button>
              ))}
            </div>
            
            <div className="p-4 overflow-y-auto max-h-[55vh]">
              {/* Genius Tab */}
              {modalTab === 'genius' && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-amber-400 bg-amber-500/10 px-3 py-2 rounded-lg">
                    <Sparkles className="h-4 w-4" />
                    <span className="text-sm font-medium">Genius empfiehlt diese Tasks für diesen Slot</span>
                  </div>
                  
                  {getGeniusRecommendations().length === 0 ? (
                    <div className="text-center py-8 text-slate-500">
                      <CheckCircle2 className="h-12 w-12 mx-auto mb-3 opacity-50" />
                      <p>Alle Tasks sind bereits geplant! 🎉</p>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {getGeniusRecommendations().map((task, idx) => {
                        const config = categoryConfig[task.category]
                        return (
                          <button
                            key={task.id}
                            onClick={() => scheduleTask(task)}
                            className="w-full flex items-start gap-3 p-3 rounded-xl border border-slate-700 hover:border-[#F86A1B]/50 hover:bg-slate-800/50 transition-all text-left group"
                          >
                            <div className={cn("p-2 rounded-lg flex-shrink-0", config?.bg)}>
                              {config?.icon}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2">
                                <p className="text-sm font-medium text-white group-hover:text-[#F86A1B] transition-colors truncate">{task.title}</p>
                                {idx === 0 && (
                                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#F86A1B]/20 text-[#F86A1B] font-medium">TOP</span>
                                )}
                              </div>
                              <div className="flex items-center gap-2 mt-1">
                                <span className={cn("text-xs px-1.5 py-0.5 rounded", config?.bg, config?.text)}>{config?.label}</span>
                                <span className="text-xs text-slate-500">{task.estimatedMinutes} min</span>
                                <span className="text-xs text-slate-500">• Deadline: {task.deadline}</span>
                              </div>
                              {task.description && (
                                <p className="text-xs text-slate-500 mt-1 truncate">{task.description}</p>
                              )}
                            </div>
                            <div className="flex items-center gap-1 text-slate-500 group-hover:text-[#F86A1B] transition-colors">
                              <ArrowRight className="h-4 w-4" />
                            </div>
                          </button>
                        )
                      })}
                    </div>
                  )}
                </div>
              )}
              
              {/* Tasks Tab */}
              {modalTab === 'tasks' && (
                <div className="space-y-4">
                  {/* Search */}
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                    <input
                      type="text"
                      placeholder="Task suchen..."
                      value={taskSearchQuery}
                      onChange={e => setTaskSearchQuery(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#F86A1B]/50"
                    />
                  </div>
                  
                  {/* Category Filter */}
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => setSelectedTaskCategory(null)}
                      className={cn(
                        "px-3 py-1.5 rounded-lg text-xs font-medium transition-all",
                        !selectedTaskCategory ? "bg-[#F86A1B] text-white" : "bg-slate-800 text-slate-400 hover:text-white"
                      )}
                    >
                      Alle
                    </button>
                    {Object.entries(categoryConfig).map(([key, config]) => (
                      <button
                        key={key}
                        onClick={() => setSelectedTaskCategory(key)}
                        className={cn(
                          "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all",
                          selectedTaskCategory === key 
                            ? cn(config.bg, config.text, "ring-1", config.border.replace('border-l-', 'ring-'))
                            : "bg-slate-800 text-slate-400 hover:text-white"
                        )}
                      >
                        {config.icon}
                        {config.label}
                      </button>
                    ))}
                  </div>
                  
                  {/* Task List */}
                  <div className="space-y-2 max-h-[280px] overflow-y-auto">
                    {getFilteredTasks().length === 0 ? (
                      <div className="text-center py-6 text-slate-500">
                        <p>Keine Tasks gefunden</p>
                      </div>
                    ) : (
                      getFilteredTasks().map(task => {
                        const config = categoryConfig[task.category]
                        return (
                          <button
                            key={task.id}
                            onClick={() => scheduleTask(task)}
                            className="w-full flex items-center gap-3 p-3 rounded-lg border border-slate-700 hover:border-slate-500 hover:bg-slate-800/50 transition-all text-left"
                          >
                            <div className={cn("p-2 rounded-lg", config?.bg)}>
                              {config?.icon}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-white truncate">{task.title}</p>
                              <div className="flex items-center gap-2 mt-0.5">
                                <span className="text-xs text-slate-500">{task.estimatedMinutes} min</span>
                                <span className="text-xs text-slate-500">• {task.deadline}</span>
                                {task.priority === 'high' && <span className="text-xs text-red-400">HIGH</span>}
                              </div>
                            </div>
                            <Plus className="h-4 w-4 text-slate-500" />
                          </button>
                        )
                      })
                    )}
                  </div>
                </div>
              )}
              
              {/* Vorlagen Tab */}
              {modalTab === 'vorlagen' && (
                <div className="grid grid-cols-3 gap-2">
                  {eventTemplates.map(template => (
                    <button
                      key={template.id}
                      onClick={() => createEventFromTemplate(template)}
                      className="flex flex-col items-center gap-2 p-3 rounded-xl border border-slate-700 hover:border-slate-500 hover:bg-slate-800/50 transition-all text-center group"
                    >
                      <div className={cn("p-2 rounded-lg bg-slate-800 group-hover:scale-110 transition-transform", template.color)}>
                        {template.icon}
                      </div>
                      <div>
                        <p className="text-xs font-medium text-white truncate">{template.title}</p>
                        <p className="text-[10px] text-slate-500">{template.duration} min</p>
                      </div>
                    </button>
                  ))}
                </div>
              )}
              
              {/* Eigener Tab */}
              {modalTab === 'eigener' && (
                <div className="space-y-4">
                  <div>
                    <label className="text-xs text-slate-400 mb-1 block">Titel</label>
                    <input
                      type="text"
                      placeholder="z.B. Meeting mit Team"
                      value={customEventTitle}
                      onChange={e => setCustomEventTitle(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#F86A1B]/50"
                    />
                  </div>
                  
                  <div>
                    <label className="text-xs text-slate-400 mb-1 block">Dauer</label>
                    <div className="flex gap-2">
                      {[15, 30, 45, 60, 90, 120].map(min => (
                        <button
                          key={min}
                          onClick={() => setCustomEventDuration(min)}
                          className={cn(
                            "flex-1 py-2 rounded-lg text-sm font-medium transition-all",
                            customEventDuration === min ? "bg-[#F86A1B] text-white" : "bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700"
                          )}
                        >
                          {min}m
                        </button>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <label className="text-xs text-slate-400 mb-1 block">Typ</label>
                    <div className="flex gap-2">
                      {[
                        { type: 'meeting' as const, label: 'Meeting', icon: <Video className="h-4 w-4" /> },
                        { type: 'call' as const, label: 'Call', icon: <Phone className="h-4 w-4" /> },
                        { type: 'focus' as const, label: 'Focus', icon: <Zap className="h-4 w-4" /> },
                        { type: 'break' as const, label: 'Pause', icon: <Coffee className="h-4 w-4" /> },
                      ].map(item => (
                        <button
                          key={item.type}
                          onClick={() => setCustomEventType(item.type)}
                          className={cn(
                            "flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-sm font-medium transition-all",
                            customEventType === item.type ? "bg-[#F86A1B] text-white" : "bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700"
                          )}
                        >
                          {item.icon}
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <label className="text-xs text-slate-400 mb-1 block">Kategorie</label>
                    <div className="flex flex-wrap gap-2">
                      {Object.entries(categoryConfig).map(([key, config]) => (
                        <button
                          key={key}
                          onClick={() => setCustomEventCategory(key as CalendarEvent['category'])}
                          className={cn(
                            "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all",
                            customEventCategory === key 
                              ? cn(config.bg, config.text, "ring-2 ring-offset-2 ring-offset-slate-900", config.border.replace('border-l-', 'ring-'))
                              : "bg-slate-800 text-slate-400 hover:text-white"
                          )}
                        >
                          {config.icon}
                          {config.label}
                        </button>
                      ))}
                    </div>
                  </div>
                  
                  <Button 
                    onClick={createCustomEvent} 
                    disabled={!customEventTitle.trim()}
                    className="w-full bg-[#F86A1B] hover:bg-[#F86A1B]/90 text-white mt-2"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Termin erstellen
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
      
      <GeniusFloatingHelper context="wochenplan" />
    </div>
  )
}
