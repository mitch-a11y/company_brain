'use client'

import { useParams } from 'next/navigation'
import { useState } from 'react'
import { Header } from '@/components/layout/Header'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { getProjectBySlug, projects } from '@/lib/projects-data'
import { getFundamentProgress, getBereichStatus, getFundamentDataByProject } from '@/lib/fundament-data'
import { fundamentBereiche } from '@/lib/fundament-types'
import { cn } from '@/lib/utils'
import { 
  ChevronRight,
  CheckCircle2,
  Play,
  Trophy,
  Flame,
  Star,
  Zap,
  Lock,
  Eye,
  Users,
  User,
  Crown,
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
  Magnet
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
}

// XP per status level (for client view)
const xpPerLevel = [0, 10, 25, 50, 75, 100, 150]

// View modes
type ViewMode = 'ceo' | 'team' | 'client'

const viewModes = [
  { id: 'ceo', label: 'CEO', icon: Crown },
  { id: 'team', label: 'Team', icon: Users },
  { id: 'client', label: 'Kunde', icon: Eye },
]

// Achievements (for client view)
const achievements = [
  { id: 'first-step', name: 'Erster Schritt', icon: Zap, unlocked: true },
  { id: 'half-way', name: 'Halbzeit', icon: Star, unlocked: true },
  { id: 'icp-master', name: 'ICP Master', icon: User, unlocked: true },
  { id: 'brand-builder', name: 'Brand Builder', icon: Palette, unlocked: false },
  { id: 'ready-launch', name: 'Launch Ready', icon: Trophy, unlocked: false },
]

