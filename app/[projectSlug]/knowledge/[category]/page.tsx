'use client'

import { useState } from 'react'
import { useParams } from 'next/navigation'
import { Header } from '@/components/layout/Header'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { 
  mockProject, 
  mockKnowledge, 
  mockVersions,
  getKnowledgeByCategory,
  getPendingReview
} from '@/lib/mock-data'
import { categoryMeta, type KnowledgeCategory } from '@/lib/types'
import { formatDate, cn } from '@/lib/utils'
import { 
  Bot, 
  User, 
  Clock, 
  History, 
  Check, 
  X, 
  ArrowLeftRight,
  Edit3,
  Save,
  ChevronRight
} from 'lucide-react'
import Link from 'next/link'

const categories: KnowledgeCategory[] = [
  'icp', 'core-offer', 'pre-offer', 'value-ladder', 'channels', 'messaging'
]

// Component to render content based on category
function ContentRenderer({ 
  content, 
  category 
}: { 
  content: Record<string, any>
  category: KnowledgeCategory 
}) {
  const renderValue = (value: any, depth = 0): React.ReactNode => {
    if (Array.isArray(value)) {
      return (
        <ul className="space-y-1.5 pl-1">
          {value.map((item, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-300" />
              {typeof item === 'object' ? renderValue(item, depth + 1) : item}
            </li>
          ))}
        </ul>
      )
    }
    if (typeof value === 'object' && value !== null) {
      return (
        <div className={cn("space-y-3", depth > 0 && "pl-4 border-l-2 border-slate-100")}>
          {Object.entries(value).map(([k, v]) => (
            <div key={k}>
              <p className="text-xs font-medium uppercase tracking-wide text-slate-400 mb-1">
                {k.replace(/([A-Z])/g, ' $1').trim()}
              </p>
              {renderValue(v, depth + 1)}
            </div>
          ))}
        </div>
      )
    }
    return <p className="text-sm text-slate-700">{String(value)}</p>
  }
  
  return (
    <div className="space-y-6">
      {Object.entries(content).map(([key, value]) => (
        <div key={key} className="rounded-lg bg-slate-50 p-4">
          <h4 className="mb-3 text-sm font-semibold text-slate-900 capitalize">
            {key.replace(/([A-Z])/g, ' $1').trim()}
          </h4>
          {renderValue(value)}
        </div>
      ))}
    </div>
  )
}

