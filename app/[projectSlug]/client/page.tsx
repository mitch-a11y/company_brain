'use client'

import { useParams } from 'next/navigation'
import { getProjectBySlug, projects } from '@/lib/projects-data'
import { getFundamentProgress, getFundamentDataByProject } from '@/lib/fundament-data'
import { cn } from '@/lib/utils'
import { 
  Target,
  Rocket,
  TrendingUp,
  CheckCircle2,
  Clock,
  FileOutput,
  Download,
  ExternalLink,
  Calendar,
  MessageSquare,
  Phone
} from 'lucide-react'
import Link from 'next/link'

// Simplified Client Portal - Read-Only View
export default function ClientPortalPage() {
  const params = useParams()
  const projectSlug = params.projectSlug as string
  const project = getProjectBySlug(projectSlug) || projects[0]
  
  const progress = getFundamentProgress(project.id)
  const fundamentData = getFundamentDataByProject(project.id)
  
  // Calculate estimated weeks to launch
  const weeksToLaunch = Math.max(1, Math.ceil((100 - progress.percentage) / 15))
  
  // Mock client tasks
  const clientTasks = [
    { id: '1', title: 'Slack Workspace einrichten', done: false, dueDate: 'Diese Woche' },
    { id: '2', title: 'YouTube Kanal erstellen', done: false, dueDate: 'Offen' },
    { id: '3', title: 'Branding-Materialien liefern', done: true, dueDate: 'Erledigt' },
    { id: '4', title: 'Kontodaten für Payments', done: false, dueDate: 'Nächste Woche' },
  ]
  
  // Mock upcoming meetings
  const upcomingMeetings = [
    { id: '1', title: 'Weekly Check-in', date: 'Mo, 9. Dez 2024', time: '10:00' },
    { id: '2', title: 'Brand Review', date: 'Mi, 11. Dez 2024', time: '14:00' },
  ]
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50/30">
      {/* Simple Header */}
      <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white/80 px-6 backdrop-blur-sm">
        <div className="flex items-center gap-3">
          <span className="text-2xl">{project.logo}</span>
          <div>
            <h1 className="font-semibold text-slate-900">{project.name}</h1>
            <p className="text-xs text-slate-500">Kunden-Portal</p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <span>Powered by</span>
          <span className="font-semibold text-[#F86A1B]">Digital Sun</span>
        </div>
      </header>
      
      <div className="p-8 max-w-5xl mx-auto">
        {/* Welcome Section */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">
            Willkommen, {project.name}! 👋
          </h1>
          <p className="text-slate-500">
            Hier siehst du den aktuellen Stand deines Projekts
          </p>
        </div>
        
        {/* Progress Overview */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {/* Fundament Progress */}
          <div className={cn(
            "rounded-xl p-6 text-center",
            progress.percentage >= 100 
              ? "bg-emerald-50 border-2 border-emerald-200" 
              : "bg-gradient-to-br from-[#F86A1B]/10 to-amber-50 border-2 border-[#F86A1B]/20"
          )}>
            <div className="relative h-24 w-24 mx-auto mb-4">
              <svg className="h-24 w-24 -rotate-90" viewBox="0 0 36 36">
                <circle cx="18" cy="18" r="15" fill="none" stroke="#e2e8f0" strokeWidth="3" />
                <circle 
                  cx="18" cy="18" r="15" fill="none" 
                  stroke={progress.percentage >= 100 ? "#10b981" : "#F86A1B"}
                  strokeWidth="3"
                  strokeDasharray={`${progress.percentage} 100`}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-2xl font-bold text-slate-900">{progress.percentage}%</span>
              </div>
            </div>
            <div className="flex items-center justify-center gap-2 mb-1">
              <Target className="h-5 w-5 text-[#F86A1B]" />
              <h3 className="font-semibold text-slate-900">Fundament</h3>
            </div>
            <p className="text-sm text-slate-500">{progress.completed} von {progress.total} Bereichen</p>
          </div>
          
          {/* Launch */}
          <div className="rounded-xl p-6 text-center bg-slate-50 border-2 border-slate-200 opacity-60">
            <div className="h-24 w-24 mx-auto mb-4 flex items-center justify-center">
              <Rocket className="h-16 w-16 text-slate-300" />
            </div>
            <h3 className="font-semibold text-slate-400 mb-1">Launch</h3>
            <p className="text-sm text-slate-400">Startet nach Fundament</p>
          </div>
          
          {/* Scale */}
          <div className="rounded-xl p-6 text-center bg-slate-50 border-2 border-slate-200 opacity-40">
            <div className="h-24 w-24 mx-auto mb-4 flex items-center justify-center">
              <TrendingUp className="h-16 w-16 text-slate-300" />
            </div>
            <h3 className="font-semibold text-slate-400 mb-1">Scale</h3>
            <p className="text-sm text-slate-400">Kommt nach Launch</p>
          </div>
        </div>
        
        {/* Estimated Timeline */}
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 mb-8 border border-blue-100">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-xl bg-blue-500 flex items-center justify-center">
                <Calendar className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900">Geschätzte Zeit bis Launch</h3>
                <p className="text-sm text-slate-500">Basierend auf aktuellem Fortschritt</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-3xl font-bold text-blue-600">~{weeksToLaunch} Wochen</p>
              <p className="text-sm text-slate-500">
                ca. {new Date(Date.now() + weeksToLaunch * 7 * 24 * 60 * 60 * 1000).toLocaleDateString('de-DE', { day: 'numeric', month: 'long' })}
              </p>
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-6">
          {/* Client Tasks */}
          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <h2 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-blue-500" />
              Deine Aufgaben
            </h2>
            <div className="space-y-3">
              {clientTasks.map(task => (
                <div 
                  key={task.id}
                  className={cn(
                    "flex items-center gap-3 p-3 rounded-lg border transition-all",
                    task.done 
                      ? "bg-emerald-50/50 border-emerald-200" 
                      : "bg-white border-slate-200 hover:border-blue-200"
                  )}
                >
                  <div className={cn(
                    "h-6 w-6 rounded-full flex items-center justify-center",
                    task.done ? "bg-emerald-500" : "border-2 border-slate-300"
                  )}>
                    {task.done && <CheckCircle2 className="h-4 w-4 text-white" />}
                  </div>
                  <div className="flex-1">
                    <p className={cn(
                      "font-medium",
                      task.done ? "text-slate-500 line-through" : "text-slate-900"
                    )}>
                      {task.title}
                    </p>
                  </div>
                  <span className={cn(
                    "text-xs px-2 py-1 rounded-full",
                    task.done 
                      ? "bg-emerald-100 text-emerald-700"
                      : "bg-slate-100 text-slate-600"
                  )}>
                    {task.dueDate}
                  </span>
                </div>
              ))}
            </div>
          </div>
          
          {/* Upcoming Meetings */}
          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <h2 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
              <Phone className="h-5 w-5 text-green-500" />
              Nächste Termine
            </h2>
            <div className="space-y-3">
              {upcomingMeetings.map(meeting => (
                <div 
                  key={meeting.id}
                  className="flex items-center gap-3 p-3 rounded-lg border border-slate-200 bg-white hover:border-green-200 transition-all"
                >
                  <div className="h-10 w-10 rounded-lg bg-green-100 flex items-center justify-center">
                    <Calendar className="h-5 w-5 text-green-600" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-slate-900">{meeting.title}</p>
                    <p className="text-sm text-slate-500">{meeting.date} • {meeting.time}</p>
                  </div>
                  <button className="text-sm text-green-600 hover:underline">
                    Beitreten
                  </button>
                </div>
              ))}
              <button className="w-full p-3 rounded-lg border-2 border-dashed border-slate-200 text-sm text-slate-500 hover:border-green-300 hover:text-green-600 transition-all">
                + Termin anfragen
              </button>
            </div>
          </div>
        </div>
        
        {/* Business Summary */}
        <div className="mt-8 bg-white rounded-xl border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-semibold text-slate-900 flex items-center gap-2">
              <FileOutput className="h-5 w-5 text-emerald-500" />
              Business Zusammenfassung
            </h2>
            <Link href={`/${project.slug}/one-pager`}>
              <button className="flex items-center gap-2 text-sm text-emerald-600 hover:underline">
                <Download className="h-4 w-4" />
                One-Pager herunterladen
              </button>
            </Link>
          </div>
          
          <div className="grid grid-cols-2 gap-6">
            {fundamentData.dasEchteBusiness.echtesGeschaeft && (
              <div>
                <p className="text-xs font-medium text-slate-400 uppercase mb-1">Das echte Geschäft</p>
                <p className="text-slate-900">{fundamentData.dasEchteBusiness.echtesGeschaeft}</p>
              </div>
            )}
            {fundamentData.icp.personaName && (
              <div>
                <p className="text-xs font-medium text-slate-400 uppercase mb-1">Idealer Kunde</p>
                <p className="text-slate-900">{fundamentData.icp.personaName}</p>
                <p className="text-sm text-slate-500">{fundamentData.icp.beruf}, {fundamentData.icp.alter}</p>
              </div>
            )}
            {fundamentData.kernbotschaft.hauptversprechen && (
              <div className="col-span-2">
                <p className="text-xs font-medium text-slate-400 uppercase mb-1">Hauptversprechen</p>
                <p className="text-lg font-medium text-[#F86A1B]">"{fundamentData.kernbotschaft.hauptversprechen}"</p>
              </div>
            )}
          </div>
        </div>
        
        {/* Contact Section */}
        <div className="mt-8 text-center">
          <p className="text-slate-500 mb-3">Fragen? Kontaktiere dein Team:</p>
          <div className="flex items-center justify-center gap-4">
            <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 transition-colors">
              <MessageSquare className="h-4 w-4" />
              <span className="text-sm font-medium">Chat öffnen</span>
            </button>
            <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#F86A1B] text-white hover:bg-[#E85A0B] transition-colors">
              <Phone className="h-4 w-4" />
              <span className="text-sm font-medium">Call vereinbaren</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

