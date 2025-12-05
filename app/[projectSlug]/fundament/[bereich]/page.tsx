'use client'

import { useParams } from 'next/navigation'
import dynamic from 'next/dynamic'
import { Header } from '@/components/layout/Header'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { getProjectBySlug, projects } from '@/lib/projects-data'
import { 
  fundamentBereiche, 
  getBereichMeta, 
  FundamentBereichKey,
} from '@/lib/fundament-types'
import { 
  getFundamentDataByProject,
  getBereichStatus
} from '@/lib/fundament-data'
import { cn } from '@/lib/utils'
import { useState, useMemo } from 'react'
import { 
  Save,
  ArrowLeft,
  ArrowRight,
  Lightbulb,
  Plus,
  Trash2,
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  Sparkles,
  // Icons für Bereiche
  Crosshair,
  User,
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

export default function BereichPage() {
  const params = useParams()
  const projectSlug = params.projectSlug as string
  const project = getProjectBySlug(projectSlug) || projects[0]
  
  const bereichKey = params.bereich as FundamentBereichKey
  const bereich = getBereichMeta(bereichKey)
  
  const fundamentData = useMemo(() => getFundamentDataByProject(project.id), [project.id])
  
  const [status, setStatus] = useState(getBereichStatus(bereichKey, project.id))
  
  if (!bereich) {
    return <div>Bereich nicht gefunden</div>
  }
  
  const currentIndex = fundamentBereiche.findIndex(b => b.key === bereichKey)
  const prevBereich = currentIndex > 0 ? fundamentBereiche[currentIndex - 1] : null
  const nextBereich = currentIndex < fundamentBereiche.length - 1 ? fundamentBereiche[currentIndex + 1] : null
  
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <Header 
        breadcrumbs={[
          { label: project.name, href: `/${project.slug}` },
          { label: 'Fundament', href: `/${project.slug}/fundament` },
          { label: bereich.shortTitle }
        ]} 
      />
      
      <div className="p-4 max-w-5xl mx-auto">
        {/* Mini Navigation - Alle 12 Bereiche */}
        <div className="flex items-center gap-1 mb-4 p-2 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 overflow-x-auto">
          {fundamentBereiche.map((b, idx) => {
            const Icon = bereichIcons[b.key] || Crosshair
            const bStatus = getBereichStatus(b.key, project.id)
            const isComplete = bStatus >= 5
            const isCurrent = b.key === bereichKey
            
            return (
              <Link key={b.key} href={`/${project.slug}/fundament/${b.key}`}>
                <div className={cn(
                  "flex items-center gap-1.5 px-2 py-1.5 rounded-lg transition-all cursor-pointer whitespace-nowrap",
                  isCurrent 
                    ? "bg-[#F86A1B] text-white" 
                    : isComplete
                      ? "bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-100 dark:hover:bg-emerald-900/30"
                      : "text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                )}>
                  {isComplete && !isCurrent ? (
                    <CheckCircle2 className="h-3.5 w-3.5" />
                  ) : (
                    <Icon className="h-3.5 w-3.5" />
                  )}
                  <span className="text-xs font-medium">{b.shortTitle}</span>
                </div>
              </Link>
            )
          })}
        </div>
        
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-[#F86A1B] flex items-center justify-center">
              {(() => {
                const Icon = bereichIcons[bereichKey] || Crosshair
                return <Icon className="h-5 w-5 text-white" />
              })()}
            </div>
            <div>
              <h1 className="text-lg font-bold text-slate-900 dark:text-white">{bereich.title}</h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">{bereich.description}</p>
            </div>
          </div>
          
          {/* Status */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500 dark:text-slate-400">Status:</span>
            <select 
              value={status}
              onChange={(e) => setStatus(Number(e.target.value))}
              className="px-2 py-1 text-xs bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg outline-none"
            >
              <option value={1}>1 - Nicht angegangen</option>
              <option value={2}>2 - In Planung</option>
              <option value={3}>3 - In Umsetzung</option>
              <option value={4}>4 - Testing</option>
              <option value={5}>5 - Erste Ergebnisse</option>
              <option value={6}>6 - Läuft</option>
            </select>
          </div>
        </div>
        
        {/* Content */}
        <BereichContent bereichKey={bereichKey} data={fundamentData} />
        
        {/* Navigation Footer */}
        <div className="flex items-center justify-between mt-6 pt-4 border-t border-slate-200 dark:border-slate-800">
          {prevBereich ? (
            <Link href={`/${project.slug}/fundament/${prevBereich.key}`}>
              <Button variant="outline" size="sm" className="gap-1.5 text-xs dark:border-slate-700 dark:hover:bg-slate-800">
                <ArrowLeft className="h-3 w-3" />
                {prevBereich.shortTitle}
              </Button>
            </Link>
          ) : (
            <div />
          )}
          
          <Button size="sm" className="gap-1.5 text-xs bg-[#F86A1B] hover:bg-[#E85A0B]">
            <Save className="h-3 w-3" />
            Speichern
          </Button>
          
          {nextBereich ? (
            <Link href={`/${project.slug}/fundament/${nextBereich.key}`}>
              <Button variant="outline" size="sm" className="gap-1.5 text-xs dark:border-slate-700 dark:hover:bg-slate-800">
                {nextBereich.shortTitle}
                <ArrowRight className="h-3 w-3" />
              </Button>
            </Link>
          ) : (
            <Link href={`/${project.slug}/fundament`}>
              <Button variant="outline" size="sm" className="gap-1.5 text-xs dark:border-slate-700 dark:hover:bg-slate-800">
                Übersicht
                <ArrowRight className="h-3 w-3" />
              </Button>
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}

function BereichContent({ bereichKey, data }: { bereichKey: FundamentBereichKey; data: ReturnType<typeof getFundamentDataByProject> }) {
  switch (bereichKey) {
    case 'das-echte-business':
      return <DasEchteBusinessContent data={data.dasEchteBusiness} />
    case 'icp':
      return <ICPContent data={data.icp} />
    case 'positionierung':
      return <PositionierungContent data={data.positionierung} />
    case 'brand-identity':
      return <BrandIdentityContent data={data.brandIdentity} />
    case 'kernbotschaft':
      return <KernbotschaftContent data={data.kernbotschaft} />
    case 'vision-werte':
      return <VisionWerteContent data={data.visionWerte} />
    case 'core-angebot':
      return <CoreAngebotContent data={data.coreAngebot} />
    case 'value-ladder':
      return <ValueLadderContent data={data.valueLadder} />
    case 'pricing':
      return <PricingContent data={data.pricing} />
    case 'kanaele':
      return <KanaeleContent data={data.kanaele} />
    case 'content-formate':
      return <ContentFormateContent data={data.contentFormate} />
    case 'lead-generierung':
      return <LeadGenerierungContent data={data.leadGenerierung} />
    default:
      return <div>Content not found</div>
  }
}

// Input styling helper
const inputClass = "w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white outline-none focus:border-[#F86A1B] focus:ring-1 focus:ring-[#F86A1B]/20"
const textareaClass = cn(inputClass, "resize-none")
const labelClass = "block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5"

// =====================
// BEREICH 1: Das echte Business
// =====================
function DasEchteBusinessContent({ data }: { data: any }) {
  return (
    <div className="space-y-4">
      <Card className="dark:bg-slate-900 dark:border-slate-800 bg-amber-50 dark:bg-amber-900/10 border-amber-200 dark:border-amber-800">
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <Lightbulb className="h-5 w-5 text-amber-500 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-amber-900 dark:text-amber-300 italic">
                "In welchem Geschäft bist du wirklich? Was ist dein Vehikel vs. dein echter Skill-Bedarf?"
              </p>
              <p className="text-xs text-amber-700 dark:text-amber-400 mt-1">
                Gym Launch dachte, er trainiert Leute. Er erkannte: Er ist im Verkaufs- und Marketing-Business.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
      
      <div className="grid grid-cols-2 gap-4">
        <Card className="dark:bg-slate-900 dark:border-slate-800">
          <CardContent className="p-4">
            <label className={labelClass}>Das Vehikel (Was du denkst, was du machst)</label>
            <textarea className={textareaClass} defaultValue={data.vehikel} rows={4} />
          </CardContent>
        </Card>
        
        <Card className="dark:bg-slate-900 dark:border-slate-800">
          <CardContent className="p-4">
            <label className={labelClass}>Das echte Geschäft (Was es wirklich ist)</label>
            <textarea className={textareaClass} defaultValue={data.echtesGeschaeft} rows={4} />
          </CardContent>
        </Card>
      </div>
      
      <Card className="dark:bg-slate-900 dark:border-slate-800">
        <CardContent className="p-4">
          <label className={labelClass}>Benötigte Skills & Kompetenzen</label>
          <textarea className={textareaClass} defaultValue={data.skillBedarf} rows={3} />
        </CardContent>
      </Card>
    </div>
  )
}

// =====================
// BEREICH 2: ICP
// =====================
function ICPContent({ data }: { data: any }) {
  return (
    <div className="space-y-4">
      <Card className="dark:bg-slate-900 dark:border-slate-800">
        <CardContent className="p-4">
          <div className="flex items-center gap-4">
            <div className="h-14 w-14 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-2xl">👤</div>
            <div className="flex-1">
              <input type="text" className={cn(inputClass, "text-lg font-bold")} defaultValue={data.personaName} placeholder="Persona Name" />
              <div className="flex gap-2 mt-2">
                <input type="text" className={cn(inputClass, "w-20")} defaultValue={data.alter} placeholder="Alter" />
                <input type="text" className={cn(inputClass, "flex-1")} defaultValue={data.beruf} placeholder="Beruf" />
                <input type="text" className={cn(inputClass, "w-28")} defaultValue={data.einkommen} placeholder="Einkommen" />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
      
      <div className="grid grid-cols-2 gap-4">
        <Card className="dark:bg-slate-900 dark:border-slate-800">
          <CardContent className="p-4">
            <label className={labelClass}>Größte Herausforderung</label>
            <textarea className={textareaClass} defaultValue={data.herausforderung} rows={3} />
          </CardContent>
        </Card>
        <Card className="dark:bg-slate-900 dark:border-slate-800">
          <CardContent className="p-4">
            <label className={labelClass}>Größter Wunsch</label>
            <textarea className={textareaClass} defaultValue={data.wunsch} rows={3} />
          </CardContent>
        </Card>
      </div>
      
      <Card className="dark:bg-slate-900 dark:border-slate-800">
        <CardContent className="p-4">
          <label className={labelClass}>Wo hält er/sie sich auf? (Kanäle)</label>
          <div className="flex flex-wrap gap-1.5 mt-1">
            {data.kanaele?.map((k: string, i: number) => (
              <span key={i} className="px-2 py-1 bg-orange-100 dark:bg-orange-900/30 text-[#F86A1B] rounded text-xs">{k}</span>
            ))}
            <button className="px-2 py-1 border border-dashed border-slate-300 dark:border-slate-600 text-slate-400 rounded text-xs hover:border-[#F86A1B] hover:text-[#F86A1B]">+ Add</button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

// =====================
// BEREICH 3-12: Simplified
// =====================
function PositionierungContent({ data }: { data: any }) {
  return (
    <div className="space-y-4">
      <Card className="dark:bg-slate-900 dark:border-slate-800">
        <CardContent className="p-4">
          <label className={labelClass}>Nischen-Definition</label>
          <textarea className={textareaClass} defaultValue={data.nische} rows={3} />
        </CardContent>
      </Card>
      <Card className="dark:bg-slate-900 dark:border-slate-800 bg-orange-50 dark:bg-orange-900/10 border-orange-200 dark:border-orange-800">
        <CardContent className="p-4">
          <label className={cn(labelClass, "text-orange-700 dark:text-orange-400")}>Positionierungs-Statement</label>
          <textarea className={textareaClass} defaultValue={data.positionierungsStatement} rows={2} />
        </CardContent>
      </Card>
    </div>
  )
}

function BrandIdentityContent({ data }: { data: any }) {
  return (
    <div className="space-y-4">
      <Card className="dark:bg-slate-900 dark:border-slate-800">
        <CardContent className="p-4">
          <label className={labelClass}>Brand-Adjektive</label>
          <div className="flex flex-wrap gap-1.5">
            {data.adjektive?.map((adj: string, i: number) => (
              <span key={i} className="px-2 py-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded text-xs">{adj}</span>
            ))}
          </div>
        </CardContent>
      </Card>
      <Card className="dark:bg-slate-900 dark:border-slate-800">
        <CardContent className="p-4">
          <label className={labelClass}>Farbpalette</label>
          <div className="flex gap-4">
            {['primaer', 'sekundaer', 'akzent'].map(key => (
              <div key={key} className="flex items-center gap-2">
                <div className="h-8 w-8 rounded border-2 border-white dark:border-slate-700 shadow" style={{ backgroundColor: data.farben?.[key] || '#ccc' }} />
                <input type="text" className={cn(inputClass, "w-24 text-xs font-mono")} defaultValue={data.farben?.[key]} />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function KernbotschaftContent({ data }: { data: any }) {
  return (
    <div className="space-y-4">
      <Card className="dark:bg-slate-900 dark:border-slate-800 bg-orange-50 dark:bg-orange-900/10 border-orange-200 dark:border-orange-800">
        <CardContent className="p-4">
          <label className={cn(labelClass, "text-orange-700 dark:text-orange-400")}>Hauptversprechen</label>
          <input type="text" className={cn(inputClass, "text-lg font-medium")} defaultValue={data.hauptversprechen} />
        </CardContent>
      </Card>
      <Card className="dark:bg-slate-900 dark:border-slate-800">
        <CardContent className="p-4">
          <label className={labelClass}>Unique Value Proposition (UVP)</label>
          <textarea className={textareaClass} defaultValue={data.uvp} rows={3} />
        </CardContent>
      </Card>
      <Card className="dark:bg-slate-900 dark:border-slate-800">
        <CardContent className="p-4">
          <label className={labelClass}>Elevator Pitch (30 Sek)</label>
          <textarea className={textareaClass} defaultValue={data.elevatorPitch} rows={4} />
        </CardContent>
      </Card>
    </div>
  )
}

function VisionWerteContent({ data }: { data: any }) {
  return (
    <div className="space-y-4">
      <Card className="dark:bg-slate-900 dark:border-slate-800">
        <CardContent className="p-4">
          <label className={labelClass}>Vision</label>
          <textarea className={textareaClass} defaultValue={data.vision} rows={3} />
        </CardContent>
      </Card>
      <Card className="dark:bg-slate-900 dark:border-slate-800">
        <CardContent className="p-4">
          <label className={labelClass}>Mission</label>
          <textarea className={textareaClass} defaultValue={data.mission} rows={2} />
        </CardContent>
      </Card>
      <Card className="dark:bg-slate-900 dark:border-slate-800">
        <CardContent className="p-4">
          <label className={labelClass}>Werte</label>
          <div className="grid grid-cols-2 gap-2">
            {data.werte?.map((w: any) => (
              <div key={w.id} className="p-2 bg-slate-50 dark:bg-slate-800 rounded-lg">
                <input type="text" className="text-sm font-medium bg-transparent outline-none text-slate-900 dark:text-white w-full" defaultValue={w.name} />
                <input type="text" className="text-xs text-slate-500 dark:text-slate-400 bg-transparent outline-none w-full mt-1" defaultValue={w.beschreibung} />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function CoreAngebotContent({ data }: { data: any }) {
  return (
    <div className="space-y-4">
      <Card className="dark:bg-slate-900 dark:border-slate-800 bg-orange-50 dark:bg-orange-900/10 border-orange-200 dark:border-orange-800">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <label className={cn(labelClass, "text-orange-700 dark:text-orange-400")}>Angebots-Name</label>
              <input type="text" className={cn(inputClass, "text-lg font-bold")} defaultValue={data.name} />
            </div>
            <div className="text-right">
              <label className={cn(labelClass, "text-orange-700 dark:text-orange-400")}>Preis</label>
              <div className="flex items-center gap-1">
                <input type="number" className={cn(inputClass, "w-24 text-lg font-bold text-[#F86A1B] text-right")} defaultValue={data.preis} />
                <span className="text-slate-500">{data.waehrung}</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
      <div className="grid grid-cols-2 gap-4">
        <Card className="dark:bg-slate-900 dark:border-slate-800">
          <CardContent className="p-4">
            <label className={labelClass}>Für wen?</label>
            <textarea className={textareaClass} defaultValue={data.fuerWen} rows={3} />
          </CardContent>
        </Card>
        <Card className="dark:bg-slate-900 dark:border-slate-800">
          <CardContent className="p-4">
            <label className={labelClass}>Transformation</label>
            <textarea className={textareaClass} defaultValue={data.transformation} rows={3} />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function ValueLadderContent({ data }: { data: any }) {
  const [stufen, setStufen] = useState(data.stufen || [])
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null)
  const [journeyConnections, setJourneyConnections] = useState<{from: string, to: string}[]>([
    // Default connections based on order
    ...((data.stufen || []).slice(0, -1).map((s: any, i: number) => ({
      from: s.id,
      to: data.stufen[i + 1]?.id
    })).filter((c: any) => c.to))
  ])
  const [connectingFrom, setConnectingFrom] = useState<string | null>(null)
  
  const typOptions = [
    { value: 'freebie', label: 'Freebie', color: 'bg-slate-200 dark:bg-slate-600 text-slate-700 dark:text-slate-300' },
    { value: 'einstieg', label: 'Einstieg', color: 'bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300' },
    { value: 'core', label: 'Core', color: 'bg-orange-100 dark:bg-orange-900/50 text-orange-700 dark:text-orange-300' },
    { value: 'premium', label: 'Premium', color: 'bg-purple-100 dark:bg-purple-900/50 text-purple-700 dark:text-purple-300' },
    { value: 'vip', label: 'VIP', color: 'bg-amber-100 dark:bg-amber-900/50 text-amber-700 dark:text-amber-300' },
  ]
  
  const addStufe = (afterIndex: number) => {
    const newStufe = {
      id: `new-${Date.now()}`,
      name: 'Neue Stufe',
      preis: 0,
      beschreibung: '',
      beschreibungIsAI: false,
      typ: 'einstieg',
      reihenfolge: afterIndex + 1,
      dauer: '',
      details: {
        inhalt: [],
        zielgruppe: '',
        transformation: '',
        lieferformat: ''
      }
    }
    const newStufen = [...stufen]
    newStufen.splice(afterIndex + 1, 0, newStufe)
    newStufen.forEach((s, i) => s.reihenfolge = i)
    setStufen(newStufen)
    setExpandedId(newStufe.id)
  }
  
  const deleteStufe = (id: string) => {
    setStufen(stufen.filter((s: any) => s.id !== id))
    setJourneyConnections(journeyConnections.filter(c => c.from !== id && c.to !== id))
  }
  
  const updateStufe = (id: string, field: string, value: any) => {
    setStufen(stufen.map((s: any) => s.id === id ? { ...s, [field]: value } : s))
  }
  
  const moveStufe = (index: number, direction: 'up' | 'down') => {
    if ((direction === 'up' && index === 0) || (direction === 'down' && index === stufen.length - 1)) return
    const newStufen = [...stufen]
    const swapIndex = direction === 'up' ? index - 1 : index + 1
    ;[newStufen[index], newStufen[swapIndex]] = [newStufen[swapIndex], newStufen[index]]
    newStufen.forEach((s, i) => s.reihenfolge = i)
    setStufen(newStufen)
  }
  
  const handleConnect = (toId: string) => {
    if (connectingFrom && connectingFrom !== toId) {
      // Remove existing connection from this source
      const newConnections = journeyConnections.filter(c => c.from !== connectingFrom)
      newConnections.push({ from: connectingFrom, to: toId })
      setJourneyConnections(newConnections)
      setConnectingFrom(null)
    }
  }
  
  const getNextProduct = (id: string) => {
    const connection = journeyConnections.find(c => c.from === id)
    return connection ? stufen.find((s: any) => s.id === connection.to) : null
  }
  
  return (
    <div className="space-y-4">
      {/* Product Ladder */}
      <Card className="dark:bg-slate-900 dark:border-slate-800">
        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-4">
            <label className={labelClass}>Produkt-Treppe</label>
            <span className="text-xs text-slate-500 dark:text-slate-400">{stufen.length} Produkte</span>
          </div>
          
          <div className="space-y-2">
            <button 
              onClick={() => addStufe(-1)}
              className="w-full py-2 border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-400 hover:border-[#F86A1B] hover:text-[#F86A1B] transition-colors flex items-center justify-center gap-1"
            >
              <Plus className="h-3 w-3" /> Produkt hinzufügen
            </button>
            
            {stufen.map((s: any, i: number) => {
              const typConfig = typOptions.find(t => t.value === s.typ) || typOptions[1]
              const isExpanded = expandedId === s.id
              const nextProduct = getNextProduct(s.id)
              
              return (
                <div key={s.id}>
                  <div 
                    className={cn(
                      "relative group rounded-xl border-2 transition-all overflow-hidden",
                      isExpanded 
                        ? "border-[#F86A1B]" 
                        : "border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600",
                      "bg-white dark:bg-slate-800"
                    )}
                  >
                    {/* Main Row */}
                    <div 
                      className="flex items-center gap-3 p-3 cursor-pointer"
                      onClick={() => setExpandedId(isExpanded ? null : s.id)}
                    >
                      {/* Move Buttons */}
                      <div className="flex flex-col gap-0.5" onClick={e => e.stopPropagation()}>
                        <button 
                          onClick={() => moveStufe(i, 'up')}
                          disabled={i === 0}
                          className="p-0.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 disabled:opacity-30"
                        >
                          <ArrowLeft className="h-3 w-3 rotate-90" />
                        </button>
                        <button 
                          onClick={() => moveStufe(i, 'down')}
                          disabled={i === stufen.length - 1}
                          className="p-0.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 disabled:opacity-30"
                        >
                          <ArrowRight className="h-3 w-3 rotate-90" />
                        </button>
                      </div>
                      
                      {/* Type Badge */}
                      <select
                        value={s.typ}
                        onClick={e => e.stopPropagation()}
                        onChange={(e) => updateStufe(s.id, 'typ', e.target.value)}
                        className={cn("px-2 py-1 rounded text-xs font-medium outline-none cursor-pointer", typConfig.color)}
                      >
                        {typOptions.map(opt => (
                          <option key={opt.value} value={opt.value}>{opt.label}</option>
                        ))}
                      </select>
                      
                      {/* Name */}
                      <input 
                        type="text" 
                        value={s.name}
                        onClick={e => e.stopPropagation()}
                        onChange={(e) => updateStufe(s.id, 'name', e.target.value)}
                        className="flex-1 text-sm font-semibold bg-transparent outline-none text-slate-900 dark:text-white"
                        placeholder="Produkt-Name"
                      />
                      
                      {/* Duration */}
                      <input 
                        type="text" 
                        value={s.dauer || ''}
                        onClick={e => e.stopPropagation()}
                        onChange={(e) => updateStufe(s.id, 'dauer', e.target.value)}
                        placeholder="Dauer"
                        className="w-20 text-xs text-center bg-slate-100 dark:bg-slate-700 rounded px-2 py-1 outline-none text-slate-600 dark:text-slate-300"
                      />
                      
                      {/* Price */}
                      <div className="flex items-center gap-1" onClick={e => e.stopPropagation()}>
                        <input 
                          type="number" 
                          value={s.preis}
                          onChange={(e) => updateStufe(s.id, 'preis', Number(e.target.value))}
                          className="w-20 text-sm font-bold text-right bg-transparent outline-none text-slate-900 dark:text-white"
                        />
                        <span className="text-xs text-slate-500">€</span>
                      </div>
                      
                      {/* Expand Icon */}
                      <ChevronDown className={cn(
                        "h-4 w-4 text-slate-400 transition-transform",
                        isExpanded && "rotate-180"
                      )} />
                      
                      {/* Delete */}
                      <button 
                        onClick={(e) => { e.stopPropagation(); deleteStufe(s.id) }}
                        className="p-1.5 text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    
                    {/* Expanded Details */}
                    {isExpanded && (
                      <div className="px-4 pb-4 pt-2 border-t border-slate-100 dark:border-slate-700 space-y-3">
                        {/* Description with AI indicator */}
                        <div>
                          <div className="flex items-center justify-between mb-1">
                            <label className="text-xs text-slate-500 dark:text-slate-400">Beschreibung</label>
                            {s.beschreibungIsAI && (
                              <span className="flex items-center gap-1 text-[10px] text-blue-500 bg-blue-50 dark:bg-blue-900/30 px-1.5 py-0.5 rounded">
                                <Sparkles className="h-2.5 w-2.5" /> KI-generiert
                              </span>
                            )}
                          </div>
                          <textarea
                            value={s.beschreibung || ''}
                            onChange={(e) => updateStufe(s.id, 'beschreibung', e.target.value)}
                            placeholder="Beschreibung des Produkts..."
                            className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-lg outline-none resize-none"
                            rows={2}
                          />
                        </div>
                        
                        {/* Quick Details Grid */}
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="text-xs text-slate-500 dark:text-slate-400 mb-1 block">Zielgruppe</label>
                            <input 
                              type="text"
                              value={s.details?.zielgruppe || ''}
                              onChange={(e) => updateStufe(s.id, 'details', { ...s.details, zielgruppe: e.target.value })}
                              placeholder="Für wen ist das Produkt?"
                              className="w-full px-2 py-1.5 text-xs bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded outline-none"
                            />
                          </div>
                          <div>
                            <label className="text-xs text-slate-500 dark:text-slate-400 mb-1 block">Transformation</label>
                            <input 
                              type="text"
                              value={s.details?.transformation || ''}
                              onChange={(e) => updateStufe(s.id, 'details', { ...s.details, transformation: e.target.value })}
                              placeholder="Von X zu Y"
                              className="w-full px-2 py-1.5 text-xs bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded outline-none"
                            />
                          </div>
                        </div>
                        
                        {/* Link to full product page */}
                        <div className="flex items-center justify-between pt-2">
                          <button className="flex items-center gap-1 text-xs text-[#F86A1B] hover:underline">
                            <ExternalLink className="h-3 w-3" />
                            Produkt-Details öffnen
                          </button>
                          
                          {/* Next Product Info */}
                          {nextProduct && (
                            <span className="text-xs text-slate-400">
                              Nächstes: <span className="text-slate-600 dark:text-slate-300">{nextProduct.name}</span>
                            </span>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                  
                  {/* Add button between */}
                  <button 
                    onClick={() => addStufe(i)}
                    className="w-full py-1 mt-1 border-2 border-dashed border-transparent hover:border-slate-200 dark:hover:border-slate-700 rounded text-xs text-transparent hover:text-slate-400 transition-all flex items-center justify-center gap-1"
                  >
                    <Plus className="h-3 w-3" />
                  </button>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>
      
      {/* Customer Journey Builder */}
      <Card className="dark:bg-slate-900 dark:border-slate-800">
        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-4">
            <label className={labelClass}>Customer Journey</label>
            <span className="text-[10px] text-slate-400 dark:text-slate-500">
              {connectingFrom ? '👆 Klicke auf Ziel-Produkt' : 'Klicke auf Pfeil um Verbindung zu ändern'}
            </span>
          </div>
          
          {/* Journey Visualization */}
          <div className="relative bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4 overflow-x-auto">
            <div className="flex items-start gap-3 min-w-max">
              {stufen.map((s: any, i: number) => {
                const typConfig = typOptions.find(t => t.value === s.typ) || typOptions[1]
                const nextProduct = getNextProduct(s.id)
                const isConnecting = connectingFrom === s.id
                
                return (
                  <div key={s.id} className="flex items-center">
                    {/* Product Card */}
                    <div 
                      className={cn(
                        "relative w-36 p-3 rounded-xl border-2 transition-all cursor-pointer",
                        isConnecting 
                          ? "border-[#F86A1B] bg-orange-50 dark:bg-orange-900/20"
                          : connectingFrom 
                            ? "border-emerald-300 dark:border-emerald-700 hover:border-emerald-500 bg-white dark:bg-slate-800"
                            : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:shadow-md"
                      )}
                      onClick={() => {
                        if (connectingFrom && connectingFrom !== s.id) {
                          handleConnect(s.id)
                        }
                      }}
                    >
                      <span className={cn("text-[10px] px-1.5 py-0.5 rounded font-medium", typConfig.color)}>
                        {typConfig.label}
                      </span>
                      <p className="text-sm font-semibold text-slate-900 dark:text-white mt-2 truncate">{s.name}</p>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-lg font-bold text-[#F86A1B]">{s.preis}€</span>
                        {s.dauer && <span className="text-[10px] text-slate-400">{s.dauer}</span>}
                      </div>
                    </div>
                    
                    {/* Connection Arrow */}
                    {i < stufen.length - 1 && (
                      <button
                        onClick={() => setConnectingFrom(isConnecting ? null : s.id)}
                        className={cn(
                          "mx-2 p-1.5 rounded-full transition-all",
                          isConnecting 
                            ? "bg-[#F86A1B] text-white"
                            : nextProduct 
                              ? "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-200"
                              : "bg-slate-100 dark:bg-slate-700 text-slate-400 hover:bg-slate-200"
                        )}
                      >
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                )
              })}
            </div>
            
            {/* Journey Summary */}
            {stufen.length > 0 && (
              <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-700 flex items-center justify-between">
                <div className="flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
                  <span>Gesamt-Wert: <strong className="text-slate-900 dark:text-white">{stufen.reduce((sum: number, s: any) => sum + s.preis, 0).toLocaleString()}€</strong></span>
                  <span>Lifetime Value Potential</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-slate-400">Konversionsrate:</span>
                  {stufen.slice(0, -1).map((s: any, i: number) => (
                    <span key={s.id} className="text-[10px] px-1.5 py-0.5 bg-slate-100 dark:bg-slate-700 rounded text-slate-600 dark:text-slate-300">
                      {i === 0 ? '100%' : `${Math.round(100 / (i + 1))}%`}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function PricingContent({ data }: { data: any }) {
  return (
    <div className="space-y-4">
      <Card className="dark:bg-slate-900 dark:border-slate-800">
        <CardContent className="p-4">
          <label className={labelClass}>Preismodell</label>
          <div className="flex gap-2 mt-1">
            {['einmalig', 'abo', 'raten', 'hybrid'].map(m => (
              <button key={m} className={cn("px-3 py-1.5 rounded-lg text-xs font-medium capitalize", data.preismodell === m ? "bg-[#F86A1B] text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400")}>{m}</button>
            ))}
          </div>
        </CardContent>
      </Card>
      <div className="grid grid-cols-3 gap-3">
        {data.pakete?.map((p: any) => (
          <Card key={p.id} className={cn("dark:bg-slate-900 dark:border-slate-800", p.empfohlen && "ring-2 ring-[#F86A1B]")}>
            <CardContent className="p-3">
              <input type="text" className="text-sm font-bold bg-transparent outline-none text-slate-900 dark:text-white w-full" defaultValue={p.name} />
              <div className="flex items-end gap-0.5 my-2">
                <input type="number" className="text-2xl font-bold text-[#F86A1B] bg-transparent outline-none w-20" defaultValue={p.preis} />
                <span className="text-slate-500 text-sm mb-1">€</span>
              </div>
              <div className="space-y-1">
                {p.features?.map((f: string, i: number) => (
                  <div key={i} className="flex items-center gap-1 text-xs text-slate-600 dark:text-slate-400">
                    <span className="text-emerald-500">✓</span>{f}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

function KanaeleContent({ data }: { data: any }) {
  return (
    <Card className="dark:bg-slate-900 dark:border-slate-800">
      <CardContent className="p-4">
        <label className={labelClass}>Aktive Kanäle</label>
        <div className="space-y-2 mt-2">
          {data.aktiveKanaele?.map((k: any) => (
            <div key={k.id} className="flex items-center gap-3 p-2 bg-slate-50 dark:bg-slate-800 rounded-lg">
              <span className="font-medium text-sm text-slate-900 dark:text-white">{k.name}</span>
              <span className={cn("px-1.5 py-0.5 rounded text-[10px]", k.prioritaet === 1 ? "bg-emerald-100 text-emerald-700" : k.prioritaet === 2 ? "bg-amber-100 text-amber-700" : "bg-slate-100 text-slate-600")}>P{k.prioritaet}</span>
              <span className="text-xs text-slate-500 flex-1">{k.frequenz}</span>
              <span className={cn("px-1.5 py-0.5 rounded text-[10px]", k.kanalStatus === 'aktiv' ? "bg-emerald-50 text-emerald-600" : "bg-slate-100 text-slate-500")}>{k.kanalStatus}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

function ContentFormateContent({ data }: { data: any }) {
  return (
    <Card className="dark:bg-slate-900 dark:border-slate-800">
      <CardContent className="p-4">
        <label className={labelClass}>Content-Formate</label>
        <div className="grid grid-cols-2 gap-2 mt-2">
          {data.formate?.map((f: any) => (
            <div key={f.id} className="p-2 bg-slate-50 dark:bg-slate-800 rounded-lg">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-slate-900 dark:text-white">{f.typ}</span>
                <span className="text-[10px] px-1.5 py-0.5 bg-slate-200 dark:bg-slate-700 rounded">{f.kanal}</span>
              </div>
              <p className="text-xs text-slate-500 mt-1">{f.frequenzProWoche}x/Woche · {f.laenge}</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

function LeadGenerierungContent({ data }: { data: any }) {
  const [journeySteps, setJourneySteps] = useState([
    {
      id: 'step-1',
      contentType: 'instagram-reels',
      title: 'Instagram Reels',
      description: 'Entertainment-Content für erste Aufmerksamkeit. Kurze, virale Clips die neugierig machen.',
      awarenessLevel: 'unaware',
      nextSteps: ['step-2', 'step-3'],
      position: { x: 50, y: 50 }
    },
    {
      id: 'step-2',
      contentType: 'youtube-long',
      title: 'YouTube Longform',
      description: 'Tiefe Videos die erklären worum es geht und echten Value liefern.',
      awarenessLevel: 'problem-aware',
      nextSteps: ['step-4'],
      position: { x: 350, y: 50 }
    },
    {
      id: 'step-3',
      contentType: 'instagram-stories',
      title: 'Instagram Stories',
      description: 'Tägliche Stories die Verbindung schaffen und Behind-the-Scenes zeigen.',
      awarenessLevel: 'problem-aware',
      nextSteps: ['step-4'],
      position: { x: 350, y: 220 }
    },
    {
      id: 'step-4',
      contentType: 'newsletter',
      title: 'Newsletter',
      description: 'Wöchentliche Insights direkt in die Inbox.',
      awarenessLevel: 'solution-aware',
      nextSteps: ['step-5'],
      position: { x: 650, y: 130 }
    },
    {
      id: 'step-5',
      contentType: 'sales-call',
      title: 'Discovery Call',
      description: 'Persönliches Gespräch für Qualifizierung.',
      awarenessLevel: 'product-aware',
      nextSteps: [],
      position: { x: 950, y: 130 }
    },
  ])

  // Dynamic import to avoid SSR issues
  const CustomerJourneyBuilder = dynamic(
    () => import('@/components/fundament/CustomerJourneyBuilder').then(mod => mod.CustomerJourneyBuilder),
    { ssr: false }
  )

  return (
    <div className="space-y-4">
      {/* Customer Journey Builder */}
      <Card className="dark:bg-slate-900 dark:border-slate-800">
        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-4">
            <div>
              <label className={labelClass}>Customer Journey ins Unternehmen</label>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Visualisiere wie Kunden dich finden und durch die Awareness-Stufen gehen
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <Sparkles className="h-3 w-3 text-purple-500" />
              <span>KI kann hier Vorschläge machen</span>
            </div>
          </div>
          
          <CustomerJourneyBuilder 
            steps={journeySteps}
            onChange={setJourneySteps}
          />
        </CardContent>
      </Card>

      {/* Lead Magnets */}
      <Card className="dark:bg-slate-900 dark:border-slate-800">
        <CardContent className="p-4">
          <label className={labelClass}>Lead Magnets</label>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">Freebies die Leads generieren</p>
          <div className="space-y-2">
            {data.leadMagnets?.map((lm: any) => (
              <div key={lm.id} className="p-3 bg-slate-50 dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-slate-900 dark:text-white">{lm.name}</span>
                  <span className="text-[10px] px-2 py-0.5 bg-orange-100 dark:bg-orange-900/30 text-[#F86A1B] rounded-full">{lm.typ}</span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{lm.beschreibung}</p>
                {lm.landingPageUrl && (
                  <a href={lm.landingPageUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-xs text-[#F86A1B] mt-2 hover:underline">
                    <ExternalLink className="h-3 w-3" /> Landing Page
                  </a>
                )}
              </div>
            ))}
            <Button variant="outline" size="sm" className="w-full mt-2">
              <Plus className="h-3 w-3 mr-1" /> Lead Magnet hinzufügen
            </Button>
          </div>
        </CardContent>
      </Card>
      
      {/* Lead Sources */}
      <Card className="dark:bg-slate-900 dark:border-slate-800">
        <CardContent className="p-4">
          <label className={labelClass}>Aktive Lead-Quellen</label>
          <div className="flex flex-wrap gap-2 mt-2">
            {data.leadQuellen?.map((q: string, i: number) => (
              <span key={i} className="px-3 py-1.5 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400 rounded-lg text-xs font-medium border border-emerald-200 dark:border-emerald-800">{q}</span>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
