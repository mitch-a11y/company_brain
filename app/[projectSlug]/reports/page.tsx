'use client'

import { useState } from 'react'
import { useParams } from 'next/navigation'
import { Header } from '@/components/layout/Header'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { getProjectBySlug, projects } from '@/lib/projects-data'
import { getFundamentProgress, getBereichStatus } from '@/lib/fundament-data'
import { fundamentBereiche, statusConfig, FundamentStatus } from '@/lib/fundament-types'
import { cn } from '@/lib/utils'
import { 
  FileText,
  Download,
  Send,
  Calendar,
  TrendingUp,
  CheckCircle2,
  Clock,
  Target,
  ChevronRight,
  Printer,
  Share2,
  ArrowUp,
  ArrowDown,
  Minus
} from 'lucide-react'

// Mock report data
interface WeeklyReport {
  id: string
  weekNumber: number
  year: number
  createdAt: Date
  summary: {
    tasksCompleted: number
    tasksTotal: number
    fundametProgress: number
    fundametProgressChange: number
    bereicheCompleted: string[]
    bereicheInProgress: string[]
    highlights: string[]
    blockers: string[]
    nextWeekPriorities: string[]
  }
}

const mockReports: WeeklyReport[] = [
  {
    id: 'r1',
    weekNumber: 49,
    year: 2024,
    createdAt: new Date(2024, 11, 1),
    summary: {
      tasksCompleted: 8,
      tasksTotal: 12,
      fundametProgress: 68,
      fundametProgressChange: 12,
      bereicheCompleted: ['das-echte-business', 'kernbotschaft'],
      bereicheInProgress: ['icp', 'positionierung', 'brand-identity'],
      highlights: [
        'Brand Identity Review erfolgreich abgeschlossen',
        'ICP Workshop mit Kunde durchgeführt',
        'Landing Page Template ausgewählt'
      ],
      blockers: [
        'Wartet auf Produktfotos vom Kunden'
      ],
      nextWeekPriorities: [
        'ICP finalisieren',
        'Pricing-Strategie definieren',
        'Social Media Accounts erstellen'
      ]
    }
  },
  {
    id: 'r2',
    weekNumber: 48,
    year: 2024,
    createdAt: new Date(2024, 10, 24),
    summary: {
      tasksCompleted: 6,
      tasksTotal: 10,
      fundametProgress: 56,
      fundametProgressChange: 8,
      bereicheCompleted: ['vision-werte'],
      bereicheInProgress: ['das-echte-business', 'kernbotschaft', 'icp'],
      highlights: [
        'Vision & Werte Workshop abgeschlossen',
        'Kernbotschaft erste Version erstellt',
        'Wettbewerbsanalyse gestartet'
      ],
      blockers: [],
      nextWeekPriorities: [
        'Brand Identity Review vorbereiten',
        'ICP Workshop planen',
        'Das echte Business definieren'
      ]
    }
  }
]

