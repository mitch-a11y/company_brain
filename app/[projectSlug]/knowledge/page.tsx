'use client'

import { Header } from '@/components/layout/Header'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { mockProject, mockKnowledge, getPendingReview } from '@/lib/mock-data'
import { categoryMeta, type KnowledgeCategory } from '@/lib/types'
import { formatDate } from '@/lib/utils'
import { ArrowRight, Clock, User, Bot } from 'lucide-react'
import Link from 'next/link'

const categories: KnowledgeCategory[] = [
  'icp', 'core-offer', 'pre-offer', 'value-ladder', 'channels', 'messaging'
]

export default function KnowledgePage() {
  return (
    <div className="min-h-screen">
      <Header 
        breadcrumbs={[
          { label: mockProject.name, href: `/${mockProject.slug}` },
          { label: 'Knowledge Base' }
        ]} 
      />
      
      <div className="p-8">
        <div className="mb-8">
          <h1 className="text-2xl font-semibold text-slate-900">Knowledge Base</h1>
          <p className="mt-1 text-slate-500">
            Das gesammelte Wissen und die Strategie für {mockProject.name}
          </p>
        </div>
        
        <div className="grid grid-cols-2 gap-6 stagger-children">
          {categories.map((cat) => {
            const entry = mockKnowledge.find(k => k.category === cat && k.status === 'current')
            const pending = getPendingReview(cat)
            const meta = categoryMeta[cat]
            
            // Get summary from content
            const getSummary = () => {
              if (!entry) return 'Noch nicht definiert'
              const content = entry.content
              if (cat === 'icp' && content.demographic) {
                return `${content.demographic.typ}, ${content.demographic.mitarbeiter}`
              }
              if (cat === 'core-offer' && content.name) {
                return `${content.name} - ${content.preis}`
              }
              if (cat === 'pre-offer' && content.name) {
                return `${content.name} (${content.format})`
              }
              if (cat === 'value-ladder' && content.stufen) {
                return `${content.stufen.length} Stufen definiert`
              }
              if (cat === 'channels' && content.primary) {
                return `Primär: ${content.primary.kanal}`
              }
              if (cat === 'messaging' && content.tagline) {
                return content.tagline
              }
              return 'Details ansehen'
            }
            
            return (
              <Link 
                key={cat}
                href={`/${mockProject.slug}/knowledge/${cat}`}
              >
                <Card className="group h-full cursor-pointer transition-all hover:shadow-md hover:border-slate-300">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-2xl group-hover:bg-slate-200 transition-colors">
                          {meta.icon}
                        </div>
                        <div>
                          <CardTitle className="text-lg">{meta.title}</CardTitle>
                          <p className="text-sm text-slate-500">{meta.description}</p>
                        </div>
                      </div>
                      <ArrowRight className="h-5 w-5 text-slate-300 group-hover:text-slate-500 transition-colors" />
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <p className="text-sm text-slate-600 line-clamp-2">
                        {getSummary()}
                      </p>
                      
                      <div className="flex items-center gap-3 text-xs text-slate-400">
                        {entry && (
                          <>
                            <Badge variant="outline" className="gap-1">
                              v{entry.version}
                            </Badge>
                            <span className="flex items-center gap-1">
                              {entry.source === 'agent' ? (
                                <Bot className="h-3 w-3" />
                              ) : (
                                <User className="h-3 w-3" />
                              )}
                              {entry.source === 'agent' ? 'Agent' : 'Manuell'}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              {formatDate(entry.updatedAt)}
                            </span>
                          </>
                        )}
                      </div>
                      
                      {pending && (
                        <div className="mt-2 rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-700">
                          ⚠️ Neue Version wartet auf Review
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            )
          })}
        </div>
      </div>
    </div>
  )
}
