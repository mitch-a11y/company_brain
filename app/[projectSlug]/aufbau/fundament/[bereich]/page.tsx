'use client'

import { useParams } from 'next/navigation'
import { useState } from 'react'
import { Header } from '@/components/layout/Header'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { getProjectBySlug, projects } from '@/lib/projects-data'
import { fundamentBereiche, getBereichMeta, FundamentBereichKey } from '@/lib/fundament-types'
import { getBereichStatus } from '@/lib/fundament-data'
import { cn } from '@/lib/utils'
import {
  CheckCircle2,
  Circle,
  Loader2,
  FileEdit,
  ChevronRight,
  ChevronLeft,
  Sparkles,
  Clock,
  User,
  Users,
  ExternalLink,
  Plus,
  // Fundament Icons
  Crosshair,
  Award,
  Palette,
  MessageCircle,
  Compass,
  Package,
  BarChart3,
  CreditCard,
  Radio,
  FileText,
  Magnet,
  Target
} from 'lucide-react'
import Link from 'next/link'

// Icon mapping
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
  'strategie': Target,
}

// Step status types
type StepStatus = 'not_started' | 'first_draft' | 'in_review' | 'approved' | 'done'

interface Step {
  id: string
  title: string
  description: string
  status: StepStatus
  assignee?: 'team' | 'client' | 'both'
  aiGenerated?: boolean
  dueDate?: string
}

// Status configuration
const statusConfig: Record<StepStatus, { label: string; color: string; bg: string; icon: React.ComponentType<{ className?: string }> }> = {
  not_started: { label: 'Nicht begonnen', color: 'text-slate-400', bg: 'bg-slate-100 dark:bg-slate-800', icon: Circle },
  first_draft: { label: 'Erster Entwurf', color: 'text-blue-500', bg: 'bg-blue-100 dark:bg-blue-900/30', icon: FileEdit },
  in_review: { label: 'In Review', color: 'text-amber-500', bg: 'bg-amber-100 dark:bg-amber-900/30', icon: Loader2 },
  approved: { label: 'Abgenommen', color: 'text-emerald-500', bg: 'bg-emerald-100 dark:bg-emerald-900/30', icon: CheckCircle2 },
  done: { label: 'Fertig', color: 'text-emerald-600', bg: 'bg-emerald-100 dark:bg-emerald-900/30', icon: CheckCircle2 },
}

