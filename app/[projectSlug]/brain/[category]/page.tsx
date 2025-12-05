'use client'

import { useParams } from 'next/navigation'
import { Header } from '@/components/layout/Header'
import { Card, CardContent } from '@/components/ui/card'
import { getProjectBySlug, projects } from '@/lib/projects-data'
import { getFundamentDataByProject, getBereichStatus } from '@/lib/fundament-data'
import { fundamentBereiche } from '@/lib/fundament-types'
import { cn } from '@/lib/utils'
import {
  Target,
  Package,
  Megaphone,
  TrendingUp,
  Video,
  Users,
  DollarSign,
  CheckCircle2,
  Clock,
  AlertCircle,
  ChevronRight,
  Sparkles,
  Eye,
  Compass,
  Award,
  MessageCircle,
  User,
  Crosshair,
  Palette,
  BarChart3,
  CreditCard,
  Radio,
  FileText,
  Magnet
} from 'lucide-react'
import Link from 'next/link'

// Category configurations
const categoryConfig: Record<string, {
  title: string
  description: string
  icon: React.ComponentType<{ className?: string }>
  color: string
  fundamentKeys: string[]
  sections: { title: string; description: string }[]
}> = {
  strategie: {
    title: 'Strategie & Positionierung',
    description: 'Vision, Werte, Zielgruppe und Differenzierung',
    icon: Target,
    color: 'text-blue-600',
    fundamentKeys: ['das-echte-business', 'icp', 'positionierung', 'vision-werte', 'kernbotschaft'],
    sections: [
      { title: 'Business Case', description: 'Was ist das echte Geschäft?' },
      { title: 'Zielgruppe (ICP)', description: 'Wer ist der ideale Kunde?' },
      { title: 'Differenzierung', description: 'Was macht uns einzigartig?' },
      { title: 'Vision & Werte', description: 'Wohin wollen wir?' },
      { title: 'Core Message', description: 'Unsere Kernbotschaft' },
    ]
  },
  produkte: {
    title: 'Produkte & Angebote',
    description: 'Kernangebot, Produkttreppe und Pricing',
    icon: Package,
    color: 'text-emerald-600',
    fundamentKeys: ['core-angebot', 'value-ladder', 'pricing'],
    sections: [
      { title: 'Kernangebot', description: 'Das Hauptprodukt' },
      { title: 'Produkttreppe', description: 'Von Freebie bis Premium' },
      { title: 'Pricing', description: 'Preise und Pakete' },
    ]
  },
  marketing: {
    title: 'Marketing & Content',
    description: 'Kanäle, Content-Formate und Lead-Generierung',
    icon: Megaphone,
    color: 'text-purple-600',
    fundamentKeys: ['brand-identity', 'kanaele', 'content-formate', 'lead-generierung'],
    sections: [
      { title: 'Brand Identity', description: 'Look & Feel, Tone of Voice' },
      { title: 'Kanäle', description: 'Wo sind wir aktiv?' },
      { title: 'Content Formate', description: 'Was produzieren wir?' },
      { title: 'Lead Generation', description: 'Wie gewinnen wir Leads?' },
    ]
  },
  sales: {
    title: 'Sales & Funnel',
    description: 'Customer Journey, Conversion und Verkauf',
    icon: TrendingUp,
    color: 'text-amber-600',
    fundamentKeys: ['lead-generierung'],
    sections: [
      { title: 'Customer Journey', description: 'Der Weg zum Kauf' },
      { title: 'Sales Process', description: 'Verkaufsprozess' },
      { title: 'Conversion Tracking', description: 'Messung & Optimierung' },
    ]
  },
  events: {
    title: 'Events & Webinare',
    description: 'Live-Formate und Workshops',
    icon: Video,
    color: 'text-red-600',
    fundamentKeys: [],
    sections: [
      { title: 'Webinare', description: 'Geplante Online-Events' },
      { title: 'Workshops', description: 'Interaktive Sessions' },
      { title: 'Launches', description: 'Produkt-Launches' },
    ]
  },
  team: {
    title: 'Team & Prozesse',
    description: 'Workflows, SOPs und Rollen',
    icon: Users,
    color: 'text-indigo-600',
    fundamentKeys: [],
    sections: [
      { title: 'Team-Struktur', description: 'Wer macht was?' },
      { title: 'Workflows', description: 'Wie arbeiten wir?' },
      { title: 'SOPs', description: 'Standard Operating Procedures' },
    ]
  },
  finanzen: {
    title: 'Finanzen',
    description: 'Budgets, KPIs und Forecasts',
    icon: DollarSign,
    color: 'text-green-600',
    fundamentKeys: ['pricing'],
    sections: [
      { title: 'Budget', description: 'Monatliche Budgets' },
      { title: 'KPIs', description: 'Wichtige Kennzahlen' },
      { title: 'Forecast', description: 'Prognosen' },
    ]
  },
}

// Fundament icon mapping
const bereichIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  'das-echte-business': Crosshair,
  'icp': User,
  'positionierung': Award,
  'brand-identity': Palette,
  'kernbotschaft': MessageCircle,
  'vision-werte': Compass,
  'core-angebot': Package,
  'value-ladder': BarChart3,
  'pricing': CreditCard,
  'kanaele': Radio,
  'content-formate': FileText,
  'lead-generierung': Magnet,
}

