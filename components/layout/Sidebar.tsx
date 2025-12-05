'use client'

import Link from 'next/link'
import { useParams, usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { getProjectBySlug, projects } from '@/lib/projects-data'
import { getFundamentProgress, getBereichStatus } from '@/lib/fundament-data'
import { fundamentBereiche } from '@/lib/fundament-types'
import {
  Calendar,
  CheckSquare,
  Inbox,
  ChevronDown,
  Sparkles,
  Layers,
  Rocket,
  TrendingUp,
  Lock,
  // Company Brain Categories
  Target,
  Package,
  Megaphone,
  Video,
  Users,
  DollarSign,
  Brain,
  Briefcase,
  // Fundament Icons
  Crosshair,
  User,
  Award,
  Palette,
  MessageCircle,
  Compass,
  BarChart3,
  CreditCard,
  Radio,
  FileText,
  Magnet,
  CheckCircle2,
  Circle,
  Loader2,
  Lamp,
  Archive
} from 'lucide-react'
import { useState } from 'react'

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
  'strategie': Target,
}

export function Sidebar() {
  const params = useParams()
  const pathname = usePathname()
  const projectSlug = params.projectSlug as string
  const project = getProjectBySlug(projectSlug) || projects[0]
  const [projectMenuOpen, setProjectMenuOpen] = useState(false)
  
  // Section expansion state
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    arbeit: true,
    aufbau: true,
    brain: false,
  })
  
  // Phase expansion state (within aufbau)
  const [expandedPhases, setExpandedPhases] = useState<Record<string, boolean>>({
    fundament: true,
    launch: false,
    scale: false
  })
  
  const progress = getFundamentProgress(project.id)
  
  const toggleSection = (section: string) => {
    setExpandedSections(prev => ({ ...prev, [section]: !prev[section] }))
  }
  
  const togglePhase = (phase: string) => {
    setExpandedPhases(prev => ({ ...prev, [phase]: !prev[phase] }))
  }
  
  // Work Area Items - Genius is now first!
  const workItems = [
    { name: 'Genius', href: `/${project.slug}/genius`, icon: Lamp, special: true },
    { name: 'Roadmap', href: `/${project.slug}`, icon: Calendar, exact: true },
    { name: 'Wochenplan', href: `/${project.slug}/wochenplan`, icon: Calendar },
    { name: 'Tasks', href: `/${project.slug}/tasks`, icon: CheckSquare, badge: '5' },
    { name: 'Inbox', href: `/${project.slug}/inbox`, icon: Inbox, badge: '3' },
    { name: 'Vault', href: `/${project.slug}/vault`, icon: Archive },
  ]
  
  // Company Brain Knowledge Areas
  const brainCategories = [
    { name: 'Strategie & Position.', href: `/${project.slug}/brain/strategie`, icon: Target },
    { name: 'Produkte & Angebote', href: `/${project.slug}/brain/produkte`, icon: Package },
    { name: 'Marketing & Content', href: `/${project.slug}/brain/marketing`, icon: Megaphone },
    { name: 'Sales & Funnel', href: `/${project.slug}/brain/sales`, icon: TrendingUp },
    { name: 'Events & Webinare', href: `/${project.slug}/brain/events`, icon: Video },
    { name: 'Team & Prozesse', href: `/${project.slug}/brain/team`, icon: Users },
    { name: 'Finanzen', href: `/${project.slug}/brain/finanzen`, icon: DollarSign },
  ]
  
  const isActive = (href: string, exact?: boolean) => {
    if (exact) return pathname === href
    return pathname.startsWith(href)
  }
  
  // Get status icon for fundament bereich
  const getStatusIcon = (status: number) => {
    if (status >= 5) return <CheckCircle2 className="h-3 w-3 text-emerald-500" />
    if (status >= 3) return <Loader2 className="h-3 w-3 text-amber-500" />
    if (status >= 2) return <Circle className="h-3 w-3 text-blue-400 fill-blue-400/30" />
    return <Circle className="h-3 w-3 text-slate-300 dark:text-slate-600" />
  }
  
  return (
    <aside className="fixed left-0 top-0 bottom-0 w-60 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col z-40">
      {/* Logo - Updated to Genius Branding */}
      <div className="h-14 flex items-center px-4 border-b border-slate-100 dark:border-slate-800">
        <Link href={`/${project.slug}/genius`} className="flex items-center gap-2 group">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-lg shadow-orange-500/20 group-hover:shadow-orange-500/40 transition-shadow">
            <span className="text-lg">🧞</span>
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-slate-900 dark:text-white text-sm leading-tight">Genius</span>
            <span className="text-[9px] text-slate-400 leading-tight">by Digital Sun</span>
          </div>
        </Link>
      </div>
      
      {/* Project Selector */}
      <div className="p-3 border-b border-slate-100 dark:border-slate-800">
        <button
          onClick={() => setProjectMenuOpen(!projectMenuOpen)}
          className="w-full flex items-center justify-between px-3 py-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
        >
          <div className="flex items-center gap-2">
            <span className="text-lg">{project.icon}</span>
            <span className="font-medium text-sm text-slate-900 dark:text-white">{project.name}</span>
          </div>
          <ChevronDown className={cn("h-4 w-4 text-slate-400 transition-transform", projectMenuOpen && "rotate-180")} />
        </button>
        
        {projectMenuOpen && (
          <div className="mt-1 py-1 bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 shadow-lg">
            {projects.map(p => (
              <button
                key={p.id}
                onClick={() => { window.location.href = `/${p.slug}` }}
                className={cn(
                  "w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700",
                  p.slug === project.slug && "bg-orange-50 dark:bg-orange-900/30 text-[#F86A1B]"
                )}
              >
                <span>{p.icon}</span>
                <span className="dark:text-white">{p.name}</span>
              </button>
            ))}
          </div>
        )}
      </div>
      
      <div className="flex-1 overflow-y-auto">
        {/* ═══════════════════════════════════════ */}
        {/* ARBEIT Section */}
        {/* ═══════════════════════════════════════ */}
        <div className="p-3">
          <button
            onClick={() => toggleSection('arbeit')}
            className="w-full flex items-center justify-between px-3 py-1.5 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
          >
            <div className="flex items-center gap-2">
              <Briefcase className="h-3.5 w-3.5 text-slate-400" />
              <span className="text-[10px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                Arbeit
              </span>
            </div>
            <ChevronDown className={cn(
              "h-3.5 w-3.5 text-slate-400 transition-transform",
              !expandedSections.arbeit && "-rotate-90"
            )} />
          </button>
          
          {expandedSections.arbeit && (
            <nav className="mt-1 space-y-0.5">
              {workItems.map(item => {
                const Icon = item.icon
                const active = isActive(item.href, item.exact)
                
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={cn(
                      "flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-all",
                      item.special && !active
                        ? "bg-gradient-to-r from-amber-500/10 to-orange-500/10 text-amber-500 hover:from-amber-500/20 hover:to-orange-500/20 border border-amber-500/20"
                        : active 
                          ? "bg-[#F86A1B] text-white" 
                          : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800"
                    )}
                  >
                    <div className="flex items-center gap-2.5">
                      {item.special && !active ? (
                        <span className="text-base">🧞</span>
                      ) : (
                        <Icon className="h-4 w-4" />
                      )}
                      <span className="font-medium">{item.name}</span>
                    </div>
                    {item.badge && (
                      <span className={cn(
                        "text-[10px] px-1.5 py-0.5 rounded-full",
                        active ? "bg-white/20" : "bg-slate-100 dark:bg-slate-700"
                      )}>{item.badge}</span>
                    )}
                    {item.special && !active && (
                      <Sparkles className="h-3.5 w-3.5 text-amber-500" />
                    )}
                  </Link>
                )
              })}
            </nav>
          )}
        </div>
        
        {/* Divider */}
        <div className="mx-3 my-1">
          <div className="border-t border-slate-100 dark:border-slate-800" />
        </div>
        
        {/* ═══════════════════════════════════════ */}
        {/* BUSINESS AUFBAU Section */}
        {/* ═══════════════════════════════════════ */}
        <div className="p-3">
          <button
            onClick={() => toggleSection('aufbau')}
            className="w-full flex items-center justify-between px-3 py-1.5 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
          >
            <div className="flex items-center gap-2">
              <Layers className="h-3.5 w-3.5 text-[#F86A1B]" />
              <span className="text-[10px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                Business Aufbau
              </span>
            </div>
            <ChevronDown className={cn(
              "h-3.5 w-3.5 text-slate-400 transition-transform",
              !expandedSections.aufbau && "-rotate-90"
            )} />
          </button>
          
          {expandedSections.aufbau && (
            <div className="mt-1">
              {/* Fundament Phase */}
              <div className="mb-1">
                <button
                  onClick={() => togglePhase('fundament')}
                  className={cn(
                    "w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-all",
                    expandedPhases.fundament 
                      ? "bg-orange-50 dark:bg-orange-900/20 text-[#F86A1B]" 
                      : "text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                  )}
                >
                  <div className="flex items-center gap-2">
                    <Layers className="h-4 w-4" />
                    <span className="font-semibold">Fundament</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-[#F86A1B]/20 text-[#F86A1B]">
                      {progress.percentage}%
                    </span>
                    <ChevronDown className={cn("h-4 w-4 transition-transform", !expandedPhases.fundament && "-rotate-90")} />
                  </div>
                </button>
                
                {expandedPhases.fundament && (
                  <div className="mt-1 ml-3 space-y-0.5">
                    {fundamentBereiche.filter(b => b.key !== 'strategie').map(bereich => {
                      const Icon = bereichIcons[bereich.key] || Crosshair
                      const status = getBereichStatus(bereich.key, project.id)
                      const isBereichActive = pathname.includes(`/fundament/${bereich.key}`) || pathname.includes(`/aufbau/fundament/${bereich.key}`)
                      
                      return (
                        <Link
                          key={bereich.key}
                          href={`/${project.slug}/aufbau/fundament/${bereich.key}`}
                          className={cn(
                            "flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs transition-all group",
                            isBereichActive
                              ? "bg-[#F86A1B] text-white"
                              : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800"
                          )}
                        >
                          <div className={cn(
                            "h-5 w-5 rounded flex items-center justify-center flex-shrink-0",
                            isBereichActive ? "bg-white/20" : "bg-slate-100 dark:bg-slate-800"
                          )}>
                            <Icon className="h-3 w-3" />
                          </div>
                          <span className="flex-1 truncate">{bereich.shortTitle}</span>
                          {!isBereichActive && getStatusIcon(status)}
                        </Link>
                      )
                    })}
                  </div>
                )}
              </div>
              
              {/* Launch Phase */}
              <button className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm text-slate-400 dark:text-slate-500 cursor-not-allowed opacity-60 mb-1">
                <div className="flex items-center gap-2">
                  <Rocket className="h-4 w-4" />
                  <span className="font-semibold">Launch</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Lock className="h-3 w-3" />
                  <span className="text-[9px] bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded">Soon</span>
                </div>
              </button>
              
              {/* Scale Phase */}
              <button className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm text-slate-400 dark:text-slate-500 cursor-not-allowed opacity-60">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4" />
                  <span className="font-semibold">Scale</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Lock className="h-3 w-3" />
                  <span className="text-[9px] bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded">Soon</span>
                </div>
              </button>
            </div>
          )}
        </div>
        
        {/* Divider */}
        <div className="mx-3 my-1">
          <div className="border-t border-slate-100 dark:border-slate-800" />
        </div>
        
        {/* ═══════════════════════════════════════ */}
        {/* COMPANY BRAIN Section */}
        {/* ═══════════════════════════════════════ */}
        <div className="p-3">
          <button
            onClick={() => toggleSection('brain')}
            className="w-full flex items-center justify-between px-3 py-1.5 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
          >
            <div className="flex items-center gap-2">
              <Brain className="h-3.5 w-3.5 text-[#F86A1B]" />
              <span className="text-[10px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                Company Brain
              </span>
            </div>
            <ChevronDown className={cn(
              "h-3.5 w-3.5 text-slate-400 transition-transform",
              !expandedSections.brain && "-rotate-90"
            )} />
          </button>
          
          {expandedSections.brain && (
            <nav className="mt-1 space-y-0.5">
              {brainCategories.map(item => {
                const Icon = item.icon
                const active = isActive(item.href)
                
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={cn(
                      "flex items-center gap-2.5 px-3 py-1.5 rounded-lg text-xs transition-all",
                      active 
                        ? "bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white" 
                        : "text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800"
                    )}
                  >
                    <div className={cn(
                      "h-5 w-5 rounded flex items-center justify-center",
                      active ? "bg-[#F86A1B]/10 text-[#F86A1B]" : "bg-slate-100 dark:bg-slate-800 text-slate-400"
                    )}>
                      <Icon className="h-3 w-3" />
                    </div>
                    <span className="truncate">{item.name}</span>
                  </Link>
                )
              })}
            </nav>
          )}
        </div>
      </div>
      
      {/* Footer - Updated branding */}
      <div className="p-3 border-t border-slate-100 dark:border-slate-800">
        <div className="flex items-center justify-center gap-1.5">
          <span className="text-sm">🪔</span>
          <p className="text-xs text-slate-400 dark:text-slate-500">Genius by Digital Sun</p>
        </div>
      </div>
    </aside>
  )
}
