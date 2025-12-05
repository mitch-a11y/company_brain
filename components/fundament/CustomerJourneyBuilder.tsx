'use client'

import { useState, useRef, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import {
  Plus,
  X,
  GripVertical,
  ChevronRight,
  Sparkles,
  Eye,
  Heart,
  ShoppingCart,
  Users,
  Instagram,
  Youtube,
  Mail,
  Podcast,
  Newspaper,
  MessageCircle,
  Video,
  FileText,
  Megaphone,
  Link2,
  ArrowDown,
  ArrowRight,
  Zap,
  MoreHorizontal,
  Edit2,
  Trash2,
  Copy
} from 'lucide-react'

// Awareness levels
const awarenessLevels = [
  { id: 'unaware', label: 'Unaware', color: 'bg-slate-400', description: 'Kennt Problem nicht' },
  { id: 'problem-aware', label: 'Problem Aware', color: 'bg-red-400', description: 'Kennt Problem, keine Lösung' },
  { id: 'solution-aware', label: 'Solution Aware', color: 'bg-amber-400', description: 'Kennt Lösungstypen' },
  { id: 'product-aware', label: 'Product Aware', color: 'bg-blue-400', description: 'Kennt dein Produkt' },
  { id: 'most-aware', label: 'Most Aware', color: 'bg-emerald-400', description: 'Kaufbereit' },
]

// Content/Channel types
const contentTypes = [
  { id: 'instagram-reels', label: 'Instagram Reels', icon: Instagram, category: 'social' },
  { id: 'instagram-stories', label: 'Instagram Stories', icon: Instagram, category: 'social' },
  { id: 'instagram-posts', label: 'Instagram Posts', icon: Instagram, category: 'social' },
  { id: 'youtube-long', label: 'YouTube Longform', icon: Youtube, category: 'video' },
  { id: 'youtube-shorts', label: 'YouTube Shorts', icon: Youtube, category: 'video' },
  { id: 'podcast', label: 'Podcast', icon: Podcast, category: 'audio' },
  { id: 'newsletter', label: 'Newsletter', icon: Mail, category: 'email' },
  { id: 'email-sequence', label: 'E-Mail Sequenz', icon: Mail, category: 'email' },
  { id: 'blog', label: 'Blog Artikel', icon: Newspaper, category: 'content' },
  { id: 'webinar', label: 'Webinar', icon: Video, category: 'live' },
  { id: 'lead-magnet', label: 'Lead Magnet', icon: FileText, category: 'conversion' },
  { id: 'landing-page', label: 'Landing Page', icon: Megaphone, category: 'conversion' },
  { id: 'dm', label: 'DM / Chat', icon: MessageCircle, category: 'direct' },
  { id: 'sales-call', label: 'Sales Call', icon: Users, category: 'direct' },
]

export interface JourneyStep {
  id: string
  contentType: string
  title: string
  description: string
  awarenessLevel: string
  nextSteps: string[] // IDs of connected steps
  position: { x: number; y: number }
}

interface CustomerJourneyBuilderProps {
  steps: JourneyStep[]
  onChange: (steps: JourneyStep[]) => void
}

export function CustomerJourneyBuilder({ steps, onChange }: CustomerJourneyBuilderProps) {
  const [selectedStep, setSelectedStep] = useState<string | null>(null)
  const [isAddingStep, setIsAddingStep] = useState(false)
  const [isConnecting, setIsConnecting] = useState<string | null>(null)
  const [editingStep, setEditingStep] = useState<JourneyStep | null>(null)
  const canvasRef = useRef<HTMLDivElement>(null)
  
  const addStep = (contentTypeId: string) => {
    const contentType = contentTypes.find(c => c.id === contentTypeId)
    if (!contentType) return
    
    const newStep: JourneyStep = {
      id: `step-${Date.now()}`,
      contentType: contentTypeId,
      title: contentType.label,
      description: '',
      awarenessLevel: 'unaware',
      nextSteps: [],
      position: { x: 50 + (steps.length % 4) * 280, y: 100 + Math.floor(steps.length / 4) * 200 }
    }
    
    onChange([...steps, newStep])
    setIsAddingStep(false)
  }
  
  const updateStep = (stepId: string, updates: Partial<JourneyStep>) => {
    onChange(steps.map(s => s.id === stepId ? { ...s, ...updates } : s))
  }
  
  const deleteStep = (stepId: string) => {
    onChange(steps.filter(s => s.id !== stepId).map(s => ({
      ...s,
      nextSteps: s.nextSteps.filter(ns => ns !== stepId)
    })))
    setSelectedStep(null)
  }
  
  const connectSteps = (fromId: string, toId: string) => {
    if (fromId === toId) return
    onChange(steps.map(s => {
      if (s.id === fromId && !s.nextSteps.includes(toId)) {
        return { ...s, nextSteps: [...s.nextSteps, toId] }
      }
      return s
    }))
    setIsConnecting(null)
  }
  
  const disconnectSteps = (fromId: string, toId: string) => {
    onChange(steps.map(s => {
      if (s.id === fromId) {
        return { ...s, nextSteps: s.nextSteps.filter(ns => ns !== toId) }
      }
      return s
    }))
  }
  
  // Draw connection lines
  const getConnectionPath = (from: JourneyStep, to: JourneyStep) => {
    const fromX = from.position.x + 125
    const fromY = from.position.y + 80
    const toX = to.position.x + 125
    const toY = to.position.y
    
    const midY = (fromY + toY) / 2
    
    return `M ${fromX} ${fromY} C ${fromX} ${midY}, ${toX} ${midY}, ${toX} ${toY}`
  }
  
  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex items-center justify-between p-3 bg-slate-100 dark:bg-slate-800 rounded-lg">
        <div className="flex items-center gap-2">
          <Button
            size="sm"
            onClick={() => setIsAddingStep(true)}
            className="bg-[#F86A1B] hover:bg-[#E85A0B]"
          >
            <Plus className="h-4 w-4 mr-1" />
            Step hinzufügen
          </Button>
          {isConnecting && (
            <span className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
              <Link2 className="h-3 w-3 animate-pulse" />
              Klicke auf Ziel-Step zum Verbinden
              <button onClick={() => setIsConnecting(null)} className="text-red-500 hover:text-red-600">
                <X className="h-3 w-3" />
              </button>
            </span>
          )}
        </div>
        
        {/* Awareness Legend */}
        <div className="flex items-center gap-3">
          <span className="text-xs text-slate-500 dark:text-slate-400">Awareness:</span>
          {awarenessLevels.map(level => (
            <div key={level.id} className="flex items-center gap-1">
              <div className={cn("h-2 w-2 rounded-full", level.color)} />
              <span className="text-[10px] text-slate-600 dark:text-slate-300">{level.label}</span>
            </div>
          ))}
        </div>
      </div>
      
      {/* Canvas */}
      <div 
        ref={canvasRef}
        className="relative bg-slate-50 dark:bg-slate-900 rounded-xl border-2 border-dashed border-slate-200 dark:border-slate-700 min-h-[600px] overflow-auto"
      >
        {/* Connection Lines SVG */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ minHeight: '600px', minWidth: '100%' }}>
          <defs>
            <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
              <polygon points="0 0, 10 3.5, 0 7" fill="#F86A1B" />
            </marker>
          </defs>
          {steps.flatMap(step => 
            step.nextSteps.map(nextId => {
              const nextStep = steps.find(s => s.id === nextId)
              if (!nextStep) return null
              return (
                <g key={`${step.id}-${nextId}`}>
                  <path
                    d={getConnectionPath(step, nextStep)}
                    fill="none"
                    stroke="#F86A1B"
                    strokeWidth="2"
                    markerEnd="url(#arrowhead)"
                    className="opacity-60"
                  />
                </g>
              )
            })
          )}
        </svg>
        
        {/* Steps */}
        {steps.map(step => {
          const contentType = contentTypes.find(c => c.id === step.contentType)
          const awareness = awarenessLevels.find(a => a.id === step.awarenessLevel)
          const Icon = contentType?.icon || FileText
          
          return (
            <div
              key={step.id}
              className={cn(
                "absolute w-[250px] bg-white dark:bg-slate-800 rounded-xl border-2 shadow-lg cursor-move transition-all",
                selectedStep === step.id 
                  ? "border-[#F86A1B] ring-2 ring-[#F86A1B]/20"
                  : "border-slate-200 dark:border-slate-700 hover:border-[#F86A1B]/50",
                isConnecting && isConnecting !== step.id && "hover:ring-2 hover:ring-emerald-400"
              )}
              style={{ left: step.position.x, top: step.position.y }}
              onClick={() => {
                if (isConnecting && isConnecting !== step.id) {
                  connectSteps(isConnecting, step.id)
                } else {
                  setSelectedStep(step.id)
                }
              }}
              draggable
              onDragStart={(e) => {
                e.dataTransfer.setData('stepId', step.id)
                e.dataTransfer.setData('offsetX', String(e.nativeEvent.offsetX))
                e.dataTransfer.setData('offsetY', String(e.nativeEvent.offsetY))
              }}
              onDragEnd={(e) => {
                const rect = canvasRef.current?.getBoundingClientRect()
                if (!rect) return
                updateStep(step.id, {
                  position: {
                    x: Math.max(0, e.clientX - rect.left - 125),
                    y: Math.max(0, e.clientY - rect.top - 40)
                  }
                })
              }}
            >
              {/* Header with awareness color */}
              <div className={cn(
                "h-1.5 rounded-t-lg",
                awareness?.color || 'bg-slate-300'
              )} />
              
              <div className="p-3">
                <div className="flex items-start gap-2">
                  <div className="h-8 w-8 rounded-lg bg-slate-100 dark:bg-slate-700 flex items-center justify-center flex-shrink-0">
                    <Icon className="h-4 w-4 text-slate-600 dark:text-slate-300" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-900 dark:text-white truncate">{step.title}</p>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400">{awareness?.label}</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={(e) => { e.stopPropagation(); setIsConnecting(step.id) }}
                      className="p-1 hover:bg-slate-100 dark:hover:bg-slate-700 rounded"
                      title="Verbinden"
                    >
                      <Link2 className="h-3 w-3 text-slate-400" />
                    </button>
                    <button
                      onClick={(e) => { e.stopPropagation(); setEditingStep(step) }}
                      className="p-1 hover:bg-slate-100 dark:hover:bg-slate-700 rounded"
                    >
                      <Edit2 className="h-3 w-3 text-slate-400" />
                    </button>
                  </div>
                </div>
                
                {step.description && (
                  <p className="mt-2 text-xs text-slate-600 dark:text-slate-400 line-clamp-2">
                    {step.description}
                  </p>
                )}
                
                {/* Next steps indicator */}
                {step.nextSteps.length > 0 && (
                  <div className="mt-2 pt-2 border-t border-slate-100 dark:border-slate-700">
                    <p className="text-[10px] text-slate-400 flex items-center gap-1">
                      <ArrowDown className="h-2.5 w-2.5" />
                      {step.nextSteps.length} Verbindung{step.nextSteps.length > 1 ? 'en' : ''}
                    </p>
                  </div>
                )}
              </div>
            </div>
          )
        })}
        
        {steps.length === 0 && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <Zap className="h-12 w-12 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
              <p className="text-slate-500 dark:text-slate-400">Noch keine Journey-Steps</p>
              <p className="text-sm text-slate-400 dark:text-slate-500">Klicke "Step hinzufügen" um zu starten</p>
            </div>
          </div>
        )}
      </div>
      
      {/* Add Step Modal */}
      {isAddingStep && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsAddingStep(false)} />
          <div className="relative bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full max-w-lg mx-4 max-h-[80vh] overflow-hidden border border-slate-200 dark:border-slate-700">
            <div className="p-4 border-b border-slate-200 dark:border-slate-700">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Content-Typ wählen</h3>
            </div>
            
            <div className="p-4 max-h-[60vh] overflow-y-auto">
              <div className="grid grid-cols-2 gap-2">
                {contentTypes.map(type => {
                  const Icon = type.icon
                  return (
                    <button
                      key={type.id}
                      onClick={() => addStep(type.id)}
                      className="flex items-center gap-3 p-3 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-[#F86A1B] hover:bg-orange-50 dark:hover:bg-orange-900/20 transition-all text-left"
                    >
                      <div className="h-10 w-10 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                        <Icon className="h-5 w-5 text-slate-600 dark:text-slate-300" />
                      </div>
                      <span className="text-sm font-medium text-slate-900 dark:text-white">{type.label}</span>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      )}
      
      {/* Edit Step Modal */}
      {editingStep && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setEditingStep(null)} />
          <div className="relative bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full max-w-md mx-4 border border-slate-200 dark:border-slate-700">
            <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Step bearbeiten</h3>
              <button onClick={() => setEditingStep(null)}>
                <X className="h-5 w-5 text-slate-400" />
              </button>
            </div>
            
            <div className="p-4 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Titel</label>
                <input
                  type="text"
                  value={editingStep.title}
                  onChange={(e) => setEditingStep({ ...editingStep, title: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Beschreibung</label>
                <textarea
                  value={editingStep.description}
                  onChange={(e) => setEditingStep({ ...editingStep, description: e.target.value })}
                  rows={3}
                  placeholder="z.B. 'Entertainment-Content für erste Aufmerksamkeit'"
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Awareness-Stufe</label>
                <div className="space-y-1">
                  {awarenessLevels.map(level => (
                    <button
                      key={level.id}
                      onClick={() => setEditingStep({ ...editingStep, awarenessLevel: level.id })}
                      className={cn(
                        "w-full flex items-center gap-3 p-2 rounded-lg transition-all text-left",
                        editingStep.awarenessLevel === level.id
                          ? "bg-orange-50 dark:bg-orange-900/30 ring-1 ring-[#F86A1B]"
                          : "hover:bg-slate-50 dark:hover:bg-slate-800"
                      )}
                    >
                      <div className={cn("h-3 w-3 rounded-full", level.color)} />
                      <div>
                        <p className="text-sm font-medium text-slate-900 dark:text-white">{level.label}</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">{level.description}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="p-4 border-t border-slate-200 dark:border-slate-700 flex gap-3">
              <Button
                variant="outline"
                onClick={() => { deleteStep(editingStep.id); setEditingStep(null) }}
                className="text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
              >
                <Trash2 className="h-4 w-4 mr-1" />
                Löschen
              </Button>
              <div className="flex-1" />
              <Button variant="outline" onClick={() => setEditingStep(null)}>Abbrechen</Button>
              <Button 
                onClick={() => {
                  updateStep(editingStep.id, editingStep)
                  setEditingStep(null)
                }}
                className="bg-[#F86A1B] hover:bg-[#E85A0B]"
              >
                Speichern
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