// Steps per Fundament Bereich
const bereichSteps: Record<string, Step[]> = {
  'das-echte-business': [
    { id: 's1', title: 'Aktuelles Geschäftsmodell dokumentieren', description: 'Was verkaufst du momentan? Wie verdienst du Geld?', status: 'done', assignee: 'client' },
    { id: 's2', title: 'Echtes Geschäft identifizieren', description: 'In welchem Business bist du WIRKLICH? (Hormozi-Prinzip)', status: 'approved', assignee: 'both' },
    { id: 's3', title: 'Skill-Bedarf analysieren', description: 'Welche Skills werden wirklich benötigt?', status: 'in_review', assignee: 'team', aiGenerated: true },
    { id: 's4', title: 'Business Case finalisieren', description: 'Finale Dokumentation des echten Geschäfts', status: 'not_started', assignee: 'team' },
  ],
  'icp': [
    { id: 's1', title: 'Bestehende Kunden analysieren', description: 'Wer sind deine besten Kunden?', status: 'done', assignee: 'client' },
    { id: 's2', title: 'ICP-Interview durchführen', description: '3-5 Ideal-Kunden interviewen', status: 'in_review', assignee: 'team' },
    { id: 's3', title: 'Pain Points sammeln', description: 'Top 10 Probleme dokumentieren', status: 'first_draft', assignee: 'both', aiGenerated: true },
    { id: 's4', title: 'Avatar erstellen', description: 'Persona-Dokument mit Name, Alter, Situation', status: 'not_started', assignee: 'team' },
    { id: 's5', title: 'Kauftrigger definieren', description: 'Was löst die Kaufentscheidung aus?', status: 'not_started', assignee: 'both' },
    { id: 's6', title: 'ICP-Dokument finalisieren', description: 'Finale Version zur Freigabe', status: 'not_started', assignee: 'team' },
  ],
  'positionierung': [
    { id: 's1', title: 'Markt analysieren', description: 'Welcher Markt? Welche Nische?', status: 'done', assignee: 'both' },
    { id: 's2', title: 'Wettbewerber recherchieren', description: 'Top 5 Konkurrenten analysieren', status: 'approved', assignee: 'team' },
    { id: 's3', title: 'Differenzierung erarbeiten', description: 'Was macht dich einzigartig?', status: 'in_review', assignee: 'both', aiGenerated: true },
    { id: 's4', title: 'Positionierungs-Statement', description: 'Ein Satz der alles sagt', status: 'first_draft', assignee: 'team' },
    { id: 's5', title: 'Category of One', description: 'Eigene Kategorie definieren', status: 'not_started', assignee: 'team' },
  ],
  'brand-identity': [
    { id: 's1', title: 'Brand Adjektive sammeln', description: '3-5 Wörter die die Marke beschreiben', status: 'approved', assignee: 'client' },
    { id: 's2', title: 'Tone of Voice definieren', description: 'Wie klingt die Marke?', status: 'in_review', assignee: 'both' },
    { id: 's3', title: 'Farbpalette festlegen', description: 'Primär, Sekundär, Akzent', status: 'first_draft', assignee: 'team' },
    { id: 's4', title: 'Typografie wählen', description: 'Headline & Body Fonts', status: 'not_started', assignee: 'team' },
    { id: 's5', title: 'Logo finalisieren', description: 'Finale Logo-Varianten', status: 'not_started', assignee: 'client' },
    { id: 's6', title: 'Brand Guidelines erstellen', description: 'Komplettes Dokument', status: 'not_started', assignee: 'team' },
  ],
  'kernbotschaft': [
    { id: 's1', title: 'Hauptversprechen formulieren', description: 'Das eine große Versprechen', status: 'in_review', assignee: 'both', aiGenerated: true },
    { id: 's2', title: 'UVP entwickeln', description: 'Unique Value Proposition', status: 'first_draft', assignee: 'team' },
    { id: 's3', title: 'Warum wir? Liste', description: '3-5 überzeugende Gründe', status: 'not_started', assignee: 'both' },
    { id: 's4', title: 'Elevator Pitch', description: '30 Sekunden Version', status: 'not_started', assignee: 'team' },
  ],
  'vision-werte': [
    { id: 's1', title: 'Vision Statement', description: 'Wohin wollen wir in 10 Jahren?', status: 'approved', assignee: 'client' },
    { id: 's2', title: 'Mission Statement', description: 'Was tun wir jeden Tag?', status: 'in_review', assignee: 'both' },
    { id: 's3', title: 'Werte definieren', description: '3-5 Kernwerte mit Beschreibung', status: 'first_draft', assignee: 'client' },
    { id: 's4', title: '3-5 Jahres Ziel', description: 'Konkretes Langfristziel', status: 'not_started', assignee: 'both' },
  ],
  'core-angebot': [
    { id: 's1', title: 'Angebot benennen', description: 'Wie heißt das Hauptprodukt?', status: 'done', assignee: 'both' },
    { id: 's2', title: 'Transformation definieren', description: 'Von X zu Y in Z Zeit', status: 'approved', assignee: 'team' },
    { id: 's3', title: 'Problem & Lösung', description: 'Welches Problem wird gelöst?', status: 'in_review', assignee: 'both' },
    { id: 's4', title: 'Format & Lieferung', description: '1:1, Gruppe, Kurs, etc.', status: 'first_draft', assignee: 'team' },
    { id: 's5', title: 'Preis festlegen', description: 'Pricing und Zahlungsoptionen', status: 'not_started', assignee: 'both' },
    { id: 's6', title: 'Angebots-Dokument', description: 'Alles zusammenfassen', status: 'not_started', assignee: 'team' },
  ],
  'value-ladder': [
    { id: 's1', title: 'Produktstufen definieren', description: 'Von Freebie bis VIP', status: 'in_review', assignee: 'both' },
    { id: 's2', title: 'Preise pro Stufe', description: 'Pricing für jede Stufe', status: 'first_draft', assignee: 'team' },
    { id: 's3', title: 'Übergänge planen', description: 'Wie geht der Kunde weiter?', status: 'not_started', assignee: 'team' },
    { id: 's4', title: 'Visuelle Darstellung', description: 'Produkttreppe visualisieren', status: 'not_started', assignee: 'team' },
  ],
  'pricing': [
    { id: 's1', title: 'Preismodell wählen', description: 'Einmal, Abo, Raten, Hybrid', status: 'approved', assignee: 'both' },
    { id: 's2', title: 'Pakete schnüren', description: 'Basic, Standard, Premium', status: 'in_review', assignee: 'team' },
    { id: 's3', title: 'Zahlungsanbieter', description: 'Stripe, Digistore, etc.', status: 'first_draft', assignee: 'team' },
    { id: 's4', title: 'Preistabelle erstellen', description: 'Finale Übersicht', status: 'not_started', assignee: 'team' },
  ],
  'kanaele': [
    { id: 's1', title: 'Kanäle auswählen', description: 'Welche Plattformen?', status: 'done', assignee: 'both' },
    { id: 's2', title: 'Prioritäten setzen', description: '1, 2, 3 Ranking', status: 'approved', assignee: 'both' },
    { id: 's3', title: 'Profile einrichten', description: 'Accounts anlegen/optimieren', status: 'in_review', assignee: 'client' },
    { id: 's4', title: 'Frequenz planen', description: 'Wie oft pro Kanal?', status: 'first_draft', assignee: 'team' },
    { id: 's5', title: 'Content-Plan erstellen', description: 'Was wird gepostet?', status: 'not_started', assignee: 'team' },
  ],
  'content-formate': [
    { id: 's1', title: 'Formate definieren', description: 'Posts, Reels, Videos, etc.', status: 'in_review', assignee: 'both' },
    { id: 's2', title: 'Format pro Kanal', description: 'Was funktioniert wo?', status: 'first_draft', assignee: 'team' },
    { id: 's3', title: 'Beispiel-Content', description: 'Templates und Vorlagen', status: 'not_started', assignee: 'team', aiGenerated: true },
    { id: 's4', title: 'Content-Kalender', description: 'Wann wird was gepostet?', status: 'not_started', assignee: 'team' },
  ],
  'lead-generierung': [
    { id: 's1', title: 'Lead Magnet planen', description: 'Was ist das Freebie?', status: 'approved', assignee: 'both' },
    { id: 's2', title: 'Lead Magnet erstellen', description: 'PDF, Video, etc. produzieren', status: 'in_review', assignee: 'team' },
    { id: 's3', title: 'Landing Page', description: 'Opt-in Seite erstellen', status: 'first_draft', assignee: 'team' },
    { id: 's4', title: 'Customer Journey', description: 'Content-Pfade definieren', status: 'not_started', assignee: 'both' },
    { id: 's5', title: 'E-Mail Sequenz', description: 'Automatisierte Mails', status: 'not_started', assignee: 'team', aiGenerated: true },
  ],
}