export default function BrainCategoryPage() {
  const params = useParams()
  const projectSlug = params.projectSlug as string
  const category = params.category as string
  const project = getProjectBySlug(projectSlug) || projects[0]
  
  const config = categoryConfig[category]
  
  if (!config) {
    return <div>Kategorie nicht gefunden</div>
  }
  
  const fundamentData = getFundamentDataByProject(project.id)
  const Icon = config.icon
  
  // Get related fundament bereiche
  const relatedBereiche = fundamentBereiche.filter(b => 
    config.fundamentKeys.includes(b.key)
  )
  
  // Calculate completion
  const completedCount = relatedBereiche.filter(b => 
    getBereichStatus(b.key, project.id) >= 5
  ).length
  const totalCount = relatedBereiche.length
  const completionPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0
  
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <Header 
        breadcrumbs={[
          { label: project.name, href: `/${project.slug}` },
          { label: 'Company Brain' },
          { label: config.title }
        ]} 
      />
      
      <div className="p-6 max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <div className={cn(
              "h-14 w-14 rounded-2xl flex items-center justify-center",
              "bg-slate-100 dark:bg-slate-800"
            )}>
              <Icon className={cn("h-7 w-7", config.color)} />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-900 dark:text-white">{config.title}</h1>
              <p className="text-slate-500 dark:text-slate-400">{config.description}</p>
            </div>
          </div>
          
          {/* Completion Status */}
          {totalCount > 0 && (
            <div className="flex items-center gap-4 p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Fundament-Fortschritt</span>
                  <span className="text-sm font-semibold text-slate-900 dark:text-white">{completionPercent}%</span>
                </div>
                <div className="h-2 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-[#F86A1B] rounded-full transition-all"
                    style={{ width: `${completionPercent}%` }}
                  />
                </div>
              </div>
              <div className="text-center px-4 border-l border-slate-200 dark:border-slate-700">
                <div className="text-2xl font-bold text-[#F86A1B]">{completedCount}/{totalCount}</div>
                <div className="text-xs text-slate-500">Bereiche</div>
              </div>
            </div>
          )}
        </div>
        
        {/* Related Fundament Areas */}
        {relatedBereiche.length > 0 && (
          <div className="mb-8">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Relevante Fundament-Bereiche</h2>
            <div className="grid grid-cols-2 gap-4">
              {relatedBereiche.map(bereich => {
                const BereichIcon = bereichIcons[bereich.key] || Target
                const status = getBereichStatus(bereich.key, project.id)
                const isComplete = status >= 5
                
                return (
                  <Link
                    key={bereich.key}
                    href={`/${project.slug}/fundament/${bereich.key}`}
                    className={cn(
                      "flex items-center gap-4 p-4 rounded-xl border transition-all hover:shadow-md",
                      isComplete
                        ? "bg-emerald-50 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-800"
                        : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800"
                    )}
                  >
                    <div className={cn(
                      "h-10 w-10 rounded-lg flex items-center justify-center",
                      isComplete
                        ? "bg-emerald-100 dark:bg-emerald-900/50 text-emerald-600"
                        : "bg-slate-100 dark:bg-slate-800 text-slate-500"
                    )}>
                      {isComplete ? <CheckCircle2 className="h-5 w-5" /> : <BereichIcon className="h-5 w-5" />}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-slate-900 dark:text-white">{bereich.shortTitle}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{bereich.description}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={cn(
                        "text-xs px-2 py-1 rounded-full",
                        isComplete
                          ? "bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-400"
                          : status >= 3
                            ? "bg-amber-100 dark:bg-amber-900/50 text-amber-700 dark:text-amber-400"
                            : "bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-400"
                      )}>
                        {status}/6
                      </span>
                      <ChevronRight className="h-4 w-4 text-slate-300" />
                    </div>
                  </Link>
                )
              })}
            </div>
          </div>
        )}
        
        {/* Summary Sections */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Übersicht</h2>
          
          {config.sections.map((section, idx) => (
            <Card key={idx} className="dark:bg-slate-900 dark:border-slate-800">
              <CardContent className="p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold text-slate-900 dark:text-white">{section.title}</h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{section.description}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="flex items-center gap-1 text-xs text-[#F86A1B] hover:underline">
                      <Eye className="h-3 w-3" />
                      Ansehen
                    </button>
                  </div>
                </div>
                
                {/* Placeholder content */}
                <div className="mt-4 p-4 bg-slate-50 dark:bg-slate-800 rounded-lg border border-dashed border-slate-200 dark:border-slate-700">
                  <div className="flex items-center gap-2 text-slate-400 dark:text-slate-500">
                    <Sparkles className="h-4 w-4" />
                    <span className="text-sm">Inhalt wird aus Fundament-Daten generiert...</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        {/* Quick Actions */}
        <div className="mt-8 p-4 bg-[#F86A1B]/10 rounded-xl border border-[#F86A1B]/20">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Sparkles className="h-5 w-5 text-[#F86A1B]" />
              <div>
                <p className="font-medium text-slate-900 dark:text-white">KI-Zusammenfassung</p>
                <p className="text-sm text-slate-500 dark:text-slate-400">Lasse die KI eine Zusammenfassung dieser Kategorie erstellen</p>
              </div>
            </div>
            <button className="px-4 py-2 bg-[#F86A1B] text-white rounded-lg text-sm font-medium hover:bg-[#E85A0B] transition-colors">
              Generieren
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

