'use client'

import { useState, useRef } from 'react'
import { useParams } from 'next/navigation'
import { Header } from '@/components/layout/Header'
import { Badge } from '@/components/ui/badge'
import { getProjectBySlug, projects, getNotesByProject, Note } from '@/lib/projects-data'
import { getImportsByProject } from '@/lib/import-data'
import { ImportSourceType, sourceTypeConfig } from '@/lib/import-types'
import { fundamentBereiche } from '@/lib/fundament-types'
import { cn } from '@/lib/utils'
import { 
  Inbox as InboxIcon,
  Plus,
  Search,
  Phone,
  MessageSquare,
  Mail,
  FileText,
  Sparkles,
  ChevronRight,
  Clock,
  CheckCircle2,
  X,
  Upload,
  ArrowRight,
  Zap,
  Bot,
  Edit3,
  Trash2,
  Archive,
  Eye
} from 'lucide-react'
import Link from 'next/link'
import { GeniusFloatingHelper } from '@/components/GeniusHelper'

// Combined content type
interface InboxItem {
  id: string
  type: 'import' | 'note'
  title: string
  content: string
  sourceType: string
  sourceDetail?: string
  status: 'new' | 'analyzing' | 'reviewed' | 'assigned' | 'archived'
  createdAt: string
  tags?: string[]
  suggestedBereich?: string
  insights?: { content: string; bereich: string; confidence: number }[]
}

// Status flow configuration
const statusFlow = {
  new: { label: 'Neu', color: 'bg-amber-500', textColor: 'text-amber-400', icon: Sparkles },
  analyzing: { label: 'Analysiert', color: 'bg-blue-500', textColor: 'text-blue-400', icon: Zap },
  reviewed: { label: 'Reviewed', color: 'bg-purple-500', textColor: 'text-purple-400', icon: Eye },
  assigned: { label: 'Zugeordnet', color: 'bg-emerald-500', textColor: 'text-emerald-400', icon: CheckCircle2 },
  archived: { label: 'Archiviert', color: 'bg-slate-500', textColor: 'text-slate-400', icon: Archive },
}

// Content type tabs
const contentTabs = [
  { id: 'all', label: 'Alle', icon: InboxIcon },
  { id: 'calls', label: 'Calls', icon: Phone },
  { id: 'chats', label: 'Chats', icon: MessageSquare },
  { id: 'emails', label: 'E-Mails', icon: Mail },
  { id: 'docs', label: 'Dokumente', icon: FileText },
  { id: 'notes', label: 'Notizen', icon: Edit3 },
]