export default function ReportsPage() {
  const params = useParams()
  const projectSlug = params.projectSlug as string
  const project = getProjectBySlug(projectSlug) || projects[0]
  
  const [selectedReport, setSelectedReport] = useState<WeeklyReport>(mockReports[0])
  
  const progress = getFundamentProgress(project.id)
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-emerald-50/30">
      <Header 
        breadcrumbs={[
          { label: project.name, href: `/${project.slug}` },
          { label: 'Berichte' }
        ]} 
      />
      
      <div className="p-6 max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Wochenberichte</h1>
            <p className="text-sm text-slate-500">
              Fortschrittsupdates für {project.name}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" className="gap-2">
              <Printer className="h-4 w-4" />
              Drucken
            </Button>
            <Button variant="outline" className="gap-2">
              <Download className="h-4 w-4" />
              PDF Export
            </Button>
            <Button className="gap-2 bg-emerald-600 hover:bg-emerald-700">
              <Send className="h-4 w-4" />
              An Kunde senden
            </Button>
          </div>
        </div>
        
        <div className="grid grid-cols-12 gap-6">
          {/* Report List */}
          <div className="col-span-3 space-y-2">
            <h2 className="text-sm font-semibold text-slate-400 uppercase mb-3">Alle Berichte</h2>
            {mockReports.map(report => (
              <button
                key={report.id}
                onClick={() => setSelectedReport(report)}
                className={cn(
                  "w-full text-left p-3 rounded-lg border transition-all",
                  selectedReport.id === report.id
                    ? "border-emerald-500 bg-emerald-50"
                    : "border-slate-200 bg-white hover:border-slate-300"
                )}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-slate-900">KW {report.weekNumber}</p>
                    <p className="text-xs text-slate-500">
                      {report.createdAt.toLocaleDateString('de-DE', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </p>
                  </div>
                  <ChevronRight className={cn(
                    "h-4 w-4 text-slate-400 transition-transform",
                    selectedReport.id === report.id && "rotate-90"
                  )} />
                </div>
              </button>
            ))}
          </div>
          
          {/* Report Detail */}
          <div className="col-span-9">
            <Card className="overflow-hidden">
              {/* Report Header */}
              <div className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <Badge className="bg-white/20 text-white mb-2">
                      Wochenbericht
                    </Badge>
                    <h2 className="text-2xl font-bold">Kalenderwoche {selectedReport.weekNumber}, {selectedReport.year}</h2>
                    <p className="text-emerald-100 mt-1">
                      {project.name} • Erstellt am {selectedReport.createdAt.toLocaleDateString('de-DE')}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-emerald-100 text-sm">Fundament-Fortschritt</p>
                    <div className="flex items-center gap-2">
                      <span className="text-4xl font-bold">{selectedReport.summary.fundametProgress}%</span>
                      <span className={cn(
                        "flex items-center gap-0.5 text-sm px-2 py-0.5 rounded-full",
                        selectedReport.summary.fundametProgressChange > 0 
                          ? "bg-emerald-400/30 text-emerald-100" 
                          : "bg-red-400/30 text-red-100"
                      )}>
                        {selectedReport.summary.fundametProgressChange > 0 ? (
                          <ArrowUp className="h-3 w-3" />
                        ) : selectedReport.summary.fundametProgressChange < 0 ? (
                          <ArrowDown className="h-3 w-3" />
                        ) : (
                          <Minus className="h-3 w-3" />
                        )}
                        {Math.abs(selectedReport.summary.fundametProgressChange)}%
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              
              <CardContent className="p-6 space-y-6">
                {/* Quick Stats */}
                <div className="grid grid-cols-3 gap-4">
                  <div className="p-4 bg-slate-50 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                      <span className="text-sm text-slate-500">Tasks erledigt</span>
                    </div>
                    <p className="text-2xl font-bold text-slate-900">
                      {selectedReport.summary.tasksCompleted}/{selectedReport.summary.tasksTotal}
                    </p>
                  </div>
                  <div className="p-4 bg-emerald-50 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Target className="h-4 w-4 text-emerald-500" />
                      <span className="text-sm text-slate-500">Bereiche abgeschlossen</span>
                    </div>
                    <p className="text-2xl font-bold text-emerald-700">
                      {selectedReport.summary.bereicheCompleted.length}
                    </p>
                  </div>
                  <div className="p-4 bg-amber-50 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Clock className="h-4 w-4 text-amber-500" />
                      <span className="text-sm text-slate-500">In Bearbeitung</span>
                    </div>
                    <p className="text-2xl font-bold text-amber-700">
                      {selectedReport.summary.bereicheInProgress.length}
                    </p>
                  </div>
                </div>
                
                {/* Progress Bar */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-slate-700">Gesamtfortschritt Fundament</span>
                    <span className="text-sm text-slate-500">{selectedReport.summary.fundametProgress}%</span>
                  </div>
                  <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full transition-all"
                      style={{ width: `${selectedReport.summary.fundametProgress}%` }}
                    />
                  </div>
                </div>
                
                {/* Highlights */}
                <div>
                  <h3 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                    <TrendingUp className="h-4 w-4 text-emerald-500" />
                    Highlights dieser Woche
                  </h3>
                  <ul className="space-y-2">
                    {selectedReport.summary.highlights.map((highlight, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-slate-600">
                        <span className="text-emerald-500 mt-1">✓</span>
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
                
                {/* Blockers */}
                {selectedReport.summary.blockers.length > 0 && (
                  <div className="p-4 bg-red-50 rounded-lg border border-red-100">
                    <h3 className="font-semibold text-red-700 mb-2">⚠️ Blocker / Wartet auf</h3>
                    <ul className="space-y-1">
                      {selectedReport.summary.blockers.map((blocker, idx) => (
                        <li key={idx} className="text-red-600 text-sm">• {blocker}</li>
                      ))}
                    </ul>
                  </div>
                )}
                
                {/* Bereiche Status */}
                <div className="grid grid-cols-2 gap-4">
                  {/* Completed */}
                  <div>
                    <h3 className="font-semibold text-emerald-700 mb-2 flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4" />
                      Diese Woche abgeschlossen
                    </h3>
                    <div className="space-y-1">
                      {selectedReport.summary.bereicheCompleted.map(key => {
                        const bereich = fundamentBereiche.find(b => b.key === key)
                        if (!bereich) return null
                        return (
                          <div key={key} className="flex items-center gap-2 p-2 bg-emerald-50 rounded-lg">
                            <span>{bereich.icon}</span>
                            <span className="text-sm font-medium text-emerald-700">{bereich.shortTitle}</span>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                  
                  {/* In Progress */}
                  <div>
                    <h3 className="font-semibold text-amber-700 mb-2 flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      In Bearbeitung
                    </h3>
                    <div className="space-y-1">
                      {selectedReport.summary.bereicheInProgress.map(key => {
                        const bereich = fundamentBereiche.find(b => b.key === key)
                        if (!bereich) return null
                        return (
                          <div key={key} className="flex items-center gap-2 p-2 bg-amber-50 rounded-lg">
                            <span>{bereich.icon}</span>
                            <span className="text-sm font-medium text-amber-700">{bereich.shortTitle}</span>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                </div>
                
                {/* Next Week */}
                <div className="p-4 bg-blue-50 rounded-lg border border-blue-100">
                  <h3 className="font-semibold text-blue-700 mb-3 flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    Prioritäten nächste Woche
                  </h3>
                  <ol className="space-y-2">
                    {selectedReport.summary.nextWeekPriorities.map((priority, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-blue-700">
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-200 text-xs font-bold">
                          {idx + 1}
                        </span>
                        {priority}
                      </li>
                    ))}
                  </ol>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

