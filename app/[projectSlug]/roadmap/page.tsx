'use client'

import { Header } from '@/components/layout/Header'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { mockProject, mockMilestones } from '@/lib/mock-data'
import { phaseMeta } from '@/lib/types'
import { formatDate, cn } from '@/lib/utils'
import { Check, Clock, Circle } from 'lucide-react'

const statusConfig = {
  completed: {
    icon: Check,
    color: 'text-emerald-600',
    bg: 'bg-emerald-100',
    border: 'border-emerald-200',
    label: 'Abgeschlossen'
  },
  in_progress: {
    icon: Clock,
    color: 'text-blue-600',
    bg: 'bg-blue-100',
    border: 'border-blue-200',
    label: 'In Arbeit'
  },
  upcoming: {
    icon: Circle,
    color: 'text-slate-400',
    bg: 'bg-slate-100',
    border: 'border-slate-200',
    label: 'Anstehend'
  }
}

export default function RoadmapPage() {
  // Group milestones by phase
  const phases = ['discovery', 'strategy', 'implementation', 'optimization'] as const
  
  const milestonesByPhase = phases.map(phase => ({
    phase,
    milestones: mockMilestones.filter(m => m.phase === phase)
  }))
  
  return (
    <div className="min-h-screen">
      <Header 
        breadcrumbs={[
          { label: mockProject.name, href: `/${mockProject.slug}` },
          { label: 'Roadmap' }
        ]} 
      />
      
      <div className="p-8">
        <div className="mb-8">
          <h1 className="text-2xl font-semibold text-slate-900">Roadmap</h1>
          <p className="mt-1 text-slate-500">
            Projekt-Meilensteine und Fortschritt für {mockProject.name}
          </p>
        </div>
        
        {/* Progress Overview */}
        <div className="mb-8 flex items-center gap-4">
          {Object.entries(statusConfig).map(([status, config]) => {
            const count = mockMilestones.filter(m => m.status === status).length
            return (
              <div key={status} className="flex items-center gap-2">
                <div className={cn("flex h-6 w-6 items-center justify-center rounded-full", config.bg)}>
                  <config.icon className={cn("h-3.5 w-3.5", config.color)} />
                </div>
                <span className="text-sm text-slate-600">
                  {count} {config.label}
                </span>
              </div>
            )
          })}
        </div>
        
        {/* Timeline */}
        <div className="space-y-8">
          {milestonesByPhase.map(({ phase, milestones }) => (
            <div key={phase} className="animate-fade-in">
              {/* Phase Header */}
              <div className="mb-4 flex items-center gap-3">
                <div className={cn("h-3 w-3 rounded-full", phaseMeta[phase].color)} />
                <h2 className="text-lg font-semibold text-slate-900">
                  {phaseMeta[phase].title}
                </h2>
                <Badge variant="secondary">
                  {milestones.filter(m => m.status === 'completed').length}/{milestones.length}
                </Badge>
              </div>
              
              {/* Milestones */}
              <div className="relative ml-1.5 border-l-2 border-slate-200 pl-8 space-y-4">
                {milestones.map((milestone, index) => {
                  const status = statusConfig[milestone.status]
                  const StatusIcon = status.icon
                  
                  return (
                    <div 
                      key={milestone.id}
                      className="relative"
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      {/* Timeline dot */}
                      <div 
                        className={cn(
                          "absolute -left-[2.55rem] flex h-6 w-6 items-center justify-center rounded-full border-2 bg-white",
                          status.border,
                          milestone.status === 'in_progress' && "ring-4 ring-blue-100"
                        )}
                      >
                        <StatusIcon className={cn("h-3.5 w-3.5", status.color)} />
                      </div>
                      
                      <Card className={cn(
                        "transition-all hover:shadow-md",
                        milestone.status === 'in_progress' && "border-blue-200 bg-blue-50/30"
                      )}>
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between">
                            <div>
                              <h3 className="font-medium text-slate-900">
                                {milestone.title}
                              </h3>
                              <p className="mt-1 text-sm text-slate-500">
                                {milestone.description}
                              </p>
                            </div>
                            <Badge 
                              variant={
                                milestone.status === 'completed' ? 'success' :
                                milestone.status === 'in_progress' ? 'info' : 'secondary'
                              }
                            >
                              {status.label}
                            </Badge>
                          </div>
                          
                          <div className="mt-3 flex items-center gap-4 text-xs text-slate-400">
                            <span className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              Fällig: {formatDate(milestone.dueDate)}
                            </span>
                            {milestone.completedAt && (
                              <span className="flex items-center gap-1 text-emerald-600">
                                <Check className="h-3 w-3" />
                                Erledigt: {formatDate(milestone.completedAt)}
                              </span>
                            )}
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
