'use client'

import { useState } from 'react'
import { useParams } from 'next/navigation'
import { Header } from '@/components/layout/Header'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { getProjectBySlug, projects } from '@/lib/projects-data'
import { 
  getImportsByProject, 
  getPendingInsightsByProject,
  getInsightsByImport,
  simulateAIExtraction
} from '@/lib/import-data'
import { 
  ImportSourceType, 
  sourceTypeConfig,
  ImportedContent,
  ExtractedInsight
} from '@/lib/import-types'
import { fundamentBereiche } from '@/lib/fundament-types'
import { cn, timeAgo } from '@/lib/utils'
import { 
  Upload,
  Plus,
  FileText,
  MessageSquare,
  Mail,
  Mic,
  File,
  Clock,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  ChevronRight,
  X,
  Zap,
  ArrowRight,
  Brain,
  Target,
  Loader2
} from 'lucide-react'
import Link from 'next/link'

export default function ImportHubPage() {
  const params = useParams()
  const projectSlug = params.projectSlug as string
  const project = getProjectBySlug(projectSlug) || projects[0]
  
  const imports = getImportsByProject(project.id)
  const pendingInsights = getPendingInsightsByProject(project.id)
  
  const [showNewImport, setShowNewImport] = useState(false)
  const [selectedImport, setSelectedImport] = useState<ImportedContent | null>(null)
  const [newImportType, setNewImportType] = useState<ImportSourceType>('call_transcript')
  const [newImportTitle, setNewImportTitle] = useState('')
  const [newImportContent, setNewImportContent] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)
  const [extractedPreview, setExtractedPreview] = useState<Partial<ExtractedInsight>[]>([])
  
  const handleAnalyze = () => {
    if (!newImportContent) return
    setIsProcessing(true)
    
    // Simulate AI processing
    setTimeout(() => {
      const insights = simulateAIExtraction(newImportContent, project.id)
      setExtractedPreview(insights)
      setIsProcessing(false)
    }, 1500)
  }
  
  const statusColors = {
    pending: 'bg-amber-100 text-amber-700',
    processing: 'bg-blue-100 text-blue-700',
    reviewed: 'bg-emerald-100 text-emerald-700',
    distributed: 'bg-slate-100 text-slate-700',
    archived: 'bg-slate-100 text-slate-500'
  }
  
  const statusLabels = {
    pending: 'Neu',
    processing: 'Verarbeitung...',
    reviewed: 'Analysiert',
    distributed: 'Verteilt',
    archived: 'Archiviert'
  }
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50/30">
      <Header 
        breadcrumbs={[
          { label: project.name, href: `/${project.slug}` },
          { label: 'Import Hub' }
        ]} 
      />
      
      <div className="p-8 max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-start justify-between mb-8">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
                <Upload className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-slate-900">Import Hub</h1>
                <p className="text-slate-500">Sammle Wissen aus Calls, Chats und Dokumenten</p>
              </div>
            </div>
          </div>
          <Button 
            onClick={() => setShowNewImport(true)}
            className="gap-2 bg-[#F86A1B] hover:bg-[#E85A0B]"
          >
            <Plus className="h-4 w-4" />
            Neuer Import
          </Button>
        </div>
        
        {/* Pending Insights Banner */}
        {pendingInsights.length > 0 && (
          <Card className="mb-6 border-amber-200 bg-gradient-to-r from-amber-50 to-orange-50">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-amber-100 flex items-center justify-center">
                    <Sparkles className="h-5 w-5 text-amber-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">
                      {pendingInsights.length} neue Insights warten auf Review
                    </p>
                    <p className="text-sm text-slate-500">
                      Agent hat relevante Informationen aus deinen Imports extrahiert
                    </p>
                  </div>
                </div>
                <Link href={`/${project.slug}/inbox`}>
                  <Button variant="outline" className="gap-2">
                    Zum Agent Inbox
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        )}
        
        {/* Quick Import Types */}
        <div className="grid grid-cols-6 gap-4 mb-8">
          {(Object.entries(sourceTypeConfig) as [ImportSourceType, typeof sourceTypeConfig[ImportSourceType]][]).map(([type, config]) => (
            <button
              key={type}
              onClick={() => {
                setNewImportType(type)
                setShowNewImport(true)
              }}
              className="p-4 rounded-xl border border-slate-200 bg-white hover:border-[#F86A1B] hover:shadow-md transition-all group text-center"
            >
              <span className="text-2xl block mb-2">{config.icon}</span>
              <p className="text-sm font-medium text-slate-700 group-hover:text-[#F86A1B]">
                {config.label}
              </p>
            </button>
          ))}
        </div>
        
        <div className="grid grid-cols-3 gap-6">
          {/* Import List */}
          <div className="col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-slate-400" />
                  Importierte Inhalte
                  <Badge variant="secondary" className="ml-2">{imports.length}</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {imports.length === 0 ? (
                  <div className="text-center py-12">
                    <div className="h-16 w-16 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-4">
                      <Upload className="h-8 w-8 text-slate-400" />
                    </div>
                    <p className="text-slate-500 mb-2">Noch keine Imports</p>
                    <p className="text-sm text-slate-400 mb-4">
                      Füge Call-Transkripte, Chat-Verläufe oder Notizen hinzu
                    </p>
                    <Button onClick={() => setShowNewImport(true)} className="gap-2">
                      <Plus className="h-4 w-4" />
                      Ersten Import erstellen
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {imports.map(imp => {
                      const config = sourceTypeConfig[imp.sourceType]
                      const insights = getInsightsByImport(imp.id)
                      return (
                        <button
                          key={imp.id}
                          onClick={() => setSelectedImport(imp)}
                          className={cn(
                            "w-full text-left p-4 rounded-lg border transition-all",
                            selectedImport?.id === imp.id 
                              ? "border-[#F86A1B] bg-orange-50" 
                              : "border-slate-200 hover:border-slate-300 hover:bg-slate-50"
                          )}
                        >
                          <div className="flex items-start gap-3">
                            <span className="text-xl">{config.icon}</span>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-1">
                                <p className="font-medium text-slate-900 truncate">
                                  {imp.title}
                                </p>
                                <Badge className={statusColors[imp.status]}>
                                  {statusLabels[imp.status]}
                                </Badge>
                              </div>
                              <div className="flex items-center gap-4 text-sm text-slate-500">
                                <span>{config.label}</span>
                                {imp.metadata.date && (
                                  <span className="flex items-center gap-1">
                                    <Clock className="h-3 w-3" />
                                    {new Date(imp.metadata.date).toLocaleDateString('de-DE')}
                                  </span>
                                )}
                                {insights.length > 0 && (
                                  <span className="flex items-center gap-1 text-amber-600">
                                    <Sparkles className="h-3 w-3" />
                                    {insights.length} Insights
                                  </span>
                                )}
                              </div>
                            </div>
                            <ChevronRight className="h-5 w-5 text-slate-300" />
                          </div>
                        </button>
                      )
                    })}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
          
          {/* Detail / Preview */}
          <div>
            {selectedImport ? (
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base flex items-center gap-2">
                      <span className="text-lg">{sourceTypeConfig[selectedImport.sourceType].icon}</span>
                      Detail
                    </CardTitle>
                    <button 
                      onClick={() => setSelectedImport(null)}
                      className="text-slate-400 hover:text-slate-600"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-1">{selectedImport.title}</h3>
                    {selectedImport.metadata.participants && (
                      <p className="text-sm text-slate-500">
                        👥 {selectedImport.metadata.participants.join(', ')}
                      </p>
                    )}
                  </div>
                  
                  <div className="p-3 rounded-lg bg-slate-50 max-h-48 overflow-y-auto">
                    <p className="text-sm text-slate-600 whitespace-pre-wrap">
                      {selectedImport.content.slice(0, 500)}
                      {selectedImport.content.length > 500 && '...'}
                    </p>
                  </div>
                  
                  {/* Extracted Insights */}
                  {getInsightsByImport(selectedImport.id).length > 0 && (
                    <div>
                      <p className="text-sm font-medium text-slate-700 mb-2 flex items-center gap-2">
                        <Sparkles className="h-4 w-4 text-amber-500" />
                        Extrahierte Insights
                      </p>
                      <div className="space-y-2">
                        {getInsightsByImport(selectedImport.id).map(insight => {
                          const bereich = fundamentBereiche.find(b => b.key === insight.suggestedBereich)
                          return (
                            <div 
                              key={insight.id}
                              className="p-3 rounded-lg border border-slate-200 bg-white"
                            >
                              <div className="flex items-start gap-2 mb-2">
                                <span>{bereich?.icon}</span>
                                <Badge variant="secondary" className="text-xs">
                                  {bereich?.shortTitle}
                                </Badge>
                                <Badge 
                                  className={cn(
                                    "text-xs ml-auto",
                                    insight.status === 'pending' && "bg-amber-100 text-amber-700",
                                    insight.status === 'approved' && "bg-emerald-100 text-emerald-700"
                                  )}
                                >
                                  {insight.confidence}% sicher
                                </Badge>
                              </div>
                              <p className="text-sm text-slate-600">{insight.content}</p>
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ) : (
              <Card className="bg-slate-50/50">
                <CardContent className="p-8 text-center">
                  <div className="h-12 w-12 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-3">
                    <FileText className="h-6 w-6 text-slate-400" />
                  </div>
                  <p className="text-slate-500">Wähle einen Import aus um Details zu sehen</p>
                </CardContent>
              </Card>
            )}
            
            {/* How it works */}
            <Card className="mt-6">
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center gap-2">
                  <Brain className="h-4 w-4 text-[#F86A1B]" />
                  So funktioniert's
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex gap-3">
                    <div className="h-6 w-6 rounded-full bg-blue-100 flex items-center justify-center shrink-0 text-xs font-semibold text-blue-700">
                      1
                    </div>
                    <p className="text-sm text-slate-600">
                      <span className="font-medium">Import:</span> Füge Transkripte, Chats oder Notizen ein
                    </p>
                  </div>
                  <div className="flex gap-3">
                    <div className="h-6 w-6 rounded-full bg-amber-100 flex items-center justify-center shrink-0 text-xs font-semibold text-amber-700">
                      2
                    </div>
                    <p className="text-sm text-slate-600">
                      <span className="font-medium">Analyse:</span> Agent extrahiert relevante Insights
                    </p>
                  </div>
                  <div className="flex gap-3">
                    <div className="h-6 w-6 rounded-full bg-emerald-100 flex items-center justify-center shrink-0 text-xs font-semibold text-emerald-700">
                      3
                    </div>
                    <p className="text-sm text-slate-600">
                      <span className="font-medium">Review:</span> Du bestätigst und Infos fließen ins Fundament
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      
      {/* New Import Modal */}
      {showNewImport && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-hidden">
            <div className="p-6 border-b border-slate-200">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-slate-900">Neuer Import</h2>
                <button 
                  onClick={() => {
                    setShowNewImport(false)
                    setExtractedPreview([])
                    setNewImportTitle('')
                    setNewImportContent('')
                  }}
                  className="text-slate-400 hover:text-slate-600"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>
            
            <div className="p-6 overflow-y-auto max-h-[calc(90vh-180px)]">
              {/* Type Selection */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Quellentyp
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {(Object.entries(sourceTypeConfig) as [ImportSourceType, typeof sourceTypeConfig[ImportSourceType]][]).slice(0, 4).map(([type, config]) => (
                    <button
                      key={type}
                      onClick={() => setNewImportType(type)}
                      className={cn(
                        "p-3 rounded-lg border text-center transition-all",
                        newImportType === type 
                          ? "border-[#F86A1B] bg-orange-50" 
                          : "border-slate-200 hover:border-slate-300"
                      )}
                    >
                      <span className="text-xl block mb-1">{config.icon}</span>
                      <p className="text-xs font-medium text-slate-700">{config.label}</p>
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Title */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Titel
                </label>
                <input
                  type="text"
                  value={newImportTitle}
                  onChange={(e) => setNewImportTitle(e.target.value)}
                  placeholder="z.B. Discovery Call mit Max"
                  className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:border-[#F86A1B] focus:ring-2 focus:ring-orange-100 outline-none"
                />
              </div>
              
              {/* Content */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Inhalt
                </label>
                <textarea
                  value={newImportContent}
                  onChange={(e) => setNewImportContent(e.target.value)}
                  placeholder="Füge hier den Inhalt ein (Transkript, Chat-Verlauf, Notizen...)"
                  rows={10}
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-[#F86A1B] focus:ring-2 focus:ring-orange-100 outline-none resize-none font-mono text-sm"
                />
              </div>
              
              {/* Analyze Button */}
              {newImportContent && extractedPreview.length === 0 && (
                <Button 
                  onClick={handleAnalyze}
                  disabled={isProcessing}
                  variant="outline"
                  className="w-full gap-2 mb-4"
                >
                  {isProcessing ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Agent analysiert...
                    </>
                  ) : (
                    <>
                      <Zap className="h-4 w-4" />
                      Vorschau: Was findet der Agent?
                    </>
                  )}
                </Button>
              )}
              
              {/* Extracted Preview */}
              {extractedPreview.length > 0 && (
                <div className="mb-4 p-4 rounded-lg bg-emerald-50 border border-emerald-200">
                  <p className="font-medium text-emerald-800 mb-3 flex items-center gap-2">
                    <Sparkles className="h-4 w-4" />
                    Agent würde diese Bereiche aktualisieren:
                  </p>
                  <div className="space-y-2">
                    {extractedPreview.map((insight, idx) => {
                      const bereich = fundamentBereiche.find(b => b.key === insight.suggestedBereich)
                      return (
                        <div key={idx} className="flex items-center gap-2 text-sm">
                          <span>{bereich?.icon}</span>
                          <span className="font-medium text-slate-700">{bereich?.title}</span>
                          <Badge className="bg-emerald-100 text-emerald-700 text-xs">
                            {insight.confidence}% sicher
                          </Badge>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )}
            </div>
            
            <div className="p-6 border-t border-slate-200 bg-slate-50 flex justify-end gap-3">
              <Button 
                variant="outline"
                onClick={() => {
                  setShowNewImport(false)
                  setExtractedPreview([])
                  setNewImportTitle('')
                  setNewImportContent('')
                }}
              >
                Abbrechen
              </Button>
              <Button 
                className="gap-2 bg-[#F86A1B] hover:bg-[#E85A0B]"
                disabled={!newImportTitle || !newImportContent}
              >
                <Upload className="h-4 w-4" />
                Importieren & Analysieren
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

