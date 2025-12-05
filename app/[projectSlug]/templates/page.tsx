'use client'

import { useState } from 'react'
import { useParams } from 'next/navigation'
import { Header } from '@/components/layout/Header'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { getProjectBySlug, projects } from '@/lib/projects-data'
import { templateSets, type TemplateSet, type TaskTemplate } from '@/lib/templates-data'
import { cn } from '@/lib/utils'
import { 
  Package,
  Plus,
  Check,
  ChevronRight,
  Target,
  Flame,
  Building2,
  Settings,
  Users,
  Clock
} from 'lucide-react'

export default function TemplatesPage() {
  const params = useParams()
  const projectSlug = params.projectSlug as string
  const project = getProjectBySlug(projectSlug) || projects[0]
  
  const [selectedTemplate, setSelectedTemplate] = useState<TemplateSet | null>(null)
  const [selectedTasks, setSelectedTasks] = useState<string[]>([])
  
  const toggleTask = (taskId: string) => {
    setSelectedTasks(prev => 
      prev.includes(taskId) 
        ? prev.filter(id => id !== taskId)
        : [...prev, taskId]
    )
  }
  
  const selectAllTasks = () => {
    if (!selectedTemplate) return
    setSelectedTasks(selectedTemplate.tasks.map(t => t.id))
  }
  
  const importTasks = () => {
    // TODO: Actually import tasks to project
    alert(`${selectedTasks.length} Tasks würden importiert werden!`)
    setSelectedTasks([])
    setSelectedTemplate(null)
  }
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-purple-50/30">
      <Header 
        breadcrumbs={[
          { label: project.name, href: `/${project.slug}` },
          { label: 'Templates' }
        ]} 
      />
      
      <div className="p-6 max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Task Templates</h1>
            <p className="text-sm text-slate-500">
              Vorgefertigte Aufgaben-Sets für verschiedene Branchen
            </p>
          </div>
        </div>
        
        {selectedTemplate ? (
          // Template Detail View
          <div className="space-y-6">
            <Button 
              variant="ghost" 
              onClick={() => {
                setSelectedTemplate(null)
                setSelectedTasks([])
              }}
              className="gap-2"
            >
              ← Zurück zur Übersicht
            </Button>
            
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="h-14 w-14 rounded-xl bg-purple-100 flex items-center justify-center text-3xl">
                      {selectedTemplate.icon}
                    </div>
                    <div>
                      <CardTitle className="text-xl">{selectedTemplate.name}</CardTitle>
                      <p className="text-sm text-slate-500">{selectedTemplate.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" onClick={selectAllTasks}>
                      Alle auswählen
                    </Button>
                    <Button 
                      className="gap-2 bg-purple-600 hover:bg-purple-700"
                      disabled={selectedTasks.length === 0}
                      onClick={importTasks}
                    >
                      <Plus className="h-4 w-4" />
                      {selectedTasks.length} Tasks importieren
                    </Button>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-6">
                {/* Setup Tasks */}
                <TaskCategory 
                  title="Setup & Tools"
                  icon={<Settings className="h-4 w-4" />}
                  color="slate"
                  tasks={selectedTemplate.tasks.filter(t => t.category === 'setup')}
                  selectedTasks={selectedTasks}
                  onToggle={toggleTask}
                />
                
                {/* Fundament Tasks */}
                <TaskCategory 
                  title="Fundament"
                  icon={<Target className="h-4 w-4" />}
                  color="orange"
                  tasks={selectedTemplate.tasks.filter(t => t.category === 'fundament')}
                  selectedTasks={selectedTasks}
                  onToggle={toggleTask}
                />
                
                {/* Client Tasks */}
                <TaskCategory 
                  title="Kunden-Aufgaben"
                  icon={<Building2 className="h-4 w-4" />}
                  color="blue"
                  tasks={selectedTemplate.tasks.filter(t => t.category === 'client')}
                  selectedTasks={selectedTasks}
                  onToggle={toggleTask}
                />
              </CardContent>
            </Card>
          </div>
        ) : (
          // Template Grid
          <div className="grid grid-cols-3 gap-4">
            {templateSets.map(template => (
              <Card 
                key={template.id}
                className="cursor-pointer hover:shadow-lg transition-all hover:-translate-y-1 border-2 hover:border-purple-200"
                onClick={() => setSelectedTemplate(template)}
              >
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="h-12 w-12 rounded-xl bg-purple-100 flex items-center justify-center text-2xl">
                      {template.icon}
                    </div>
                    <ChevronRight className="h-5 w-5 text-slate-400" />
                  </div>
                  
                  <h3 className="font-semibold text-slate-900 mb-1">{template.name}</h3>
                  <p className="text-sm text-slate-500 mb-4">{template.description}</p>
                  
                  <div className="flex items-center justify-between">
                    <Badge variant="secondary">{template.industry}</Badge>
                    <span className="text-sm text-slate-400">
                      {template.tasks.length} Tasks
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
            
            {/* Custom Template Card */}
            <Card className="border-2 border-dashed border-slate-200 hover:border-purple-300 cursor-pointer transition-all">
              <CardContent className="p-6 flex flex-col items-center justify-center h-full text-center">
                <div className="h-12 w-12 rounded-xl bg-slate-100 flex items-center justify-center mb-4">
                  <Plus className="h-6 w-6 text-slate-400" />
                </div>
                <h3 className="font-semibold text-slate-900 mb-1">Eigenes Template</h3>
                <p className="text-sm text-slate-500">Erstelle dein eigenes Task-Set</p>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}

function TaskCategory({ 
  title, 
  icon, 
  color, 
  tasks, 
  selectedTasks, 
  onToggle 
}: { 
  title: string
  icon: React.ReactNode
  color: string
  tasks: TaskTemplate[]
  selectedTasks: string[]
  onToggle: (id: string) => void
}) {
  if (tasks.length === 0) return null
  
  return (
    <div>
      <h3 className={cn(
        "font-semibold mb-3 flex items-center gap-2",
        `text-${color}-700`
      )}>
        {icon}
        {title}
        <Badge variant="secondary" className="ml-1">{tasks.length}</Badge>
      </h3>
      <div className="space-y-2">
        {tasks.map(task => (
          <div 
            key={task.id}
            onClick={() => onToggle(task.id)}
            className={cn(
              "flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-all",
              selectedTasks.includes(task.id)
                ? `bg-${color}-50 border-${color}-300`
                : "bg-white border-slate-200 hover:border-slate-300"
            )}
          >
            <div className={cn(
              "h-5 w-5 rounded flex items-center justify-center border-2 transition-all",
              selectedTasks.includes(task.id)
                ? `bg-${color}-500 border-${color}-500`
                : "border-slate-300"
            )}>
              {selectedTasks.includes(task.id) && (
                <Check className="h-3 w-3 text-white" />
              )}
            </div>
            
            <div className="flex-1 min-w-0">
              <p className="font-medium text-slate-900">{task.title}</p>
              <div className="flex items-center gap-2 text-xs text-slate-500 mt-0.5">
                <span className="flex items-center gap-1">
                  <Users className="h-3 w-3" />
                  {task.assigneeType === 'team' ? 'Team' : task.assigneeType === 'client' ? 'Kunde' : 'Beide'}
                </span>
                {task.estimatedDays && (
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    ~{task.estimatedDays}d
                  </span>
                )}
              </div>
            </div>
            
            <Badge variant="outline" className={cn(
              "text-xs",
              task.priority === 'high' && "border-red-200 text-red-600",
              task.priority === 'medium' && "border-amber-200 text-amber-600",
              task.priority === 'low' && "border-slate-200 text-slate-500"
            )}>
              {task.priority === 'high' ? 'Hoch' : task.priority === 'medium' ? 'Mittel' : 'Niedrig'}
            </Badge>
          </div>
        ))}
      </div>
    </div>
  )
}