// Diff viewer component
function DiffViewer({ 
  current, 
  pending,
  onApprove,
  onReject 
}: { 
  current: Record<string, any>
  pending: Record<string, any>
  onApprove: () => void
  onReject: () => void
}) {
  const [viewMode, setViewMode] = useState<'side-by-side' | 'changes'>('changes')
  
  // Simple diff detection
  const getChanges = () => {
    const changes: { path: string; old: any; new: any }[] = []
    
    const compare = (obj1: any, obj2: any, path = '') => {
      const keys = new Set([...Object.keys(obj1 || {}), ...Object.keys(obj2 || {})])
      keys.forEach(key => {
        const newPath = path ? `${path}.${key}` : key
        const val1 = obj1?.[key]
        const val2 = obj2?.[key]
        
        if (typeof val1 === 'object' && typeof val2 === 'object' && !Array.isArray(val1)) {
          compare(val1, val2, newPath)
        } else if (JSON.stringify(val1) !== JSON.stringify(val2)) {
          changes.push({ path: newPath, old: val1, new: val2 })
        }
      })
    }
    
    compare(current, pending)
    return changes
  }
  
  const changes = getChanges()
  
  return (
    <div className="space-y-4">
      {/* View toggle */}
      <div className="flex items-center gap-2">
        <Button
          size="sm"
          variant={viewMode === 'changes' ? 'default' : 'outline'}
          onClick={() => setViewMode('changes')}
        >
          Änderungen
        </Button>
        <Button
          size="sm"
          variant={viewMode === 'side-by-side' ? 'default' : 'outline'}
          onClick={() => setViewMode('side-by-side')}
        >
          <ArrowLeftRight className="h-4 w-4 mr-1" />
          Vergleich
        </Button>
      </div>
      
      {viewMode === 'changes' ? (
        <div className="space-y-3">
          {changes.length === 0 ? (
            <p className="text-sm text-slate-500">Keine Änderungen gefunden</p>
          ) : (
            changes.map((change, i) => (
              <div key={i} className="rounded-lg border border-slate-200 overflow-hidden">
                <div className="bg-slate-50 px-3 py-2 text-xs font-medium text-slate-600">
                  {change.path}
                </div>
                <div className="p-3 space-y-2">
                  {change.old && (
                    <div className="rounded bg-red-50 px-3 py-2 text-sm">
                      <span className="text-red-600 font-medium">- </span>
                      <span className="text-red-700">
                        {Array.isArray(change.old) ? change.old.join(', ') : String(change.old)}
                      </span>
                    </div>
                  )}
                  {change.new && (
                    <div className="rounded bg-emerald-50 px-3 py-2 text-sm">
                      <span className="text-emerald-600 font-medium">+ </span>
                      <span className="text-emerald-700">
                        {Array.isArray(change.new) ? change.new.join(', ') : String(change.new)}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="mb-2 text-xs font-medium text-slate-500 uppercase">Aktuell</p>
            <div className="rounded-lg border border-slate-200 p-4 text-sm">
              <pre className="whitespace-pre-wrap text-slate-600">
                {JSON.stringify(current, null, 2)}
              </pre>
            </div>
          </div>
          <div>
            <p className="mb-2 text-xs font-medium text-slate-500 uppercase">Vorgeschlagen</p>
            <div className="rounded-lg border border-amber-200 bg-amber-50/30 p-4 text-sm">
              <pre className="whitespace-pre-wrap text-slate-600">
                {JSON.stringify(pending, null, 2)}
              </pre>
            </div>
          </div>
        </div>
      )}
      
      {/* Actions */}
      <div className="flex items-center gap-3 pt-2">
        <Button onClick={onApprove} variant="success" className="gap-2">
          <Check className="h-4 w-4" />
          Änderungen übernehmen
        </Button>
        <Button onClick={onReject} variant="outline" className="gap-2">
          <X className="h-4 w-4" />
          Ablehnen
        </Button>
      </div>
    </div>
  )
}

export default function KnowledgeCategoryPage() {
  const params = useParams()
  const category = params.category as KnowledgeCategory
  
  const [showDiff, setShowDiff] = useState(false)
  const [isEditing, setIsEditing] = useState(false)
  const [approved, setApproved] = useState(false)
  
  const entry = getKnowledgeByCategory(category)
  const pending = getPendingReview(category)
  const meta = categoryMeta[category]
  
  const handleApprove = () => {
    setApproved(true)
    setShowDiff(false)
  }
  
  const handleReject = () => {
    setShowDiff(false)
  }
  
  if (!entry) {
    return (
      <div className="min-h-screen">
        <Header breadcrumbs={[
          { label: mockProject.name, href: `/${mockProject.slug}` },
          { label: 'Knowledge Base', href: `/${mockProject.slug}/knowledge` },
          { label: meta?.title || 'Nicht gefunden' }
        ]} />
        <div className="p-8">
          <p>Kategorie nicht gefunden</p>
        </div>
      </div>
    )
  }
  
  return (
    <div className="min-h-screen">
      <Header breadcrumbs={[
        { label: mockProject.name, href: `/${mockProject.slug}` },
        { label: 'Knowledge Base', href: `/${mockProject.slug}/knowledge` },
        { label: meta.title }
      ]} />
      
      <div className="p-8">
        {/* Category Tabs */}
        <div className="mb-6 flex items-center gap-1 overflow-x-auto pb-2">
          {categories.map((cat) => (
            <Link
              key={cat}
              href={`/${mockProject.slug}/knowledge/${cat}`}
              className={cn(
                "flex items-center gap-2 whitespace-nowrap rounded-lg px-4 py-2 text-sm font-medium transition-colors",
                cat === category
                  ? "bg-slate-900 text-white"
                  : "text-slate-600 hover:bg-slate-100"
              )}
            >
              <span>{categoryMeta[cat].icon}</span>
              {categoryMeta[cat].title}
            </Link>
          ))}
        </div>
        
        {/* Pending Review Banner */}
        {pending && !approved && (
          <div className="mb-6 animate-fade-in rounded-xl border border-amber-200 bg-gradient-to-r from-amber-50 to-orange-50 p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-100">
                  <Bot className="h-5 w-5 text-amber-600" />
                </div>
                <div>
                  <p className="font-medium text-amber-900">
                    Agent hat Änderungen vorgeschlagen
                  </p>
                  <p className="text-sm text-amber-700">
                    Basierend auf: {pending.sourceDetail}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => setShowDiff(!showDiff)}
                  className="border-amber-300 hover:bg-amber-100"
                >
                  <ArrowLeftRight className="h-4 w-4 mr-1" />
                  {showDiff ? 'Schließen' : 'Änderungen ansehen'}
                </Button>
              </div>
            </div>
            
            {showDiff && (
              <div className="mt-4 rounded-lg bg-white p-4">
                <DiffViewer 
                  current={entry.content}
                  pending={pending.content}
                  onApprove={handleApprove}
                  onReject={handleReject}
                />
              </div>
            )}
          </div>
        )}
        
        {approved && (
          <div className="mb-6 animate-fade-in rounded-xl border border-emerald-200 bg-emerald-50 p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-100">
                <Check className="h-5 w-5 text-emerald-600" />
              </div>
              <div>
                <p className="font-medium text-emerald-900">Änderungen übernommen</p>
                <p className="text-sm text-emerald-700">Die neue Version wurde gespeichert</p>
              </div>
            </div>
          </div>
        )}
        
        <div className="grid grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="col-span-2">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{meta.icon}</span>
                  <div>
                    <CardTitle>{meta.title}</CardTitle>
                    <p className="text-sm text-slate-500">{meta.description}</p>
                  </div>
                </div>
                <Button 
                  variant={isEditing ? "default" : "outline"} 
                  size="sm"
                  onClick={() => setIsEditing(!isEditing)}
                  className="gap-2"
                >
                  {isEditing ? (
                    <>
                      <Save className="h-4 w-4" />
                      Speichern
                    </>
                  ) : (
                    <>
                      <Edit3 className="h-4 w-4" />
                      Bearbeiten
                    </>
                  )}
                </Button>
              </CardHeader>
              <CardContent>
                <ContentRenderer 
                  content={approved ? pending!.content : entry.content} 
                  category={category} 
                />
              </CardContent>
            </Card>
          </div>
          
          {/* Sidebar */}
          <div className="space-y-6">
            {/* Meta Info */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-500">Version</span>
                  <Badge variant="outline">
                    v{approved ? pending!.version : entry.version}
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-500">Quelle</span>
                  <span className="flex items-center gap-1.5 text-sm text-slate-700">
                    {entry.source === 'agent' ? (
                      <Bot className="h-4 w-4 text-slate-400" />
                    ) : (
                      <User className="h-4 w-4 text-slate-400" />
                    )}
                    {entry.source === 'agent' ? 'Agent' : 'Manuell'}
                  </span>
                </div>
                {entry.sourceDetail && (
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-500">Kontext</span>
                    <span className="text-sm text-slate-700">{entry.sourceDetail}</span>
                  </div>
                )}
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-500">Aktualisiert</span>
                  <span className="flex items-center gap-1.5 text-sm text-slate-700">
                    <Clock className="h-4 w-4 text-slate-400" />
                    {formatDate(entry.updatedAt)}
                  </span>
                </div>
              </CardContent>
            </Card>
            
            {/* Version History */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <History className="h-4 w-4 text-slate-400" />
                  Versionshistorie
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {mockVersions.map((version) => (
                    <div 
                      key={version.id}
                      className="group relative flex gap-3 cursor-pointer"
                    >
                      <div className="flex flex-col items-center">
                        <div className={cn(
                          "h-3 w-3 rounded-full border-2",
                          version.version === entry.version 
                            ? "border-slate-900 bg-slate-900" 
                            : "border-slate-300 bg-white group-hover:border-slate-400"
                        )} />
                        {version.version !== 1 && (
                          <div className="h-full w-0.5 bg-slate-200" />
                        )}
                      </div>
                      <div className="pb-4">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium text-slate-900">
                            Version {version.version}
                          </span>
                          {version.version === entry.version && (
                            <Badge variant="secondary" className="text-xs">
                              Aktuell
                            </Badge>
                          )}
                        </div>
                        <p className="text-xs text-slate-500">
                          {formatDate(version.createdAt)}
                          {version.approvedBy && ` • ${version.approvedBy}`}
                        </p>
                        <ul className="mt-1 space-y-0.5">
                          {version.changes.map((change, i) => (
                            <li key={i} className="text-xs text-slate-500 flex items-start gap-1">
                              <ChevronRight className="h-3 w-3 mt-0.5 shrink-0" />
                              {change}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
