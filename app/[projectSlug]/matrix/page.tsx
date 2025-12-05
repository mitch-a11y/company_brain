'use client'

import { useState } from 'react'
import { useParams } from 'next/navigation'
import { Header } from '@/components/layout/Header'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { getProjectBySlug, projects } from '@/lib/projects-data'
import { cn } from '@/lib/utils'
import { 
  Flame,
  Clock,
  Calendar,
  Trash2,
  Users,
  Target,
  Building2,
  Plus,
  GripVertical,
  AlertCircle,
  Check
} from 'lucide-react'

// Task with deadline
interface PriorityTask {
  id: string
  title: string
  category: 'fundament' | 'urgent' | 'client'
  deadline?: Date
  assignee?: string
  quadrant: 'urgent-important' | 'not-urgent-important' | 'urgent-not-important' | 'not-urgent-not-important'
}

// Mock tasks for the matrix
const mockMatrixTasks: PriorityTask[] = [
  // Urgent & Important
  { id: '1', title: 'Landing Page Bug fixen', category: 'urgent', deadline: new Date(Date.now() + 1000 * 60 * 60 * 2), assignee: 'Tobi', quadrant: 'urgent-important' },
  { id: '2', title: 'ICP finalisieren vor Kundencall', category: 'fundament', deadline: new Date(Date.now() + 1000 * 60 * 60 * 24), assignee: 'Max', quadrant: 'urgent-important' },
  { id: '3', title: 'E-Mail an Investor senden', category: 'urgent', deadline: new Date(Date.now() + 1000 * 60 * 60 * 4), assignee: 'Mitch', quadrant: 'urgent-important' },
  
  // Not Urgent but Important
  { id: '4', title: 'Content-Strategie entwickeln', category: 'fundament', deadline: new Date(Date.now() + 1000 * 60 * 60 * 24 * 7), assignee: 'Ellen', quadrant: 'not-urgent-important' },
  { id: '5', title: 'Brand Guidelines dokumentieren', category: 'fundament', deadline: new Date(Date.now() + 1000 * 60 * 60 * 24 * 14), assignee: 'Ellen', quadrant: 'not-urgent-important' },
  { id: '6', title: 'Pricing-Modell überarbeiten', category: 'fundament', quadrant: 'not-urgent-important' },
  
  // Urgent but Not Important
  { id: '7', title: 'Social Media Post planen', category: 'urgent', deadline: new Date(Date.now() + 1000 * 60 * 60 * 8), quadrant: 'urgent-not-important' },
  { id: '8', title: 'Meeting-Notizen aufräumen', category: 'urgent', deadline: new Date(Date.now() + 1000 * 60 * 60 * 24), quadrant: 'urgent-not-important' },
  
  // Not Urgent & Not Important
  { id: '9', title: 'Tool-Vergleich für Analytics', category: 'client', quadrant: 'not-urgent-not-important' },
  { id: '10', title: 'Newsletter Templates browsen', category: 'client', quadrant: 'not-urgent-not-important' },
]

const quadrantConfig = {
  'urgent-important': {
    title: 'DO FIRST',
    subtitle: 'Dringend & Wichtig',
    color: 'red',
    bgColor: 'bg-red-50',
    borderColor: 'border-red-200',
    textColor: 'text-red-700',
    icon: Flame,
    description: 'Sofort erledigen'
  },
  'not-urgent-important': {
    title: 'SCHEDULE',
    subtitle: 'Nicht dringend & Wichtig',
    color: 'blue',
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-200',
    textColor: 'text-blue-700',
    icon: Calendar,
    description: 'Planen & Zeit blocken'
  },
  'urgent-not-important': {
    title: 'DELEGATE',
    subtitle: 'Dringend & Nicht wichtig',
    color: 'amber',
    bgColor: 'bg-amber-50',
    borderColor: 'border-amber-200',
    textColor: 'text-amber-700',
    icon: Users,
    description: 'Delegieren oder schnell erledigen'
  },
  'not-urgent-not-important': {
    title: 'ELIMINATE',
    subtitle: 'Nicht dringend & Nicht wichtig',
    color: 'slate',
    bgColor: 'bg-slate-50',
    borderColor: 'border-slate-200',
    textColor: 'text-slate-500',
    icon: Trash2,
    description: 'Streichen oder später'
  }
}

