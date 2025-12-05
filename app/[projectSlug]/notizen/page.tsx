'use client'

import { useState } from 'react'
import { useParams, useSearchParams } from 'next/navigation'
import { Header } from '@/components/layout/Header'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { getProjectBySlug, getNotesByProject, Note } from '@/lib/projects-data'
import { fundamentBereiche } from '@/lib/fundament-types'
import { cn } from '@/lib/utils'
import { 
  FileText,
  Plus,
  Search,
  Filter,
  Tag,
  Clock,
  Sparkles,
  ChevronRight,
  Bot,
  ExternalLink,
  Check,
  X,
  ArrowRight,
  Edit3,
  Archive,
  Trash2
} from 'lucide-react'

type FilterStatus = 'all' | 'new' | 'processed' | 'archived'

export default function NotizenPage() {
  const params = useParams()
  const searchParams = useSearchParams()
  const projectSlug = params.projectSlug as string
  const project = getProjectBySlug(projectSlug)
  
  const [filterStatus, setFilterStatus] = useState<FilterStatus>(
    (searchParams.get('filter') as FilterStatus) || 'all'
  )
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedNote, setSelectedNote] = useState<Note | null>(null)
  
  if (!project) return <div>Projekt nicht gefunden</div>
  
  const allNotes = getNotesByProject(project.id)
  
  // Filter notes
  const filteredNotes = allNotes.filter(note => {
    if (filterStatus !== 'all' && note.status !== filterStatus) return false
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      return (
        note.title.toLowerCase().includes(query) ||
        note.content.toLowerCase().includes(query) ||
        note.tags.some(tag => tag.toLowerCase().includes(query))
      )
    }
    return true
  })
  
  // Group by status for overview
  const newNotes = allNotes.filter(n => n.status === 'new')
  const processedNotes = allNotes.filter(n => n.status === 'processed')
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50/30 via-white to-stone-50">
      <Header 
        breadcrumbs={[
          { label: project.name, href: `/${project.slug}` },
          { label: 'Notizen' }
        ]} 
      />
      
      <div className="p-8">
        {/* Header */}
        <div className="flex items-start justify-between mb-8">
          <div className="flex items-center gap-4">
            <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-500 flex items-center justify-center shadow-lg shadow-amber-200">
              <FileText className="h-7 w-7 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-stone-900 font-['Plus_Jakarta_Sans']">Notizen</h1>
              <p className="text-stone-500">
                Rohe Notizen, Ideen und Agent-Imports – bereit zur Verarbeitung
              </p>
            </div>
          </div>
          
          <Button className="gap-2 bg-[#F86A1B] hover:bg-[#E85A0B] shadow-md shadow-orange-200">
            <Plus className="h-4 w-4" />
            Neue Notiz
          </Button>
        </div>
        
        {/* Stats */}
        <div className="grid grid-cols-4 gap-4 mb-8">
          <Card 
            className={cn(
              "cursor-pointer transition-all hover:shadow-md",
              filterStatus === 'all' && "ring-2 ring-[#F86A1B]"
            )}
            onClick={() => setFilterStatus('all')}
          >
            <CardContent className="p-4 flex items-center gap-4">
              <div className="h-10 w-10 rounded-xl bg-stone-100 flex items-center justify-center">
                <FileText className="h-5 w-5 text-stone-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-stone-900">{allNotes.length}</p>
                <p className="text-sm text-stone-500">Gesamt</p>
              </div>
            </CardContent>
          </Card>
          
          <Card 
            className={cn(
              "cursor-pointer transition-all hover:shadow-md",
              filterStatus === 'new' && "ring-2 ring-amber-400"
            )}
            onClick={() => setFilterStatus('new')}
          >
            <CardContent className="p-4 flex items-center gap-4">
              <div className="h-10 w-10 rounded-xl bg-amber-100 flex items-center justify-center">
                <Sparkles className="h-5 w-5 text-amber-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-stone-900">{newNotes.length}</p>
                <p className="text-sm text-stone-500">Neu</p>
              </div>
            </CardContent>
          </Card>
          
          <Card 
            className={cn(
              "cursor-pointer transition-all hover:shadow-md",
              filterStatus === 'processed' && "ring-2 ring-emerald-400"
            )}
            onClick={() => setFilterStatus('processed')}
          >
            <CardContent className="p-4 flex items-center gap-4">
              <div className="h-10 w-10 rounded-xl bg-emerald-100 flex items-center justify-center">
                <Check className="h-5 w-5 text-emerald-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-stone-900">{processedNotes.length}</p>
                <p className="text-sm text-stone-500">Verarbeitet</p>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-br from-purple-50 to-indigo-50 border-purple-100">
            <CardContent className="p-4 flex items-center gap-4">
              <div className="h-10 w-10 rounded-xl bg-purple-100 flex items-center justify-center">
                <Bot className="h-5 w-5 text-purple-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-purple-700">Agent-Vorschläge</p>
                <p className="text-xs text-purple-500">
                  {allNotes.filter(n => n.suggestedCategory).length} Kategorisierungen
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
        
        {/* Search & Filters */}
        <div className="flex items-center gap-4 mb-6">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-400" />
            <input
              type="text"
              placeholder="Notizen durchsuchen..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-stone-200 bg-white focus:border-[#F86A1B] focus:ring-2 focus:ring-orange-100 outline-none transition-all"
            />
          </div>
          
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-stone-400" />
            {(['all', 'new', 'processed'] as const).map(status => (
              <Button
                key={status}
                size="sm"
                variant={filterStatus === status ? 'default' : 'outline'}
                onClick={() => setFilterStatus(status)}
                className={filterStatus === status ? 'bg-[#F86A1B]' : ''}
              >
                {status === 'all' ? 'Alle' : status === 'new' ? 'Neu' : 'Verarbeitet'}
              </Button>
            ))}
          </div>
        </div>
        
        {/* Notes Grid */}
        <div className="grid grid-cols-2 gap-6">
          {/* Notes List */}
          <div className="space-y-4">
            {filteredNotes.map(note => (
              <NoteCard 
                key={note.id} 
                note={note} 
                isSelected={selectedNote?.id === note.id}
                onClick={() => setSelectedNote(note)}
              />
            ))}
            
            {filteredNotes.length === 0 && (
              <Card className="bg-stone-50 border-dashed">
                <CardContent className="p-8 text-center">
                  <FileText className="h-12 w-12 text-stone-300 mx-auto mb-4" />
                  <p className="text-stone-500">Keine Notizen gefunden</p>
                </CardContent>
              </Card>
            )}
          </div>
          
          {/* Note Detail */}
          <div className="sticky top-24">
            {selectedNote ? (
              <NoteDetail 
                note={selectedNote} 
                projectSlug={projectSlug}
                onClose={() => setSelectedNote(null)} 
              />
            ) : (
              <Card className="bg-stone-50 border-dashed h-[400px] flex items-center justify-center">
                <div className="text-center">
                  <FileText className="h-12 w-12 text-stone-300 mx-auto mb-4" />
                  <p className="text-stone-500">Notiz auswählen zum Anzeigen</p>
                </div>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

function NoteCard({ 
  note, 
  isSelected, 
  onClick 
}: { 
  note: Note
  isSelected: boolean
  onClick: () => void
}) {
  const sourceIcons: Record<string, string> = {
    'manual': '✏️',
    'agent': '🤖',
    'import': '📥'
  }
  
  return (
    <Card 
      className={cn(
        "cursor-pointer transition-all hover:shadow-lg group",
        isSelected && "ring-2 ring-[#F86A1B] shadow-lg",
        note.status === 'processed' && "opacity-70"
      )}
      onClick={onClick}
    >
      <CardContent className="p-5">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="text-lg">{sourceIcons[note.source]}</span>
            <span className="text-xs text-stone-400">{note.sourceDetail}</span>
          </div>
          <Badge 
            variant={note.status === 'new' ? 'warning' : 'success'}
            className="text-xs"
          >
            {note.status === 'new' ? 'Neu' : 'Verarbeitet'}
          </Badge>
        </div>
        
        <h3 className="font-semibold text-stone-900 mb-2 group-hover:text-[#F86A1B] transition-colors">
          {note.title}
        </h3>
        
        <p className="text-sm text-stone-500 line-clamp-3 mb-3">
          {note.content}
        </p>
        
        <div className="flex items-center justify-between">
          <div className="flex flex-wrap gap-1">
            {note.tags.slice(0, 3).map(tag => (
              <span 
                key={tag}
                className="px-2 py-0.5 bg-stone-100 text-stone-600 rounded text-xs"
              >
                #{tag}
              </span>
            ))}
            {note.tags.length > 3 && (
              <span className="text-xs text-stone-400">+{note.tags.length - 3}</span>
            )}
          </div>
          
          <span className="text-xs text-stone-400">
            {formatTimeAgo(note.createdAt)}
          </span>
        </div>
        
        {/* Agent Suggestion */}
        {note.suggestedCategory && (
          <div className="mt-3 pt-3 border-t border-stone-100 flex items-center gap-2">
            <Bot className="h-4 w-4 text-purple-500" />
            <span className="text-xs text-purple-600">
              Agent schlägt vor: <strong>{getBereichName(note.suggestedCategory)}</strong>
            </span>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

function NoteDetail({ 
  note, 
  projectSlug,
  onClose 
}: { 
  note: Note
  projectSlug: string
  onClose: () => void
}) {
  const sourceLabels: Record<string, string> = {
    'manual': 'Manuell erstellt',
    'agent': 'Vom Agent erfasst',
    'import': 'Importiert'
  }
  
  return (
    <Card className="sticky top-24">
      <CardContent className="p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Badge variant="secondary">{sourceLabels[note.source]}</Badge>
              {note.sourceDetail && (
                <span className="text-xs text-stone-400">{note.sourceDetail}</span>
              )}
            </div>
            <h2 className="text-xl font-bold text-stone-900">{note.title}</h2>
          </div>
          <button onClick={onClose} className="text-stone-400 hover:text-stone-600">
            <X className="h-5 w-5" />
          </button>
        </div>
        
        {/* Content */}
        <div className="prose prose-stone prose-sm max-w-none mb-6">
          <pre className="whitespace-pre-wrap text-sm text-stone-600 bg-stone-50 p-4 rounded-xl font-sans">
            {note.content}
          </pre>
        </div>
        
        {/* Tags */}
        <div className="mb-6">
          <p className="text-xs font-medium text-stone-400 mb-2 flex items-center gap-1">
            <Tag className="h-3 w-3" />
            Tags
          </p>
          <div className="flex flex-wrap gap-2">
            {note.tags.map(tag => (
              <span 
                key={tag}
                className="px-3 py-1 bg-stone-100 text-stone-700 rounded-full text-sm"
              >
                #{tag}
              </span>
            ))}
            <button className="px-3 py-1 border border-dashed border-stone-300 text-stone-400 rounded-full text-sm hover:border-[#F86A1B] hover:text-[#F86A1B] transition-colors">
              + Tag
            </button>
          </div>
        </div>
        
        {/* Agent Suggestion */}
        {note.suggestedCategory && (
          <div className="mb-6 p-4 bg-purple-50 rounded-xl border border-purple-100">
            <div className="flex items-center gap-2 mb-2">
              <Bot className="h-5 w-5 text-purple-500" />
              <span className="font-medium text-purple-700">Agent-Vorschlag</span>
            </div>
            <p className="text-sm text-purple-600 mb-3">
              Diese Notiz könnte zum Bereich <strong>"{getBereichName(note.suggestedCategory)}"</strong> gehören.
            </p>
            <div className="flex gap-2">
              <Button size="sm" className="gap-1 bg-purple-600 hover:bg-purple-700">
                <ArrowRight className="h-3 w-3" />
                In Bereich übernehmen
              </Button>
              <Button size="sm" variant="outline">
                Anderen Bereich wählen
              </Button>
            </div>
          </div>
        )}
        
        {/* Meta */}
        <div className="text-xs text-stone-400 flex items-center gap-4 mb-6">
          <span className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            Erstellt: {formatDate(note.createdAt)}
          </span>
          {note.updatedAt !== note.createdAt && (
            <span>Aktualisiert: {formatDate(note.updatedAt)}</span>
          )}
        </div>
        
        {/* Actions */}
        <div className="flex items-center gap-2 pt-4 border-t border-stone-100">
          <Button variant="outline" className="gap-1 flex-1">
            <Edit3 className="h-4 w-4" />
            Bearbeiten
          </Button>
          <Button variant="outline" className="gap-1 flex-1">
            <Archive className="h-4 w-4" />
            Archivieren
          </Button>
          <Button variant="outline" className="text-red-500 hover:bg-red-50 hover:text-red-600">
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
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
  if (diffDays < 7) return `vor ${diffDays} Tag${diffDays !== 1 ? 'en' : ''}`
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

function getBereichName(key: string): string {
  const bereich = fundamentBereiche.find(b => b.key === key)
  return bereich?.title || key
}