export default function AufbauBereichPage() {
  const params = useParams()
  const projectSlug = params.projectSlug as string
  const bereichKey = params.bereich as FundamentBereichKey
  const project = getProjectBySlug(projectSlug) || projects[0]
  
  const bereich = getBereichMeta(bereichKey)
  const steps = bereichSteps[bereichKey] || []
  
  if (!bereich) {
    return <div>Bereich nicht gefunden</div>
  }
  
  const Icon = bereichIcons[bereichKey] || Crosshair
  
  // Calculate progress
  const doneCount = steps.filter(s => s.status === 'done' || s.status === 'approved').length
  const inProgressCount = steps.filter(s => s.status === 'first_draft' || s.status === 'in_review').length
  const progressPercent = Math.round((doneCount / steps.length) * 100)
  
  // Find prev/next bereich
  const orderedBereiche = fundamentBereiche.filter(b => b.key !== 'strategie')
  const currentIndex = orderedBereiche.findIndex(b => b.key === bereichKey)
  const prevBereich = currentIndex > 0 ? orderedBereiche[currentIndex - 1] : null
  const nextBereich = currentIndex < orderedBereiche.length - 1 ? orderedBereiche[currentIndex + 1] : null
  
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <Header 
        breadcrumbs={[
          { label: project.name, href: `/${project.slug}` },
          { label: 'Fundament', href: `/${project.slug}/aufbau/fundament` },
          { label: bereich.shortTitle }
        ]} 
      />
      
      <div className="p-6 max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className="h-14 w-14 rounded-2xl bg-[#F86A1B]/10 flex items-center justify-center">
              <Icon className="h-7 w-7 text-[#F86A1B]" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-900 dark:text-white">{bereich.title}</h1>
              <p className="text-slate-500 dark:text-slate-400">{bereich.description}</p>
            </div>
          </div>
          
          <Link href={`/${project.slug}/fundament/${bereichKey}`}>
            <Button variant="outline" className="gap-2">
              <ExternalLink className="h-4 w-4" />
              Bearbeiten
            </Button>
          </Link>
        </div>
        
        {/* Progress Bar */}
        <Card className="dark:bg-slate-900 dark:border-slate-800 mb-6">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Fortschritt</span>
              <span className="text-sm font-semibold text-[#F86A1B]">{progressPercent}%</span>
            </div>
            <div className="h-2 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden mb-3">
              <div className="h-full bg-[#F86A1B] rounded-full transition-all" style={{ width: `${progressPercent}%` }} />
            </div>
            <div className="flex items-center gap-4 text-xs">
              <div className="flex items-center gap-1">
                <CheckCircle2 className="h-3 w-3 text-emerald-500" />
                <span className="text-slate-600 dark:text-slate-400">{doneCount} Fertig</span>
              </div>
              <div className="flex items-center gap-1">
                <Loader2 className="h-3 w-3 text-amber-500" />
                <span className="text-slate-600 dark:text-slate-400">{inProgressCount} In Arbeit</span>
              </div>
              <div className="flex items-center gap-1">
                <Circle className="h-3 w-3 text-slate-300" />
                <span className="text-slate-600 dark:text-slate-400">{steps.length - doneCount - inProgressCount} Offen</span>
              </div>
            </div>
          </CardContent>
        </Card>
        
        {/* Steps List */}
        <div className="space-y-3 mb-8">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Schritte</h2>
            <Button size="sm" variant="outline" className="gap-1 text-xs">
              <Plus className="h-3 w-3" />
              Schritt hinzufügen
            </Button>
          </div>
          
          {steps.map((step, idx) => {
            const statusConf = statusConfig[step.status]
            const StatusIcon = statusConf.icon
            
            return (
              <Card 
                key={step.id}
                className={cn(
                  "dark:bg-slate-900 dark:border-slate-800 transition-all hover:shadow-md cursor-pointer",
                  step.status === 'done' || step.status === 'approved' ? "opacity-70" : ""
                )}
              >
                <CardContent className="p-4">
                  <div className="flex items-start gap-4">
                    {/* Step Number & Status */}
                    <div className="flex flex-col items-center gap-1">
                      <span className="text-xs font-semibold text-slate-400 dark:text-slate-500">{idx + 1}</span>
                      <div className={cn("h-8 w-8 rounded-full flex items-center justify-center", statusConf.bg)}>
                        <StatusIcon className={cn("h-4 w-4", statusConf.color)} />
                      </div>
                    </div>
                    
                    {/* Content */}
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className={cn(
                          "font-medium text-slate-900 dark:text-white",
                          (step.status === 'done' || step.status === 'approved') && "line-through"
                        )}>
                          {step.title}
                        </h3>
                        {step.aiGenerated && (
                          <span className="flex items-center gap-0.5 text-[10px] text-purple-600 dark:text-purple-400 bg-purple-100 dark:bg-purple-900/30 px-1.5 py-0.5 rounded-full">
                            <Sparkles className="h-2.5 w-2.5" /> KI
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">{step.description}</p>
                      
                      <div className="flex items-center gap-3 mt-2">
                        <span className={cn("text-xs px-2 py-0.5 rounded-full", statusConf.bg, statusConf.color)}>
                          {statusConf.label}
                        </span>
                        {step.assignee && (
                          <span className="flex items-center gap-1 text-xs text-slate-400">
                            {step.assignee === 'team' ? <Users className="h-3 w-3" /> : 
                             step.assignee === 'client' ? <User className="h-3 w-3" /> : 
                             <Users className="h-3 w-3" />}
                            {step.assignee === 'team' ? 'Team' : 
                             step.assignee === 'client' ? 'Kunde' : 'Beide'}
                          </span>
                        )}
                        {step.dueDate && (
                          <span className="flex items-center gap-1 text-xs text-slate-400">
                            <Clock className="h-3 w-3" />
                            {step.dueDate}
                          </span>
                        )}
                      </div>
                    </div>
                    
                    <ChevronRight className="h-5 w-5 text-slate-300 dark:text-slate-600" />
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
        
        {/* Navigation */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-slate-800">
          {prevBereich ? (
            <Link href={`/${project.slug}/aufbau/fundament/${prevBereich.key}`}>
              <Button variant="outline" className="gap-2">
                <ChevronLeft className="h-4 w-4" />
                {prevBereich.shortTitle}
              </Button>
            </Link>
          ) : <div />}
          
          {nextBereich && (
            <Link href={`/${project.slug}/aufbau/fundament/${nextBereich.key}`}>
              <Button className="gap-2 bg-[#F86A1B] hover:bg-[#E85A0B]">
                {nextBereich.shortTitle}
                <ChevronRight className="h-4 w-4" />
              </Button>
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}

