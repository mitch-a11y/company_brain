'use client'

import { useState } from 'react'
import { useParams } from 'next/navigation'
import { Header } from '@/components/layout/Header'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { getProjectBySlug, projects } from '@/lib/projects-data'
import { 
  getMeetingsByProject, 
  getUpcomingMeetings, 
  getMeetingTypeLabel,
  getMeetingTypeColor,
  type Meeting,
  type ExtractedTask
} from '@/lib/meetings-data'
import { cn } from '@/lib/utils'
import { 
  Calendar,
  Clock,
  Users,
  Video,
  FileText,
  CheckCircle2,
  Plus,
  Play,
  ChevronRight,
  Sparkles,
  AlertCircle,
  Check,
  X,
  Flame,
  Building2,
  Target
} from 'lucide-react'

export default function MeetingsPage() {
  const params = useParams()
  const projectSlug = params.projectSlug as string
  const project = getProjectBySlug(projectSlug) || projects[0]
  
  const [selectedMeeting, setSelectedMeeting] = useState<Meeting | null>(null)
  
  const allMeetings = getMeetingsByProject(project.id)
  const upcomingMeetings = getUpcomingMeetings(project.id)
  const completedMeetings = allMeetings.filter(m => m.status === 'completed')
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-green-50/30">
      <Header 
        breadcrumbs={[
          { label: project.name, href: `/${project.slug}` },
          { label: 'Meetings' }
        ]} 
      />
      
      <div className="p-6 max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Meeting-Protokolle</h1>
            <p className="text-sm text-slate-500">
              {completedMeetings.length} abgeschlossen • {upcomingMeetings.length} geplant
            </p>
          </div>
          <Button className="gap-2 bg-green-600 hover:bg-green-700">
            <Plus className="h-4 w-4" />
            Neues Meeting
          </Button>
        </div>
        
        <div className="grid grid-cols-12 gap-6">
          {/* Meetings List */}
          <div className="col-span-5 space-y-4">
            {/* Upcoming */}
            {upcomingMeetings.length > 0 && (
              <div>
                <h2 className="text-sm font-semibold text-slate-400 uppercase mb-2">Geplant</h2>
                <div className="space-y-2">
                  {upcomingMeetings.map(meeting => (
                    <MeetingCard 
                      key={meeting.id} 
                      meeting={meeting} 
                      isSelected={selectedMeeting?.id === meeting.id}
                      onClick={() => setSelectedMeeting(meeting)}
                    />
                  ))}
                </div>
              </div>
            )}
            
            {/* Completed */}
            <div>
              <h2 className="text-sm font-semibold text-slate-400 uppercase mb-2">Abgeschlossen</h2>
              <div className="space-y-2">
                {completedMeetings.map(meeting => (
                  <MeetingCard 
                    key={meeting.id} 
                    meeting={meeting} 
                    isSelected={selectedMeeting?.id === meeting.id}
                    onClick={() => setSelectedMeeting(meeting)}
                  />
                ))}
              </div>
            </div>
          </div>
          
          {/* Meeting Detail */}
          <div className="col-span-7">
            {selectedMeeting ? (
              <MeetingDetail meeting={selectedMeeting} projectSlug={project.slug} />
            ) : (
              <Card className="h-full flex items-center justify-center">
                <div className="text-center p-8">
                  <Calendar className="h-12 w-12 text-slate-300 mx-auto mb-4" />
                  <p className="text-slate-500">Wähle ein Meeting aus der Liste</p>
                </div>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

function MeetingCard({ 
  meeting, 
  isSelected, 
  onClick 
}: { 
  meeting: Meeting
  isSelected: boolean
  onClick: () => void 
}) {
  const typeColor = getMeetingTypeColor(meeting.type)
  const isUpcoming = meeting.status === 'scheduled'
  
  return (
    <button
      onClick={onClick}
      className={cn(
        "w-full text-left p-4 rounded-xl border transition-all",
        isSelected 
          ? "border-green-500 bg-green-50 shadow-md" 
          : "border-slate-200 bg-white hover:border-slate-300 hover:shadow-sm"
      )}
    >
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center gap-2">
          <Badge className={cn(
            "text-xs",
            `bg-${typeColor}-100 text-${typeColor}-700`
          )}>
            {getMeetingTypeLabel(meeting.type)}
          </Badge>
          {isUpcoming && (
            <Badge className="bg-green-100 text-green-700 text-xs">
              Geplant
            </Badge>
          )}
        </div>
        <ChevronRight className={cn(
          "h-4 w-4 text-slate-400 transition-transform",
          isSelected && "rotate-90"
        )} />
      </div>
      
      <h3 className="font-semibold text-slate-900 mb-1">{meeting.title}</h3>
      
      <div className="flex items-center gap-4 text-sm text-slate-500">
        <span className="flex items-center gap-1">
          <Calendar className="h-3.5 w-3.5" />
          {meeting.date.toLocaleDateString('de-DE', { day: 'numeric', month: 'short' })}
        </span>
        <span className="flex items-center gap-1">
          <Clock className="h-3.5 w-3.5" />
          {meeting.duration} Min
        </span>
        <span className="flex items-center gap-1">
          <Users className="h-3.5 w-3.5" />
          {meeting.attendees.length}
        </span>
      </div>
      
      {meeting.extractedTasks.length > 0 && (
        <div className="mt-2 flex items-center gap-1 text-xs text-slate-400">
          <CheckCircle2 className="h-3 w-3" />
          {meeting.extractedTasks.filter(t => t.approved).length}/{meeting.extractedTasks.length} Tasks übernommen
        </div>
      )}
    </button>
  )
}

function MeetingDetail({ meeting, projectSlug }: { meeting: Meeting; projectSlug: string }) {
  const [tasks, setTasks] = useState(meeting.extractedTasks)
  const isUpcoming = meeting.status === 'scheduled'
  
  const approveTask = (taskId: string) => {
    setTasks(prev => prev.map(t => 
      t.id === taskId ? { ...t, approved: true } : t
    ))
  }
  
  const rejectTask = (taskId: string) => {
    setTasks(prev => prev.filter(t => t.id !== taskId))
  }
  
  return (
    <Card>
      <CardHeader className="pb-4">
        <div className="flex items-start justify-between">
          <div>
            <Badge className={cn(
              "text-xs mb-2",
              `bg-${getMeetingTypeColor(meeting.type)}-100 text-${getMeetingTypeColor(meeting.type)}-700`
            )}>
              {getMeetingTypeLabel(meeting.type)}
            </Badge>
            <CardTitle className="text-xl">{meeting.title}</CardTitle>
            <div className="flex items-center gap-4 mt-2 text-sm text-slate-500">
              <span className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                {meeting.date.toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                {meeting.duration} Minuten
              </span>
            </div>
          </div>
          {isUpcoming && (
            <Button className="gap-2 bg-green-600 hover:bg-green-700">
              <Video className="h-4 w-4" />
              Beitreten
            </Button>
          )}
        </div>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {/* Attendees */}
        <div>
          <h3 className="font-semibold text-slate-900 mb-2 flex items-center gap-2">
            <Users className="h-4 w-4 text-slate-400" />
            Teilnehmer
          </h3>
          <div className="flex flex-wrap gap-2">
            {meeting.attendees.map((attendee, idx) => (
              <span 
                key={idx}
                className="px-3 py-1 rounded-full bg-slate-100 text-sm text-slate-700"
              >
                {attendee}
              </span>
            ))}
          </div>
        </div>
        
        {/* Summary */}
        {meeting.summary && (
          <div>
            <h3 className="font-semibold text-slate-900 mb-2 flex items-center gap-2">
              <FileText className="h-4 w-4 text-slate-400" />
              Zusammenfassung
            </h3>
            <p className="text-slate-600 bg-slate-50 p-4 rounded-lg">
              {meeting.summary}
            </p>
          </div>
        )}
        
        {/* Extracted Tasks */}
        {tasks.length > 0 && (
          <div>
            <h3 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-amber-500" />
              Extrahierte Aufgaben
              <Badge variant="secondary" className="ml-1">
                {tasks.filter(t => !t.approved).length} zu prüfen
              </Badge>
            </h3>
            <div className="space-y-2">
              {tasks.map(task => (
                <div 
                  key={task.id}
                  className={cn(
                    "flex items-center gap-3 p-3 rounded-lg border transition-all",
                    task.approved 
                      ? "bg-emerald-50/50 border-emerald-200"
                      : "bg-white border-slate-200"
                  )}
                >
                  <div className={cn(
                    "h-8 w-8 rounded-lg flex items-center justify-center",
                    task.category === 'fundament' && "bg-orange-100",
                    task.category === 'urgent' && "bg-red-100",
                    task.category === 'client' && "bg-blue-100"
                  )}>
                    {task.category === 'fundament' && <Target className="h-4 w-4 text-orange-600" />}
                    {task.category === 'urgent' && <Flame className="h-4 w-4 text-red-600" />}
                    {task.category === 'client' && <Building2 className="h-4 w-4 text-blue-600" />}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <p className={cn(
                      "font-medium",
                      task.approved ? "text-slate-500" : "text-slate-900"
                    )}>
                      {task.title}
                    </p>
                    <div className="flex items-center gap-2 text-xs text-slate-500 mt-0.5">
                      {task.assignee && <span>→ {task.assignee}</span>}
                      {task.dueDate && <span>• {task.dueDate}</span>}
                      <Badge variant="outline" className={cn(
                        "text-xs",
                        task.priority === 'high' && "border-red-200 text-red-600",
                        task.priority === 'medium' && "border-amber-200 text-amber-600",
                        task.priority === 'low' && "border-slate-200 text-slate-500"
                      )}>
                        {task.priority === 'high' ? 'Hoch' : task.priority === 'medium' ? 'Mittel' : 'Niedrig'}
                      </Badge>
                    </div>
                  </div>
                  
                  {task.approved ? (
                    <Badge className="bg-emerald-100 text-emerald-700 text-xs">
                      <Check className="h-3 w-3 mr-1" />
                      Übernommen
                    </Badge>
                  ) : (
                    <div className="flex items-center gap-1">
                      <Button 
                        size="sm" 
                        variant="ghost"
                        onClick={() => approveTask(task.id)}
                        className="h-8 text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50"
                      >
                        <Check className="h-4 w-4" />
                      </Button>
                      <Button 
                        size="sm" 
                        variant="ghost"
                        onClick={() => rejectTask(task.id)}
                        className="h-8 text-red-600 hover:text-red-700 hover:bg-red-50"
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
        
        {/* Key Decisions */}
        {meeting.keyDecisions.length > 0 && (
          <div>
            <h3 className="font-semibold text-slate-900 mb-2 flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-500" />
              Entscheidungen
            </h3>
            <ul className="space-y-1">
              {meeting.keyDecisions.map((decision, idx) => (
                <li key={idx} className="flex items-start gap-2 text-slate-600">
                  <span className="text-emerald-500 mt-1">✓</span>
                  {decision}
                </li>
              ))}
            </ul>
          </div>
        )}
        
        {/* Next Steps */}
        {meeting.nextSteps.length > 0 && (
          <div>
            <h3 className="font-semibold text-slate-900 mb-2 flex items-center gap-2">
              <Play className="h-4 w-4 text-blue-500" />
              Nächste Schritte
            </h3>
            <ul className="space-y-1">
              {meeting.nextSteps.map((step, idx) => (
                <li key={idx} className="flex items-start gap-2 text-slate-600">
                  <span className="text-blue-500 mt-1">→</span>
                  {step}
                </li>
              ))}
            </ul>
          </div>
        )}
        
        {/* Notes */}
        {meeting.notes && (
          <div>
            <h3 className="font-semibold text-slate-900 mb-2">Notizen</h3>
            <p className="text-slate-600 text-sm bg-amber-50 p-4 rounded-lg border border-amber-100">
              {meeting.notes}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