function formatDeadline(date: Date): { text: string; urgent: boolean } {
  const now = Date.now()
  const diff = date.getTime() - now
  const hours = Math.floor(diff / (1000 * 60 * 60))
  const days = Math.floor(hours / 24)
  
  if (diff < 0) return { text: 'Überfällig!', urgent: true }
  if (hours < 2) return { text: `In ${Math.floor(diff / (1000 * 60))} Min.`, urgent: true }
  if (hours < 24) return { text: `In ${hours} Std.`, urgent: hours < 4 }
  if (days === 1) return { text: 'Morgen', urgent: false }
  if (days < 7) return { text: `In ${days} Tagen`, urgent: false }
  return { text: date.toLocaleDateString('de-DE', { day: 'numeric', month: 'short' }), urgent: false }
}

export default function MatrixPage() {
  const params = useParams()
  const projectSlug = params.projectSlug as string
  const project = getProjectBySlug(projectSlug) || projects[0]
  
  const [tasks, setTasks] = useState(mockMatrixTasks)
  
  const getTasksByQuadrant = (quadrant: PriorityTask['quadrant']) => {
    return tasks.filter(t => t.quadrant === quadrant)
  }
  
  const completeTask = (taskId: string) => {
    setTasks(prev => prev.filter(t => t.id !== taskId))
  }
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
      <Header 
        breadcrumbs={[
          { label: project.name, href: `/${project.slug}` },
          { label: 'Prioritäts-Matrix' }
        ]} 
      />
      
      <div className="p-6 max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Eisenhower Matrix</h1>
            <p className="text-sm text-slate-500">
              Priorisiere Tasks nach Dringlichkeit und Wichtigkeit
            </p>
          </div>
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Task hinzufügen
          </Button>
        </div>
        
        {/* Matrix Grid */}
        <div className="grid grid-cols-2 gap-4">
          {/* Top Labels */}
          <div className="col-span-2 grid grid-cols-2 gap-4 mb-2">
            <div className="text-center">
              <Badge className="bg-red-100 text-red-700">DRINGEND</Badge>
            </div>
            <div className="text-center">
              <Badge className="bg-blue-100 text-blue-700">NICHT DRINGEND</Badge>
            </div>
          </div>
          
          {/* Row 1: Important */}
          <div className="relative">
            <div className="absolute -left-8 top-1/2 -translate-y-1/2 -rotate-90 whitespace-nowrap">
              <Badge className="bg-emerald-100 text-emerald-700">WICHTIG</Badge>
            </div>
            <QuadrantCard 
              quadrant="urgent-important" 
              tasks={getTasksByQuadrant('urgent-important')}
              onComplete={completeTask}
            />
          </div>
          <QuadrantCard 
            quadrant="not-urgent-important" 
            tasks={getTasksByQuadrant('not-urgent-important')}
            onComplete={completeTask}
          />
          
          {/* Row 2: Not Important */}
          <div className="relative">
            <div className="absolute -left-8 top-1/2 -translate-y-1/2 -rotate-90 whitespace-nowrap">
              <Badge className="bg-slate-100 text-slate-500">NICHT WICHTIG</Badge>
            </div>
            <QuadrantCard 
              quadrant="urgent-not-important" 
              tasks={getTasksByQuadrant('urgent-not-important')}
              onComplete={completeTask}
            />
          </div>
          <QuadrantCard 
            quadrant="not-urgent-not-important" 
            tasks={getTasksByQuadrant('not-urgent-not-important')}
            onComplete={completeTask}
          />
        </div>
        
        {/* Legend */}
        <div className="mt-8 p-4 bg-white rounded-xl border border-slate-200">
          <h3 className="font-semibold text-slate-900 mb-3">Legende</h3>
          <div className="grid grid-cols-4 gap-4">
            {Object.entries(quadrantConfig).map(([key, config]) => {
              const Icon = config.icon
              return (
                <div key={key} className="flex items-start gap-2">
                  <div className={cn(
                    "h-8 w-8 rounded-lg flex items-center justify-center",
                    config.bgColor
                  )}>
                    <Icon className={cn("h-4 w-4", config.textColor)} />
                  </div>
                  <div>
                    <p className={cn("font-semibold text-sm", config.textColor)}>{config.title}</p>
                    <p className="text-xs text-slate-500">{config.description}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

function QuadrantCard({ 
  quadrant, 
  tasks, 
  onComplete 
}: { 
  quadrant: PriorityTask['quadrant']
  tasks: PriorityTask[]
  onComplete: (id: string) => void
}) {
  const config = quadrantConfig[quadrant]
  const Icon = config.icon
  
  return (
    <Card className={cn(
      "min-h-[300px] border-2 transition-all",
      config.borderColor,
      config.bgColor
    )}>
      <CardContent className="p-4">
        {/* Header */}
        <div className="flex items-center gap-2 mb-4">
          <div className={cn(
            "h-8 w-8 rounded-lg flex items-center justify-center",
            `bg-${config.color}-100`
          )}>
            <Icon className={cn("h-4 w-4", config.textColor)} />
          </div>
          <div>
            <h3 className={cn("font-bold text-sm", config.textColor)}>{config.title}</h3>
            <p className="text-xs text-slate-500">{config.subtitle}</p>
          </div>
          <Badge variant="secondary" className="ml-auto">{tasks.length}</Badge>
        </div>
        
        {/* Tasks */}
        <div className="space-y-2">
          {tasks.map(task => (
            <div 
              key={task.id}
              className="group flex items-start gap-2 p-2 bg-white rounded-lg border border-slate-200 hover:shadow-sm transition-all"
            >
              <button 
                onClick={() => onComplete(task.id)}
                className="mt-0.5 h-5 w-5 rounded border-2 border-slate-300 flex items-center justify-center hover:border-emerald-500 hover:bg-emerald-50 transition-all group-hover:border-emerald-400"
              >
                <Check className="h-3 w-3 text-transparent group-hover:text-emerald-500" />
              </button>
              
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-900 leading-tight">{task.title}</p>
                <div className="flex items-center gap-2 mt-1">
                  {task.deadline && (
                    <span className={cn(
                      "text-xs flex items-center gap-1",
                      formatDeadline(task.deadline).urgent ? "text-red-600 font-medium" : "text-slate-500"
                    )}>
                      <Clock className="h-3 w-3" />
                      {formatDeadline(task.deadline).text}
                    </span>
                  )}
                  {task.assignee && (
                    <span className="text-xs text-slate-400">→ {task.assignee}</span>
                  )}
                </div>
              </div>
              
              <div className={cn(
                "h-5 w-5 rounded flex items-center justify-center text-xs",
                task.category === 'fundament' && "bg-orange-100",
                task.category === 'urgent' && "bg-red-100",
                task.category === 'client' && "bg-blue-100"
              )}>
                {task.category === 'fundament' && <Target className="h-3 w-3 text-orange-600" />}
                {task.category === 'urgent' && <Flame className="h-3 w-3 text-red-600" />}
                {task.category === 'client' && <Building2 className="h-3 w-3 text-blue-600" />}
              </div>
            </div>
          ))}
          
          {tasks.length === 0 && (
            <div className="text-center py-8">
              <p className="text-sm text-slate-400">Keine Tasks</p>
            </div>
          )}
          
          {/* Add Task Button */}
          <button className="w-full p-2 border-2 border-dashed border-slate-200 rounded-lg text-sm text-slate-400 hover:border-slate-300 hover:text-slate-500 transition-all">
            + Task hinzufügen
          </button>
        </div>
      </CardContent>
    </Card>
  )
}

