'use client'

import { useParams } from 'next/navigation'
import { useState } from 'react'
import { Header } from '@/components/layout/Header'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { getProjectBySlug, projects } from '@/lib/projects-data'
import { cn } from '@/lib/utils'
import { 
  Sparkles,
  Check,
  X,
  Edit3,
  Clock,
  MessageSquare,
  ChevronRight,
  AlertCircle
} from 'lucide-react'

// Mock AI insights
const mockInsights = [
  {
    id: '1',
    type: 'icp',
    title: 'ICP-Erweiterung vorgeschlagen',
    content: 'Basierend auf dem Call vom 02.12. könnte der ICP um "Selbstständige mit 2-5 Jahren Erfahrung" erweitert werden.',
    source: 'Call-Transkript',
    sourceDate: '02.12.2025',
    confidence: 85,
    status: 'pending',
    suggestion: {
      field: 'ICP - Zielgruppe',
      current: 'Coaches mit 3-5 Jahren Erfahrung',
      proposed: 'Coaches & Selbstständige mit 2-5 Jahren Erfahrung'
    }
  },
  {
    id: '2',
    type: 'pricing',
    title: 'Pricing-Feedback erkannt',
    content: 'Der Kunde hat im Chat erwähnt, dass 15.000€ als faire Preisspanne angesehen wird.',
    source: 'WhatsApp Chat',
    sourceDate: '01.12.2025',
    confidence: 92,
    status: 'pending',
    suggestion: {
      field: 'Core-Angebot - Preis',
      current: '12.000€',
      proposed: '15.000€'
    }
  },
  {
    id: '3',
    type: 'brand',
    title: 'Tone of Voice Anpassung',
    content: 'In den letzten 3 Calls wurde verstärkt "Du" statt "Sie" verwendet.',
    source: 'Call-Analyse',
    sourceDate: '28.11.2025',
    confidence: 78,
    status: 'approved',
    suggestion: {
      field: 'Brand Identity - Ansprache',
      current: 'Sie',
      proposed: 'Du'
    }
  },
  {
    id: '4',
    type: 'channels',
    title: 'Neuer Kanal identifiziert',
    content: 'Der Kunde hat mehrfach LinkedIn als wichtigen Kanal erwähnt.',
    source: 'Meeting Notes',
    sourceDate: '25.11.2025',
    confidence: 88,
    status: 'rejected',
    suggestion: {
      field: 'Kanäle',
      current: 'Instagram, YouTube',
      proposed: 'Instagram, YouTube, LinkedIn'
    }
  }
]

type InsightStatus = 'pending' | 'approved' | 'rejected'