export default function FundamentPage() {
  const params = useParams()
  const projectSlug = params.projectSlug as string
  const project = getProjectBySlug(projectSlug) || projects[0]
  const [hoveredArea, setHoveredArea] = useState<string | null>(null)
  const [viewMode, setViewMode] = useState<ViewMode>('ceo')
  
  const progress = getFundamentProgress(project.id)
  
  // Sort by order
  const orderedBereiche = [...fundamentBereiche].sort((a, b) => a.order - b.order)
  
  // Calculate total XP (for client view)
  const totalXP = orderedBereiche.reduce((sum, b) => {
    const status = getBereichStatus(b.key, project.id)
    return sum + xpPerLevel[status]
  }, 0)
  
  const level = Math.floor(totalXP / 200) + 1
  const streak = 5
  
  const completedCount = orderedBereiche.filter(b => getBereichStatus(b.key, project.id) >= 5).length
  
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <Header 
        breadcrumbs={[
          { label: project.name, href: `/${project.slug}` },
          { label: 'Fundament Flow' }
        ]} 
      />
      
      <div className="p-4 max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-lg font-bold text-slate-900 dark:text-white">Fundament Flow</h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">{completedCount}/12 Bereiche abgeschlossen</p>
          </div>
          
          <div className="flex items-center gap-3">
            {/* View Mode Selector */}
            <div className="flex items-center bg-slate-100 dark:bg-slate-800 rounded-lg p-0.5">
              {viewModes.map(mode => {
                const Icon = mode.icon
                return (
                  <button
                    key={mode.id}
                    onClick={() => setViewMode(mode.id as ViewMode)}
                    className={cn(
                      "flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium transition-all",
                      viewMode === mode.id
                        ? "bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm"
                        : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300"
                    )}
                  >
                    <Icon className="h-3 w-3" />
                    {mode.label}
                  </button>
                )
              })}
            </div>
            
            {/* Progress Badge */}
            <div className="flex items-center gap-1.5 px-2.5 py-1.5 bg-emerald-500/10 dark:bg-emerald-500/20 rounded-lg border border-emerald-500/20">
              <Trophy className="h-3.5 w-3.5 text-emerald-500" />
              <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">{progress.percentage}%</span>
            </div>
          </div>
        </div>
        
        {/* Gamification Bar - Only for Client View */}
        {viewMode === 'client' && (
          <div className="flex items-center gap-3 mb-4 p-2.5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
            {/* Streak */}
            <div className="flex items-center gap-1.5 px-2 py-1 bg-amber-500/10 rounded-lg">
              <Flame className="h-3.5 w-3.5 text-amber-500" />
              <span className="text-xs font-bold text-amber-600 dark:text-amber-400">{streak} Tage</span>
            </div>
            
            {/* Level & XP */}
            <div className="flex items-center gap-2 px-2 py-1 bg-purple-500/10 rounded-lg">
              <div className="flex items-center justify-center h-5 w-5 rounded-full bg-purple-500 text-white font-bold text-[10px]">
                {level}
              </div>
              <div className="flex items-center gap-1">
                <Zap className="h-3 w-3 text-purple-500" />
                <span className="text-xs font-semibold text-purple-600 dark:text-purple-400">{totalXP} XP</span>
              </div>
            </div>
            
            {/* Achievements */}
            <div className="flex items-center gap-1 ml-auto">
              <span className="text-[10px] text-slate-400 mr-1">Badges:</span>
              {achievements.map(achievement => {
                const Icon = achievement.icon
                return (
                  <div 
                    key={achievement.id}
                    className={cn(
                      "relative group flex items-center justify-center h-6 w-6 rounded-md transition-all",
                      achievement.unlocked 
                        ? "bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400" 
                        : "bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-600"
                    )}
                  >
                    {achievement.unlocked ? <Icon className="h-3 w-3" /> : <Lock className="h-2.5 w-2.5" />}
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 px-1.5 py-0.5 bg-slate-900 text-white text-[10px] rounded opacity-0 group-hover:opacity-100 whitespace-nowrap pointer-events-none">
                      {achievement.name}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}
        
        {/* Compact Grid */}
        <div className="grid grid-cols-3 lg:grid-cols-4 gap-2">
          {orderedBereiche.map((bereich, idx) => {
            const Icon = bereichIcons[bereich.key] || Crosshair
            const status = getBereichStatus(bereich.key, project.id)
            const isComplete = status >= 5
            const isHovered = hoveredArea === bereich.key
            
            return (
              <Link 
                key={bereich.key}
                href={`/${project.slug}/fundament/${bereich.key}`}
                onMouseEnter={() => setHoveredArea(bereich.key)}
                onMouseLeave={() => setHoveredArea(null)}
              >
                <Card className={cn(
                  "transition-all cursor-pointer overflow-hidden group h-full",
                  "dark:bg-slate-900 dark:border-slate-800",
                  isComplete && "border-emerald-500/50 dark:border-emerald-500/30",
                  isHovered && "scale-[1.02] shadow-md border-[#F86A1B]"
                )}>
                  <CardContent className="p-2.5">
                    <div className="flex items-center gap-2">
                      {/* Status Badge */}
                      <div className={cn(
                        "h-7 w-7 rounded-lg flex items-center justify-center flex-shrink-0",
                        isComplete 
                          ? "bg-emerald-500 text-white" 
                          : status >= 3 
                            ? "bg-amber-500/20 dark:bg-amber-500/30 text-amber-600 dark:text-amber-400"
                            : "bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400"
                      )}>
                        {isComplete ? (
                          <CheckCircle2 className="h-3.5 w-3.5" />
                        ) : (
                          <Icon className="h-3.5 w-3.5" />
                        )}
                      </div>
                      
                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <h3 className={cn(
                          "text-xs font-semibold truncate group-hover:text-[#F86A1B] transition-colors",
                          isComplete ? "text-emerald-700 dark:text-emerald-300" : "text-slate-900 dark:text-white"
                        )}>
                          {bereich.shortTitle}
                        </h3>
                        
                        {/* Progress Bar */}
                        <div className="flex items-center gap-1.5 mt-1">
                          <div className="flex-1 h-1 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                            <div 
                              className={cn(
                                "h-full rounded-full transition-all",
                                isComplete ? "bg-emerald-500" : "bg-[#F86A1B]"
                              )}
                              style={{ width: `${(status / 6) * 100}%` }}
                            />
                          </div>
                          <span className="text-[10px] text-slate-400 dark:text-slate-500 tabular-nums">{status}/6</span>
                        </div>
                      </div>
                      
                      <ChevronRight className={cn(
                        "h-3 w-3 text-slate-300 dark:text-slate-600 transition-all flex-shrink-0",
                        isHovered && "text-[#F86A1B] translate-x-0.5"
                      )} />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            )
          })}
        </div>
        
        {/* Bottom CTA */}
        <div className="mt-4 flex items-center justify-between p-3 bg-gradient-to-r from-[#F86A1B]/10 to-amber-500/10 dark:from-[#F86A1B]/20 dark:to-amber-500/20 rounded-xl border border-[#F86A1B]/20">
          <div className="flex items-center gap-2">
            <Trophy className="h-5 w-5 text-[#F86A1B]" />
            <div>
              <p className="text-sm font-semibold text-slate-900 dark:text-white">
                {completedCount < 12 
                  ? `Noch ${12 - completedCount} Bereiche bis zum Launch!`
                  : '🎉 Fundament komplett!'
                }
              </p>
            </div>
          </div>
          <Link href={`/${project.slug}/fundament/${orderedBereiche.find(b => getBereichStatus(b.key, project.id) < 5)?.key || 'das-echte-business'}`}>
            <Button size="sm" className="gap-1.5 bg-[#F86A1B] hover:bg-[#E85A0B] text-xs">
              <Play className="h-3 w-3" />
              Weitermachen
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