export default function InboxPage() {
  const params = useParams()
  const projectSlug = params.projectSlug as string
  const project = getProjectBySlug(projectSlug) || projects[0]
  
  // State
  const [activeTab, setActiveTab] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedItem, setSelectedItem] = useState<InboxItem | null>(null)
  const [showNewImport, setShowNewImport] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  
  // New import state
  const [newImportType, setNewImportType] = useState<ImportSourceType>('call_transcript')
  const [newImportTitle, setNewImportTitle] = useState('')
  const [newImportContent, setNewImportContent] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)
  
  // Combine imports and notes into unified inbox items
  const imports = getImportsByProject(project.id)
  const notes = getNotesByProject(project.id)
  
  const inboxItems: InboxItem[] = [
    ...imports.map(imp => ({
      id: imp.id,
      type: 'import' as const,
      title: imp.title,
      content: imp.content,
      sourceType: imp.sourceType,
      status: imp.status === 'pending' ? 'new' as const : 
              imp.status === 'reviewed' ? 'analyzed' as const : 
              imp.status as InboxItem['status'],
      createdAt: imp.metadata.date || new Date().toISOString(),
      insights: []
    })),
    ...notes.map(note => ({
      id: note.id,
      type: 'note' as const,
      title: note.title,
      content: note.content,
      sourceType: note.source,
      sourceDetail: note.sourceDetail,
      status: note.status === 'new' ? 'new' as const : 'assigned' as const,
      createdAt: note.createdAt,
      tags: note.tags,
      suggestedBereich: note.suggestedCategory
    }))
  ].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
  
  // Filter items
  const filteredItems = inboxItems.filter(item => {
    if (activeTab !== 'all') {
      if (activeTab === 'calls' && !['call_transcript', 'voice_note'].includes(item.sourceType)) return false
      if (activeTab === 'chats' && !['chat_log'].includes(item.sourceType)) return false
      if (activeTab === 'emails' && !['email'].includes(item.sourceType)) return false
      if (activeTab === 'docs' && !['document', 'meeting_notes'].includes(item.sourceType)) return false
      if (activeTab === 'notes' && item.type !== 'note') return false
    }
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      return item.title.toLowerCase().includes(query) || item.content.toLowerCase().includes(query)
    }
    return true
  })
  
  // Agent suggestions (items with suggestions that haven't been assigned)
  const pendingSuggestions = inboxItems.filter(item => 
    item.suggestedBereich && item.status !== 'assigned'
  )
  
  // Counts
  const counts = {
    new: inboxItems.filter(i => i.status === 'new').length,
    analyzing: inboxItems.filter(i => i.status === 'analyzing').length,
    reviewed: inboxItems.filter(i => i.status === 'reviewed').length,
  }
  
  // Handle import
  const handleImport = () => {
    if (!newImportTitle || !newImportContent) return
    setIsProcessing(true)
    
    setTimeout(() => {
      // Simulate adding to list
      setIsProcessing(false)
      setShowNewImport(false)
      setNewImportTitle('')
      setNewImportContent('')
    }, 1500)
  }
  
  // Drag & drop handlers
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }
  
  const handleDragLeave = () => {
    setIsDragging(false)
  }
  
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    // Handle file drop
    const files = e.dataTransfer.files
    if (files.length > 0) {
      setShowNewImport(true)
      setNewImportTitle(files[0].name.replace(/\.[^/.]+$/, ''))
    }
  }
  
  return (
    <div className="min-h-screen bg-slate-950">
      <Header 
        breadcrumbs={[
          { label: project.name, href: `/${project.slug}` },
          { label: 'Inbox' }
        ]} 
      />
      
      <div className="p-6 max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center shadow-lg shadow-orange-500/20">
              <InboxIcon className="h-7 w-7 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">Inbox</h1>
              <p className="text-slate-400">Calls, Chats, Dokumente & Notizen – alles an einem Ort</p>
            </div>
          </div>
          
          <button 
            onClick={() => setShowNewImport(true)}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-white text-sm font-medium shadow-lg shadow-orange-500/20 transition-all"
          >
            <Plus className="h-4 w-4" />
            Neuer Import
          </button>
        </div>
        
        {/* Agent Suggestions Banner */}
        {pendingSuggestions.length > 0 && (
          <div className="mb-6 p-4 rounded-2xl bg-gradient-to-r from-purple-500/10 to-indigo-500/10 border border-purple-500/30">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-purple-500/20 flex items-center justify-center">
                  <Bot className="h-5 w-5 text-purple-400" />
                </div>
                <div>
                  <p className="font-semibold text-white">
                    🧞 Agent hat {pendingSuggestions.length} Vorschläge für dich
                  </p>
                  <p className="text-sm text-purple-300">
                    Inhalte können direkt ins Fundament übernommen werden
                  </p>
                </div>
              </div>
              <div className="flex gap-2">
                {pendingSuggestions.slice(0, 3).map(item => {
                  const bereich = fundamentBereiche.find(b => b.key === item.suggestedBereich)
                  return (
                    <button 
                      key={item.id}
                      onClick={() => setSelectedItem(item)}
                      className="px-3 py-1.5 rounded-lg bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 text-sm font-medium transition-colors"
                    >
                      → {bereich?.shortTitle}
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        )}
        
        {/* Status Flow */}
        <div className="flex items-center gap-2 mb-6 p-3 rounded-xl bg-slate-900/50 border border-slate-800">
          <span className="text-xs text-slate-500 uppercase tracking-wide mr-2">Flow:</span>
          {Object.entries(statusFlow).slice(0, 4).map(([key, config], idx) => (
            <div key={key} className="flex items-center">
              <div className={cn(
                "flex items-center gap-1.5 px-3 py-1.5 rounded-lg",
                counts[key as keyof typeof counts] > 0 
                  ? `${config.color}/20 ${config.textColor}` 
                  : "bg-slate-800/50 text-slate-500"
              )}>
                <config.icon className="h-3.5 w-3.5" />
                <span className="text-xs font-medium">{config.label}</span>
                {counts[key as keyof typeof counts] > 0 && (
                  <span className="ml-1 text-xs opacity-80">({counts[key as keyof typeof counts]})</span>
                )}
              </div>
              {idx < 3 && (
                <ChevronRight className="h-4 w-4 text-slate-600 mx-1" />
              )}
            </div>
          ))}
        </div>
        
        <div className="grid grid-cols-12 gap-6">
          {/* Left: Content List */}
          <div className="col-span-7">
            {/* Tabs & Search */}
            <div className="flex items-center gap-4 mb-4">
              <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-900 border border-slate-800">
                {contentTabs.map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      "flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all",
                      activeTab === tab.id 
                        ? "bg-gradient-to-r from-amber-500 to-orange-500 text-white" 
                        : "text-slate-400 hover:text-white hover:bg-slate-800"
                    )}
                  >
                    <tab.icon className="h-4 w-4" />
                    <span className="hidden md:inline">{tab.label}</span>
                  </button>
                ))}
              </div>
              
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                <input
                  type="text"
                  placeholder="Suchen..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white placeholder:text-slate-500 focus:border-amber-500/50 focus:ring-2 focus:ring-amber-500/20 outline-none transition-all"
                />
              </div>
            </div>
            
            {/* Drop Zone */}
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={cn(
                "relative rounded-2xl border-2 border-dashed transition-all mb-4",
                isDragging 
                  ? "border-amber-500 bg-amber-500/10" 
                  : "border-slate-800 hover:border-slate-700"
              )}
            >
              {isDragging && (
                <div className="absolute inset-0 flex items-center justify-center bg-amber-500/5 rounded-2xl z-10">
                  <div className="text-center">
                    <Upload className="h-8 w-8 text-amber-500 mx-auto mb-2" />
                    <p className="text-amber-500 font-medium">Datei hier ablegen</p>
                  </div>
                </div>
              )}
              
              {/* Items List */}
              <div className="p-2 space-y-2">
                {filteredItems.length === 0 ? (
                  <div className="text-center py-12">
                    <InboxIcon className="h-12 w-12 text-slate-600 mx-auto mb-3" />
                    <p className="text-slate-400 mb-1">Inbox ist leer</p>
                    <p className="text-sm text-slate-500">Füge Calls, Chats oder Dokumente hinzu</p>
                  </div>
                ) : (
                  filteredItems.map(item => (
                    <InboxItemCard
                      key={item.id}
                      item={item}
                      isSelected={selectedItem?.id === item.id}
                      onClick={() => setSelectedItem(item)}
                    />
                  ))
                )}
              </div>
            </div>
          </div>
          
          {/* Right: Preview & Actions */}
          <div className="col-span-5">
            {selectedItem ? (
              <ItemDetailPanel 
                item={selectedItem} 
                projectSlug={projectSlug}
                onClose={() => setSelectedItem(null)}
              />
            ) : (
              <div className="rounded-2xl bg-slate-900 border border-slate-800 p-8 text-center h-[500px] flex flex-col items-center justify-center">
                <div className="h-16 w-16 rounded-2xl bg-slate-800 flex items-center justify-center mx-auto mb-4">
                  <Eye className="h-8 w-8 text-slate-600" />
                </div>
                <p className="text-slate-400 mb-2">Wähle einen Eintrag aus</p>
                <p className="text-sm text-slate-500">um Details zu sehen und Aktionen auszuführen</p>
              </div>
            )}
            
            {/* Quick Actions */}
            <div className="mt-4 p-4 rounded-2xl bg-slate-900 border border-slate-800">
              <h3 className="text-sm font-medium text-slate-400 mb-3">Schnell-Import</h3>
              <div className="grid grid-cols-4 gap-2">
                {Object.entries(sourceTypeConfig).slice(0, 4).map(([type, config]) => (
                  <button
                    key={type}
                    onClick={() => {
                      setNewImportType(type as ImportSourceType)
                      setShowNewImport(true)
                    }}
                    className="p-3 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 hover:border-slate-600 transition-all group text-center"
                  >
                    <span className="text-xl block mb-1">{config.icon}</span>
                    <p className="text-xs text-slate-500 group-hover:text-slate-300">{config.label.split('-')[0]}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* New Import Modal */}
      {showNewImport && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden">
            <div className="p-5 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center">
                  <Upload className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-white">Neuer Import</h2>
                  <p className="text-sm text-slate-400">Agent analysiert automatisch</p>
                </div>
              </div>
              <button 
                onClick={() => setShowNewImport(false)}
                className="p-2 hover:bg-slate-800 rounded-lg transition-colors"
              >
                <X className="h-5 w-5 text-slate-400" />
              </button>
            </div>
            
            <div className="p-5 space-y-5 overflow-y-auto max-h-[calc(90vh-180px)]">
              {/* Type Selection */}
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Typ</label>
                <div className="grid grid-cols-4 gap-2">
                  {Object.entries(sourceTypeConfig).slice(0, 4).map(([type, config]) => (
                    <button
                      key={type}
                      onClick={() => setNewImportType(type as ImportSourceType)}
                      className={cn(
                        "p-3 rounded-xl border text-center transition-all",
                        newImportType === type 
                          ? "border-amber-500 bg-amber-500/10" 
                          : "border-slate-700 hover:border-slate-600"
                      )}
                    >
                      <span className="text-2xl block mb-1">{config.icon}</span>
                      <p className="text-xs text-slate-400">{config.label}</p>
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Title */}
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Titel</label>
                <input
                  type="text"
                  value={newImportTitle}
                  onChange={(e) => setNewImportTitle(e.target.value)}
                  placeholder="z.B. Discovery Call mit Max"
                  className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder:text-slate-500 focus:border-amber-500/50 focus:ring-2 focus:ring-amber-500/20 outline-none"
                />
              </div>
              
              {/* Content */}
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Inhalt</label>
                <textarea
                  value={newImportContent}
                  onChange={(e) => setNewImportContent(e.target.value)}
                  placeholder="Füge hier den Inhalt ein..."
                  rows={8}
                  className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder:text-slate-500 focus:border-amber-500/50 focus:ring-2 focus:ring-amber-500/20 outline-none resize-none font-mono text-sm"
                />
              </div>
            </div>
            
            <div className="p-5 border-t border-slate-800 flex justify-end gap-3">
              <button
                onClick={() => setShowNewImport(false)}
                className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 text-sm font-medium transition-all"
              >
                Abbrechen
              </button>
              <button
                onClick={handleImport}
                disabled={!newImportTitle || !newImportContent || isProcessing}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-white text-sm font-medium shadow-lg shadow-orange-500/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                {isProcessing ? (
                  <>
                    <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Analysiert...
                  </>
                ) : (
                  <>
                    <Zap className="h-4 w-4" />
                    Importieren & Analysieren
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
      
      <GeniusFloatingHelper context="import" />
    </div>
  )
}

// Inbox Item Card Component
function InboxItemCard({ 
  item, 
  isSelected, 
  onClick 
}: { 
  item: InboxItem
  isSelected: boolean
  onClick: () => void
}) {
  const sourceIcons: Record<string, string> = {
    call_transcript: '📞',
    chat_log: '💬',
    email: '✉️',
    meeting_notes: '📝',
    voice_note: '🎤',
    document: '📄',
    manual: '✏️',
    agent: '🤖',
    import: '📥',
    other: '📎'
  }
  
  const status = statusFlow[item.status] || statusFlow.new
  
  return (
    <button
      onClick={onClick}
      className={cn(
        "w-full text-left p-4 rounded-xl border transition-all group",
        isSelected 
          ? "border-amber-500 bg-amber-500/10" 
          : "border-slate-800 bg-slate-900 hover:border-slate-700 hover:bg-slate-800/50"
      )}
    >
      <div className="flex items-start gap-3">
        <span className="text-2xl">{sourceIcons[item.sourceType] || '📄'}</span>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <p className="font-medium text-white truncate group-hover:text-amber-400 transition-colors">
              {item.title}
            </p>
            <div className={cn("flex items-center gap-1 px-2 py-0.5 rounded-full text-xs", `${status.color}/20 ${status.textColor}`)}>
              <status.icon className="h-3 w-3" />
              {status.label}
            </div>
          </div>
          <p className="text-sm text-slate-500 line-clamp-1 mb-2">
            {item.content.slice(0, 100)}...
          </p>
          <div className="flex items-center gap-3 text-xs text-slate-500">
            <span className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {formatTimeAgo(item.createdAt)}
            </span>
            {item.tags && item.tags.length > 0 && (
              <span className="text-slate-600">
                {item.tags.slice(0, 2).map(t => `#${t}`).join(' ')}
              </span>
            )}
            {item.suggestedBereich && (
              <span className="flex items-center gap-1 text-purple-400">
                <Bot className="h-3 w-3" />
                Vorschlag
              </span>
            )}
          </div>
        </div>
        <ChevronRight className={cn(
          "h-5 w-5 transition-colors",
          isSelected ? "text-amber-500" : "text-slate-600 group-hover:text-slate-400"
        )} />
      </div>
    </button>
  )
}

// Item Detail Panel Component
function ItemDetailPanel({ 
  item, 
  projectSlug,
  onClose 
}: { 
  item: InboxItem
  projectSlug: string
  onClose: () => void
}) {
  const bereich = fundamentBereiche.find(b => b.key === item.suggestedBereich)
  const status = statusFlow[item.status] || statusFlow.new
  
  return (
    <div className="rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className={cn("flex items-center gap-1.5 px-2.5 py-1 rounded-lg", `${status.color}/20 ${status.textColor}`)}>
            <status.icon className="h-3.5 w-3.5" />
            <span className="text-xs font-medium">{status.label}</span>
          </div>
        </div>
        <button onClick={onClose} className="p-1.5 hover:bg-slate-800 rounded-lg transition-colors">
          <X className="h-4 w-4 text-slate-400" />
        </button>
      </div>
      
      {/* Content */}
      <div className="p-4 space-y-4">
        <div>
          <h2 className="text-lg font-semibold text-white mb-1">{item.title}</h2>
          <p className="text-sm text-slate-500">
            {formatDate(item.createdAt)} {item.sourceDetail && `• ${item.sourceDetail}`}
          </p>
        </div>
        
        <div className="p-4 rounded-xl bg-slate-800/50 max-h-48 overflow-y-auto">
          <p className="text-sm text-slate-300 whitespace-pre-wrap leading-relaxed">
            {item.content.slice(0, 800)}
            {item.content.length > 800 && '...'}
          </p>
        </div>
        
        {/* Tags */}
        {item.tags && item.tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {item.tags.map(tag => (
              <span key={tag} className="px-2 py-1 bg-slate-800 text-slate-400 rounded-lg text-xs">
                #{tag}
              </span>
            ))}
          </div>
        )}
        
        {/* Agent Suggestion */}
        {item.suggestedBereich && bereich && (
          <div className="p-4 rounded-xl bg-gradient-to-br from-purple-500/10 to-indigo-500/10 border border-purple-500/30">
            <div className="flex items-center gap-2 mb-2">
              <Bot className="h-5 w-5 text-purple-400" />
              <span className="font-medium text-purple-300">Agent-Vorschlag</span>
            </div>
            <p className="text-sm text-purple-200 mb-3">
              Passt zu <strong>"{bereich.title}"</strong>
            </p>
            <div className="flex gap-2">
              <Link href={`/${projectSlug}/fundament/${bereich.key}`}>
                <button className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-purple-500 hover:bg-purple-400 text-white text-sm font-medium transition-all">
                  <ArrowRight className="h-3 w-3" />
                  Übernehmen
                </button>
              </Link>
              <button className="px-3 py-2 rounded-lg bg-transparent border border-purple-500/50 text-purple-300 hover:bg-purple-500/10 text-sm font-medium transition-all">
                Anderen Bereich
              </button>
            </div>
          </div>
        )}
      </div>
      
      {/* Actions */}
      <div className="p-4 border-t border-slate-800 flex gap-2">
        <button 
          className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-slate-600 text-sm font-medium transition-all"
          style={{ backgroundColor: '#1e293b', color: '#cbd5e1' }}
        >
          <Edit3 className="h-4 w-4" />
          Bearbeiten
        </button>
        <button 
          className="flex items-center justify-center px-3 py-2.5 rounded-xl border border-slate-600 transition-all"
          style={{ backgroundColor: '#1e293b', color: '#94a3b8' }}
        >
          <Archive className="h-4 w-4" />
        </button>
        <button 
          className="flex items-center justify-center px-3 py-2.5 rounded-xl border border-slate-600 hover:border-red-500/50 transition-all"
          style={{ backgroundColor: '#1e293b', color: '#f87171' }}
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}

// Helper functions
function formatTimeAgo(dateString: string): string {
  const date = new Date(dateString)
  const now = new Date()
  const diffMs = now.getTime() - date.getTime()
  const diffMins = Math.floor(diffMs / 60000)
  const diffHours = Math.floor(diffMs / 3600000)
  const diffDays = Math.floor(diffMs / 86400000)
  
  if (diffMins < 60) return `vor ${diffMins} Min`
  if (diffHours < 24) return `vor ${diffHours} Std`
  if (diffDays < 7) return `vor ${diffDays} Tagen`
  return date.toLocaleDateString('de-DE')
}

function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('de-DE', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}