export default function AgentPage() {
  const params = useParams()
  const projectSlug = params.projectSlug as string
  const project = getProjectBySlug(projectSlug) || projects[0]
  const [insights, setInsights] = useState(mockInsights)
  const [selectedInsight, setSelectedInsight] = useState<typeof mockInsights[0] | null>(null)
  const [filter, setFilter] = useState<'all' | InsightStatus>('all')
  
  const filteredInsights = filter === 'all' 
    ? insights 
    : insights.filter(i => i.status === filter)
  
  const pendingCount = insights.filter(i => i.status === 'pending').length
  
  const handleApprove = (id: string) => {
    setInsights(prev => prev.map(i => i.id === id ? { ...i, status: 'approved' as const } : i))
    setSelectedInsight(null)
  }
  
  const handleReject = (id: string) => {
    setInsights(prev => prev.map(i => i.id === id ? { ...i, status: 'rejected' as const } : i))
    setSelectedInsight(null)
  }
  
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <Header 
        breadcrumbs={[
          { label: project.name, href: `/${project.slug}` },
          { label: 'Agent' }
        ]} 
      />
      
      <div className="p-6 max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
              <Sparkles className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900 dark:text-white">Agent Insights</h1>
              <p className="text-sm text-slate-500 dark:text-slate-400">KI-generierte Vorschläge zur Überprüfung</p>
            </div>
          </div>
          {pendingCount > 0 && (
            <div className="flex items-center gap-2 px-3 py-1.5 bg-amber-100 dark:bg-amber-900/30 rounded-full">
              <AlertCircle className="h-4 w-4 text-amber-600 dark:text-amber-400" />
              <span className="text-sm font-medium text-amber-700 dark:text-amber-300">{pendingCount} zur Prüfung</span>
            </div>
          )}
        </div>
        
        {/* Filter Tabs */}
        <div className="flex items-center gap-2 mb-6">
          {[
            { key: 'all', label: 'Alle' },
            { key: 'pending', label: 'Offen' },
            { key: 'approved', label: 'Übernommen' },
            { key: 'rejected', label: 'Abgelehnt' },
          ].map(tab => (
            <button
              key={tab.key}
              onClick={() => setFilter(tab.key as typeof filter)}
              className={cn(
                "px-4 py-2 rounded-lg text-sm font-medium transition-all",
                filter === tab.key 
                  ? "bg-slate-900 dark:bg-white text-white dark:text-slate-900" 
                  : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>
        
        <div className="grid grid-cols-12 gap-6">
          {/* Insights List */}
          <div className="col-span-5 space-y-3">
            {filteredInsights.length === 0 ? (
              <Card className="dark:bg-slate-900 dark:border-slate-800">
                <CardContent className="p-8 text-center">
                  <Sparkles className="h-8 w-8 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
                  <p className="text-slate-500 dark:text-slate-400">Keine Insights in dieser Kategorie</p>
                </CardContent>
              </Card>
            ) : (
              filteredInsights.map(insight => (
                <Card 
                  key={insight.id}
                  className={cn(
                    "cursor-pointer transition-all dark:bg-slate-900 dark:border-slate-800",
                    selectedInsight?.id === insight.id && "ring-2 ring-[#F86A1B]",
                    insight.status === 'approved' && "bg-emerald-50/50 dark:bg-emerald-900/10 border-emerald-200 dark:border-emerald-800",
                    insight.status === 'rejected' && "bg-slate-50 dark:bg-slate-800/50 opacity-60"
                  )}
                  onClick={() => setSelectedInsight(insight)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <div className={cn(
                        "h-8 w-8 rounded-lg flex items-center justify-center flex-shrink-0",
                        insight.status === 'pending' && "bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400",
                        insight.status === 'approved' && "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400",
                        insight.status === 'rejected' && "bg-slate-200 dark:bg-slate-700 text-slate-500 dark:text-slate-400"
                      )}>
                        {insight.status === 'pending' && <Clock className="h-4 w-4" />}
                        {insight.status === 'approved' && <Check className="h-4 w-4" />}
                        {insight.status === 'rejected' && <X className="h-4 w-4" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium text-slate-900 dark:text-white">{insight.title}</h3>
                        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">{insight.content}</p>
                        <div className="flex items-center gap-3 mt-2">
                          <span className="text-xs text-slate-400 dark:text-slate-500">{insight.source}</span>
                          <span className="text-xs text-slate-300 dark:text-slate-600">•</span>
                          <span className="text-xs text-slate-400 dark:text-slate-500">{insight.sourceDate}</span>
                        </div>
                      </div>
                      <ChevronRight className="h-4 w-4 text-slate-300 dark:text-slate-600" />
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
          
          {/* Insight Detail */}
          <div className="col-span-7">
            {selectedInsight ? (
              <Card className="sticky top-24 dark:bg-slate-900 dark:border-slate-800">
                <CardContent className="p-6">
                  {/* Header */}
                  <div className="flex items-center gap-3 mb-4">
                    <div className={cn(
                      "h-10 w-10 rounded-xl flex items-center justify-center",
                      selectedInsight.status === 'pending' && "bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400",
                      selectedInsight.status === 'approved' && "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400",
                      selectedInsight.status === 'rejected' && "bg-slate-200 dark:bg-slate-700 text-slate-500 dark:text-slate-400"
                    )}>
                      <Sparkles className="h-5 w-5" />
                    </div>
                    <div>
                      <h2 className="text-lg font-semibold text-slate-900 dark:text-white">{selectedInsight.title}</h2>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-xs text-slate-400 dark:text-slate-500">{selectedInsight.source}</span>
                        <span className="text-xs text-slate-300 dark:text-slate-600">•</span>
                        <span className="text-xs text-slate-400 dark:text-slate-500">{selectedInsight.sourceDate}</span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Content */}
                  <p className="text-slate-600 dark:text-slate-300 mb-6">{selectedInsight.content}</p>
                  
                  {/* Confidence */}
                  <div className="mb-6">
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span className="text-slate-500 dark:text-slate-400">KI-Konfidenz</span>
                      <span className={cn(
                        "font-medium",
                        selectedInsight.confidence >= 80 ? "text-emerald-600 dark:text-emerald-400" : "text-amber-600 dark:text-amber-400"
                      )}>
                        {selectedInsight.confidence}%
                      </span>
                    </div>
                    <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                      <div 
                        className={cn(
                          "h-full rounded-full",
                          selectedInsight.confidence >= 80 ? "bg-emerald-500" : "bg-amber-500"
                        )}
                        style={{ width: `${selectedInsight.confidence}%` }}
                      />
                    </div>
                  </div>
                  
                  {/* Suggestion */}
                  <div className="border border-slate-200 dark:border-slate-700 rounded-lg p-4 mb-6">
                    <h4 className="text-sm font-medium text-slate-900 dark:text-white mb-3">Vorgeschlagene Änderung</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">{selectedInsight.suggestion.field}</p>
                    
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-red-500 dark:text-red-400 font-medium w-16">Aktuell:</span>
                        <span className="text-sm text-slate-600 dark:text-slate-400 line-through">{selectedInsight.suggestion.current}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-emerald-500 dark:text-emerald-400 font-medium w-16">Neu:</span>
                        <span className="text-sm text-slate-900 dark:text-white font-medium">{selectedInsight.suggestion.proposed}</span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Actions */}
                  {selectedInsight.status === 'pending' ? (
                    <div className="flex items-center gap-3">
                      <Button 
                        onClick={() => handleApprove(selectedInsight.id)}
                        className="flex-1 gap-2 bg-emerald-600 hover:bg-emerald-700"
                      >
                        <Check className="h-4 w-4" />
                        Übernehmen
                      </Button>
                      <Button 
                        onClick={() => handleReject(selectedInsight.id)}
                        variant="outline"
                        className="flex-1 gap-2 dark:border-slate-700 dark:hover:bg-slate-800"
                      >
                        <X className="h-4 w-4" />
                        Ablehnen
                      </Button>
                      <Button variant="outline" className="gap-2 dark:border-slate-700 dark:hover:bg-slate-800">
                        <Edit3 className="h-4 w-4" />
                        Bearbeiten
                      </Button>
                    </div>
                  ) : (
                    <div className={cn(
                      "p-3 rounded-lg text-center",
                      selectedInsight.status === 'approved' && "bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400",
                      selectedInsight.status === 'rejected' && "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400"
                    )}>
                      {selectedInsight.status === 'approved' && '✓ Übernommen'}
                      {selectedInsight.status === 'rejected' && '✕ Abgelehnt'}
                    </div>
                  )}
                </CardContent>
              </Card>
            ) : (
              <Card className="dark:bg-slate-900 dark:border-slate-800">
                <CardContent className="p-8 text-center">
                  <MessageSquare className="h-10 w-10 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
                  <p className="text-slate-500 dark:text-slate-400">Wähle einen Insight aus, um Details zu sehen</p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
