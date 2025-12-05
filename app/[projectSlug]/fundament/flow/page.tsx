'use client'

import { useState } from 'react'
import { useParams } from 'next/navigation'
import { Header } from '@/components/layout/Header'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { getProjectBySlug, projects } from '@/lib/projects-data'
import { getFundamentDataByProject, getBereichStatus } from '@/lib/fundament-data'
import { fundamentBereiche, statusConfig, FundamentStatus } from '@/lib/fundament-types'
import { cn } from '@/lib/utils'
import { 
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronRight,
  Save,
  Sparkles,
  FileOutput
} from 'lucide-react'
import Link from 'next/link'

export default function FundamentFlowPage() {
  const params = useParams()
  const projectSlug = params.projectSlug as string
  const project = getProjectBySlug(projectSlug) || projects[0]
  const data = getFundamentDataByProject(project.id)
  
  const [currentStep, setCurrentStep] = useState(0)
  const currentBereich = fundamentBereiche[currentStep]
  const status = getBereichStatus(currentBereich.key, project.id)
  
  const completedSteps = fundamentBereiche.filter(
    b => getBereichStatus(b.key, project.id) >= 5
  ).length
  
  const progress = Math.round((completedSteps / fundamentBereiche.length) * 100)
  
  // Get data for current bereich
  const getCurrentData = () => {
    const keyMap: Record<string, any> = {
      'das-echte-business': data.dasEchteBusiness,
      'icp': data.icp,
      'positionierung': data.positionierung,
      'brand-identity': data.brandIdentity,
      'kernbotschaft': data.kernbotschaft,
      'vision-werte': data.visionWerte,
      'core-angebot': data.coreAngebot,
      'value-ladder': data.valueLadder,
      'pricing': data.pricing,
      'kanaele': data.kanaele,
      'content-formate': data.contentFormate,
      'lead-generierung': data.leadGenerierung
    }
    return keyMap[currentBereich.key]
  }
  
  const bereichData = getCurrentData()
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50/30 via-white to-slate-50">
      <Header 
        breadcrumbs={[
          { label: project.name, href: `/${project.slug}` },
          { label: 'Fundament Flow' }
        ]} 
      />
      
      <div className="p-6 max-w-6xl mx-auto">
        {/* Top Progress Bar */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-3">
              <h1 className="text-xl font-bold text-slate-900">Fundament aufbauen</h1>
              <Badge className="bg-[#F86A1B]/10 text-[#F86A1B]">
                {completedSteps} / {fundamentBereiche.length} fertig
              </Badge>
            </div>
            <div className="flex items-center gap-2">
              <Link href={`/${project.slug}/one-pager`}>
                <Button variant="outline" size="sm" className="gap-2">
                  <FileOutput className="h-4 w-4" />
                  One-Pager
                </Button>
              </Link>
              <Link href={`/${project.slug}/fundament`}>
                <Button variant="outline" size="sm">
                  Zur Übersicht
                </Button>
              </Link>
            </div>
          </div>
          <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-[#F86A1B] to-amber-400 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
        
        {/* Step Indicators */}
        <div className="mb-6 overflow-x-auto pb-2">
          <div className="flex gap-1 min-w-max">
            {fundamentBereiche.map((bereich, idx) => {
              const bereichStatus = getBereichStatus(bereich.key, project.id)
              const isComplete = bereichStatus >= 5
              const isCurrent = idx === currentStep
              
              return (
                <button
                  key={bereich.key}
                  onClick={() => setCurrentStep(idx)}
                  className={cn(
                    "flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap",
                    isCurrent && "bg-[#F86A1B] text-white shadow-lg shadow-orange-200",
                    !isCurrent && isComplete && "bg-emerald-100 text-emerald-700 hover:bg-emerald-200",
                    !isCurrent && !isComplete && "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  )}
                >
                  <span className="text-base">{bereich.icon}</span>
                  <span className="hidden sm:inline">{bereich.shortTitle}</span>
                  {isComplete && !isCurrent && <Check className="h-3.5 w-3.5" />}
                </button>
              )
            })}
          </div>
        </div>
        
        {/* Current Step Content */}
        <div className="grid grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="col-span-2">
            <Card className="overflow-hidden">
              {/* Step Header */}
              <div className="p-6 bg-gradient-to-r from-slate-50 to-white border-b border-slate-100">
                <div className="flex items-center gap-4">
                  <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-[#F86A1B] to-[#E85A0B] flex items-center justify-center text-2xl shadow-lg">
                    {currentBereich.icon}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm text-slate-400">Schritt {currentStep + 1} von {fundamentBereiche.length}</span>
                      <Badge 
                        style={{ 
                          backgroundColor: `${statusConfig[status as FundamentStatus].color}20`,
                          color: statusConfig[status as FundamentStatus].color 
                        }}
                      >
                        {statusConfig[status as FundamentStatus].label}
                      </Badge>
                    </div>
                    <h2 className="text-2xl font-bold text-slate-900">{currentBereich.title}</h2>
                  </div>
                </div>
                <p className="mt-3 text-slate-600">{currentBereich.description}</p>
              </div>
              
              {/* Step Form */}
              <CardContent className="p-6">
                <StepContent 
                  bereichKey={currentBereich.key} 
                  data={bereichData}
                />
              </CardContent>
              
              {/* Navigation */}
              <div className="p-6 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
                <Button
                  variant="outline"
                  onClick={() => setCurrentStep(prev => Math.max(0, prev - 1))}
                  disabled={currentStep === 0}
                  className="gap-2"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Zurück
                </Button>
                
                <Button className="gap-2 bg-slate-900 hover:bg-slate-800">
                  <Save className="h-4 w-4" />
                  Speichern
                </Button>
                
                {currentStep < fundamentBereiche.length - 1 ? (
                  <Button
                    onClick={() => setCurrentStep(prev => Math.min(fundamentBereiche.length - 1, prev + 1))}
                    className="gap-2 bg-[#F86A1B] hover:bg-[#E85A0B]"
                  >
                    Weiter
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                ) : (
                  <Link href={`/${project.slug}/one-pager`}>
                    <Button className="gap-2 bg-emerald-600 hover:bg-emerald-700">
                      <Sparkles className="h-4 w-4" />
                      Fertig! One-Pager ansehen
                    </Button>
                  </Link>
                )}
              </div>
            </Card>
          </div>
          
          {/* Sidebar */}
          <div className="space-y-4">
            {/* Quick Jump - Compact */}
            <Card>
              <CardContent className="p-3">
                <h3 className="font-semibold text-slate-900 mb-2 text-sm">Navigation</h3>
                <div className="grid grid-cols-4 gap-1.5">
                  {fundamentBereiche.map((bereich, idx) => {
                    const bereichStatus = getBereichStatus(bereich.key, project.id)
                    const isComplete = bereichStatus >= 5
                    const isCurrent = idx === currentStep
                    
                    return (
                      <button
                        key={bereich.key}
                        onClick={() => setCurrentStep(idx)}
                        title={bereich.title}
                        className={cn(
                          "relative flex items-center justify-center p-2 rounded-lg text-lg transition-all",
                          isCurrent && "bg-[#F86A1B] shadow-md scale-110",
                          !isCurrent && isComplete && "bg-emerald-100 hover:bg-emerald-200",
                          !isCurrent && !isComplete && "bg-slate-100 hover:bg-slate-200"
                        )}
                      >
                        {bereich.icon}
                        {isComplete && !isCurrent && (
                          <Check className="absolute -top-0.5 -right-0.5 h-3 w-3 text-emerald-600 bg-white rounded-full" />
                        )}
                      </button>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
            
            {/* Tips */}
            <Card className="bg-amber-50 border-amber-200">
              <CardContent className="p-4">
                <h3 className="font-semibold text-amber-900 mb-2 flex items-center gap-2">
                  <Sparkles className="h-4 w-4" />
                  Tipp
                </h3>
                <p className="text-sm text-amber-800">
                  {getTipForBereich(currentBereich.key)}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

// Complete step content for all 12 bereiche
function StepContent({ bereichKey, data }: { bereichKey: string; data: any }) {
  const inputClass = "w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:border-[#F86A1B] focus:ring-2 focus:ring-orange-100 outline-none transition-all"
  const textareaClass = "w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-[#F86A1B] focus:ring-2 focus:ring-orange-100 outline-none resize-none transition-all"
  const labelClass = "block text-sm font-medium text-slate-700 mb-2"
  
  switch (bereichKey) {
    case 'das-echte-business':
      return (
        <div className="space-y-5">
          <div className="p-4 bg-amber-50 rounded-xl border border-amber-200">
            <p className="text-sm text-amber-800">
              💡 <strong>Die Kernfrage:</strong> In welchem Geschäft bist du WIRKLICH? 
              Gym Launch dachte, er trainiert Leute → Er erkannte: Er ist im Sales & Marketing Business.
            </p>
          </div>
          <div>
            <label className={labelClass}>🚗 Das Vehikel - Was du nach außen machst</label>
            <textarea className={`${textareaClass} h-20`} defaultValue={data?.vehikel || ''} placeholder="z.B. Wir betreiben eine Pizzeria / Ich bin Coach..." />
          </div>
          <div>
            <label className={labelClass}>🎯 Das ECHTE Geschäft - Worum geht es wirklich?</label>
            <textarea className={`${textareaClass} h-24`} defaultValue={data?.echtesGeschaeft || ''} placeholder="z.B. Wir sind im Marketing- und Kundengewinnungs-Business..." />
          </div>
          <div>
            <label className={labelClass}>🛠️ Skill-Bedarf - Welche Fähigkeiten brauchst du wirklich?</label>
            <textarea className={`${textareaClass} h-20`} defaultValue={data?.skillBedarf || ''} placeholder="z.B. Verkauf, Marketing, Recruiting, Prozesse..." />
          </div>
        </div>
      )
      
    case 'icp':
      return (
        <div className="space-y-5">
          <div className="grid grid-cols-4 gap-4">
            <div className="col-span-2">
              <label className={labelClass}>👤 Persona-Name</label>
              <input type="text" className={inputClass} defaultValue={data?.personaName || ''} placeholder="z.B. Max der Manager" />
            </div>
            <div>
              <label className={labelClass}>📅 Alter</label>
              <input type="text" className={inputClass} defaultValue={data?.alter || ''} placeholder="35-50" />
            </div>
            <div>
              <label className={labelClass}>💰 Einkommen</label>
              <input type="text" className={inputClass} defaultValue={data?.einkommen || ''} placeholder="80.000€+" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>💼 Beruf / Rolle</label>
              <input type="text" className={inputClass} defaultValue={data?.beruf || ''} placeholder="z.B. Geschäftsführer, Manager" />
            </div>
            <div>
              <label className={labelClass}>📍 Wo hält er sich auf?</label>
              <input type="text" className={inputClass} defaultValue={data?.kanaele?.join(', ') || ''} placeholder="LinkedIn, Instagram, Podcasts" />
            </div>
          </div>
          <div>
            <label className={labelClass}>😫 Größte Herausforderung - Was hält ihn nachts wach?</label>
            <textarea className={`${textareaClass} h-20`} defaultValue={data?.herausforderung || ''} placeholder="Das Problem, das er unbedingt lösen will..." />
          </div>
          <div>
            <label className={labelClass}>✨ Größter Wunsch - Was will er wirklich?</label>
            <textarea className={`${textareaClass} h-20`} defaultValue={data?.wunsch || ''} placeholder="Der Traumzustand, den er erreichen möchte..." />
          </div>
        </div>
      )
      
    case 'positionierung':
      return (
        <div className="space-y-5">
          <div>
            <label className={labelClass}>🎯 Deine Nische - Wo spielst du?</label>
            <textarea className={`${textareaClass} h-20`} defaultValue={data?.nische || ''} placeholder="z.B. Self-Mastery für männliche High Performer im DACH-Raum" />
          </div>
          <div>
            <label className={labelClass}>📝 Positioning Statement (1 Satz)</label>
            <input type="text" className={`${inputClass} text-lg`} defaultValue={data?.positionierungsStatement || ''} placeholder="[Name] ist der/die [Kategorie] für [Zielgruppe], die [Problem/Wunsch]" />
          </div>
          <div>
            <label className={labelClass}>🏆 Wettbewerber & Differenzierung</label>
            <div className="space-y-3">
              {(data?.wettbewerber || [{ name: '', wasSieMachen: '', unsereDifferenzierung: '' }]).slice(0, 3).map((w: any, idx: number) => (
                <div key={idx} className="grid grid-cols-3 gap-3 p-3 bg-slate-50 rounded-lg">
                  <input type="text" className={inputClass} defaultValue={w.name} placeholder="Wettbewerber" />
                  <input type="text" className={inputClass} defaultValue={w.wasSieMachen} placeholder="Was machen sie?" />
                  <input type="text" className={inputClass} defaultValue={w.unsereDifferenzierung} placeholder="Unsere Differenzierung" />
                </div>
              ))}
            </div>
          </div>
        </div>
      )
      
    case 'brand-identity':
      return (
        <div className="space-y-5">
          <div>
            <label className={labelClass}>🎨 Brand-Adjektive - Wie soll die Marke wirken?</label>
            <input type="text" className={inputClass} defaultValue={data?.adjektive?.join(', ') || ''} placeholder="z.B. Authentisch, Kraftvoll, Tiefgründig, Premium" />
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className={labelClass}>🎨 Primärfarbe</label>
              <div className="flex gap-2">
                <input type="color" className="h-10 w-14 rounded cursor-pointer" defaultValue={data?.farben?.primaer || '#F86A1B'} />
                <input type="text" className={inputClass} defaultValue={data?.farben?.primaer || '#F86A1B'} placeholder="#F86A1B" />
              </div>
            </div>
            <div>
              <label className={labelClass}>🎨 Sekundärfarbe</label>
              <div className="flex gap-2">
                <input type="color" className="h-10 w-14 rounded cursor-pointer" defaultValue={data?.farben?.sekundaer || '#1E293B'} />
                <input type="text" className={inputClass} defaultValue={data?.farben?.sekundaer || '#1E293B'} placeholder="#1E293B" />
              </div>
            </div>
            <div>
              <label className={labelClass}>✨ Akzentfarbe</label>
              <div className="flex gap-2">
                <input type="color" className="h-10 w-14 rounded cursor-pointer" defaultValue={data?.farben?.akzent || '#10B981'} />
                <input type="text" className={inputClass} defaultValue={data?.farben?.akzent || '#10B981'} placeholder="#10B981" />
              </div>
            </div>
          </div>
          <div>
            <label className={labelClass}>🔤 Font / Schriftart</label>
            <input type="text" className={inputClass} defaultValue={data?.font || ''} placeholder="z.B. Inter, Playfair Display" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>📝 Beispieltext VORHER</label>
              <textarea className={`${textareaClass} h-16`} defaultValue={data?.beispielTexte?.vorher || ''} placeholder="Typischer generischer Text..." />
            </div>
            <div>
              <label className={labelClass}>✨ Beispieltext NACHHER</label>
              <textarea className={`${textareaClass} h-16`} defaultValue={data?.beispielTexte?.nachher || ''} placeholder="So klingt es mit unserer Voice..." />
            </div>
          </div>
        </div>
      )
      
    case 'kernbotschaft':
      return (
        <div className="space-y-5">
          <div className="p-4 bg-gradient-to-r from-[#F86A1B] to-amber-500 rounded-xl text-white">
            <label className="block text-sm font-medium text-white/80 mb-2">💬 Hauptversprechen - Der EINE Satz</label>
            <input type="text" className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder:text-white/60 outline-none focus:bg-white/30 text-lg font-medium" defaultValue={data?.hauptversprechen || ''} placeholder="Was versprichst du deinen Kunden?" />
          </div>
          <div>
            <label className={labelClass}>🎯 Unique Value Proposition - Was macht dich einzigartig?</label>
            <textarea className={`${textareaClass} h-24`} defaultValue={data?.uvp || ''} placeholder="Warum sollte jemand bei dir kaufen und nicht bei der Konkurrenz?" />
          </div>
          <div>
            <label className={labelClass}>✅ Warum wir? (3-5 Punkte)</label>
            <textarea className={`${textareaClass} h-24`} defaultValue={data?.warumWir?.join('\n') || ''} placeholder="• Punkt 1&#10;• Punkt 2&#10;• Punkt 3" />
          </div>
          <div>
            <label className={labelClass}>🎤 Elevator Pitch (30 Sekunden)</label>
            <textarea className={`${textareaClass} h-24`} defaultValue={data?.elevatorPitch || ''} placeholder="Stell dir vor, du triffst deinen Traumkunden im Aufzug..." />
          </div>
        </div>
      )
      
    case 'vision-werte':
      return (
        <div className="space-y-5">
          <div>
            <label className={labelClass}>🔭 Vision - Wohin geht die Reise? (langfristig)</label>
            <textarea className={`${textareaClass} h-24`} defaultValue={data?.vision || ''} placeholder="Eine Welt, in der..." />
          </div>
          <div>
            <label className={labelClass}>🎯 Mission - Was tust du konkret?</label>
            <textarea className={`${textareaClass} h-20`} defaultValue={data?.mission || ''} placeholder="Wir helfen [Zielgruppe] dabei, [Ergebnis] zu erreichen durch [Methode]" />
          </div>
          <div>
            <label className={labelClass}>💎 Werte - Wofür stehst du?</label>
            <div className="space-y-2">
              {(data?.werte || [{ name: '', beschreibung: '' }, { name: '', beschreibung: '' }, { name: '', beschreibung: '' }]).slice(0, 4).map((w: any, idx: number) => (
                <div key={idx} className="grid grid-cols-3 gap-3">
                  <input type="text" className={inputClass} defaultValue={w.name} placeholder={`Wert ${idx + 1}`} />
                  <input type="text" className={`${inputClass} col-span-2`} defaultValue={w.beschreibung} placeholder="Was bedeutet das konkret?" />
                </div>
              ))}
            </div>
          </div>
          <div>
            <label className={labelClass}>🚀 Langfristiges Ziel (3-5 Jahre)</label>
            <input type="text" className={inputClass} defaultValue={data?.langfristigesZiel || ''} placeholder="z.B. Marktführer in der DACH-Region für..." />
          </div>
        </div>
      )
      
    case 'core-angebot':
      return (
        <div className="space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>📦 Angebotsname</label>
              <input type="text" className={`${inputClass} text-lg font-medium`} defaultValue={data?.name || ''} placeholder="z.B. Self-Mastery Intensive" />
            </div>
            <div>
              <label className={labelClass}>💰 Preis</label>
              <div className="flex gap-2">
                <input type="number" className={inputClass} defaultValue={data?.preis || ''} placeholder="15000" />
                <select className={`${inputClass} w-24`} defaultValue={data?.waehrung || 'EUR'}>
                  <option value="EUR">EUR</option>
                  <option value="USD">USD</option>
                  <option value="CHF">CHF</option>
                </select>
              </div>
            </div>
          </div>
          <div>
            <label className={labelClass}>📝 Kurzbeschreibung</label>
            <textarea className={`${textareaClass} h-20`} defaultValue={data?.beschreibung || ''} placeholder="Was bekommt der Kunde?" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>😫 Problem, das es löst</label>
              <textarea className={`${textareaClass} h-20`} defaultValue={data?.problem || ''} placeholder="Welches Problem löst dieses Angebot?" />
            </div>
            <div>
              <label className={labelClass}>✨ Transformation / Ergebnis</label>
              <textarea className={`${textareaClass} h-20`} defaultValue={data?.transformation || ''} placeholder="Was ist das Ergebnis?" />
            </div>
          </div>
          <div>
            <label className={labelClass}>📋 Format</label>
            <div className="flex gap-3">
              {['einzel', 'gruppe', 'selbstlern', 'hybrid'].map(format => (
                <label key={format} className="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-200 cursor-pointer hover:bg-slate-50">
                  <input type="radio" name="format" value={format} defaultChecked={data?.format === format} />
                  <span className="capitalize">{format === 'einzel' ? '1:1' : format}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      )
      
    case 'value-ladder':
      return (
        <div className="space-y-5">
          <div className="p-4 bg-slate-50 rounded-xl">
            <p className="text-sm text-slate-600 mb-3">📊 Ordne deine Angebote von günstig → teuer. Jede Stufe sollte zur nächsten führen.</p>
            <div className="space-y-3">
              {(data?.stufen || [
                { name: '', preis: 0, typ: 'freebie' },
                { name: '', preis: 0, typ: 'einstieg' },
                { name: '', preis: 0, typ: 'core' },
                { name: '', preis: 0, typ: 'premium' }
              ]).map((stufe: any, idx: number) => (
                <div key={idx} className="grid grid-cols-12 gap-3 items-center p-3 bg-white rounded-lg border border-slate-200">
                  <div className="col-span-1 text-center">
                    <span className="text-lg">{['🆓', '🎫', '⭐', '💎', '👑'][idx] || '📦'}</span>
                  </div>
                  <div className="col-span-5">
                    <input type="text" className={inputClass} defaultValue={stufe.name} placeholder={`Stufe ${idx + 1} Name`} />
                  </div>
                  <div className="col-span-3">
                    <input type="number" className={inputClass} defaultValue={stufe.preis} placeholder="Preis" />
                  </div>
                  <div className="col-span-3">
                    <select className={inputClass} defaultValue={stufe.typ}>
                      <option value="freebie">Freebie</option>
                      <option value="einstieg">Einstieg</option>
                      <option value="core">Core</option>
                      <option value="premium">Premium</option>
                      <option value="vip">VIP</option>
                    </select>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )
      
    case 'pricing':
      return (
        <div className="space-y-5">
          <div>
            <label className={labelClass}>💳 Preismodell</label>
            <div className="flex gap-3">
              {[
                { value: 'einmalig', label: 'Einmalzahlung' },
                { value: 'abo', label: 'Abo/Monatlich' },
                { value: 'raten', label: 'Ratenzahlung' },
                { value: 'hybrid', label: 'Hybrid' }
              ].map(option => (
                <label key={option.value} className="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-200 cursor-pointer hover:bg-slate-50">
                  <input type="radio" name="preismodell" value={option.value} defaultChecked={data?.preismodell === option.value} />
                  <span>{option.label}</span>
                </label>
              ))}
            </div>
          </div>
          <div>
            <label className={labelClass}>📦 Pakete</label>
            <div className="grid grid-cols-3 gap-4">
              {(data?.pakete || [
                { name: 'Basic', preis: 0, features: [], empfohlen: false },
                { name: 'Standard', preis: 0, features: [], empfohlen: true },
                { name: 'Premium', preis: 0, features: [], empfohlen: false }
              ]).map((paket: any, idx: number) => (
                <div key={idx} className={cn("p-4 rounded-xl border-2", paket.empfohlen ? "border-[#F86A1B] bg-orange-50" : "border-slate-200")}>
                  <input type="text" className={`${inputClass} font-semibold mb-2`} defaultValue={paket.name} placeholder="Paketname" />
                  <div className="flex items-center gap-1 mb-3">
                    <input type="number" className={`${inputClass} text-lg`} defaultValue={paket.preis} placeholder="0" />
                    <span className="text-slate-500">€</span>
                  </div>
                  <textarea className={`${textareaClass} h-24 text-sm`} defaultValue={paket.features?.join('\n') || ''} placeholder="• Feature 1&#10;• Feature 2&#10;• Feature 3" />
                  <label className="flex items-center gap-2 mt-2 text-sm">
                    <input type="checkbox" defaultChecked={paket.empfohlen} />
                    <span>Empfohlen</span>
                  </label>
                </div>
              ))}
            </div>
          </div>
          <div>
            <label className={labelClass}>🏦 Zahlungsanbieter</label>
            <input type="text" className={inputClass} defaultValue={data?.zahlungsanbieter || ''} placeholder="z.B. Stripe, PayPal, Überweisung" />
          </div>
        </div>
      )
      
    case 'kanaele':
      return (
        <div className="space-y-5">
          <div>
            <label className={labelClass}>📡 Aktive Kanäle (nach Priorität)</label>
            <div className="grid grid-cols-2 gap-3">
              {['LinkedIn', 'Instagram', 'YouTube', 'Podcast', 'TikTok', 'E-Mail', 'Blog', 'Paid Ads'].map((kanal, idx) => {
                const existing = data?.aktiveKanaele?.find((k: any) => k.name === kanal)
                return (
                  <label key={kanal} className={cn("flex items-center gap-3 p-3 rounded-lg border-2 cursor-pointer transition-all", existing ? "border-[#F86A1B] bg-orange-50" : "border-slate-200 hover:border-slate-300")}>
                    <input type="checkbox" defaultChecked={!!existing} className="w-5 h-5" />
                    <span className="font-medium">{kanal}</span>
                    {existing && (
                      <select className="ml-auto px-2 py-1 text-xs rounded border border-slate-200" defaultValue={existing.prioritaet}>
                        <option value={1}>Prio 1</option>
                        <option value={2}>Prio 2</option>
                        <option value={3}>Prio 3</option>
                      </select>
                    )}
                  </label>
                )
              })}
            </div>
          </div>
          <div className="p-4 bg-amber-50 rounded-xl border border-amber-200">
            <p className="text-sm text-amber-800">
              💡 <strong>Tipp:</strong> Lieber 2 Kanäle richtig gut als 5 mittelmäßig. Fokus schlägt Breite!
            </p>
          </div>
        </div>
      )
      
    case 'content-formate':
      return (
        <div className="space-y-5">
          <div>
            <label className={labelClass}>📝 Content-Formate</label>
            <div className="space-y-3">
              {(data?.formate || [
                { typ: '', kanal: '', frequenzProWoche: 0, laenge: '' },
                { typ: '', kanal: '', frequenzProWoche: 0, laenge: '' },
                { typ: '', kanal: '', frequenzProWoche: 0, laenge: '' }
              ]).map((format: any, idx: number) => (
                <div key={idx} className="grid grid-cols-4 gap-3 p-3 bg-slate-50 rounded-lg">
                  <input type="text" className={inputClass} defaultValue={format.typ} placeholder="Format (z.B. Reels)" />
                  <input type="text" className={inputClass} defaultValue={format.kanal} placeholder="Kanal" />
                  <div className="flex items-center gap-2">
                    <input type="number" className={inputClass} defaultValue={format.frequenzProWoche} placeholder="0" />
                    <span className="text-sm text-slate-500">/Woche</span>
                  </div>
                  <input type="text" className={inputClass} defaultValue={format.laenge} placeholder="Länge (z.B. 60 Sek)" />
                </div>
              ))}
            </div>
          </div>
          <div className="p-4 bg-blue-50 rounded-xl border border-blue-200">
            <p className="text-sm text-blue-800">
              💡 <strong>Konsistenz &gt; Perfektion.</strong> Wähle Formate, die du langfristig durchhalten kannst.
            </p>
          </div>
        </div>
      )
      
    case 'lead-generierung':
      return (
        <div className="space-y-5">
          <div>
            <label className={labelClass}>🧲 Lead Magnets</label>
            <div className="space-y-3">
              {(data?.leadMagnets || [{ name: '', typ: 'pdf', beschreibung: '' }]).map((lm: any, idx: number) => (
                <div key={idx} className="grid grid-cols-3 gap-3 p-3 bg-slate-50 rounded-lg">
                  <input type="text" className={inputClass} defaultValue={lm.name} placeholder="Name des Lead Magnets" />
                  <select className={inputClass} defaultValue={lm.typ}>
                    <option value="pdf">PDF / Guide</option>
                    <option value="video">Video</option>
                    <option value="minikurs">Mini-Kurs</option>
                    <option value="quiz">Quiz</option>
                    <option value="template">Template</option>
                    <option value="andere">Andere</option>
                  </select>
                  <input type="text" className={inputClass} defaultValue={lm.beschreibung} placeholder="Kurzbeschreibung" />
                </div>
              ))}
            </div>
          </div>
          <div>
            <label className={labelClass}>📊 Lead-Quellen</label>
            <input type="text" className={inputClass} defaultValue={data?.leadQuellen?.join(', ') || ''} placeholder="z.B. Podcast, Instagram, Empfehlungen, Ads" />
          </div>
          <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-200">
            <p className="text-sm text-emerald-800">
              💡 <strong>Der beste Lead Magnet</strong> löst ein kleines Problem komplett und macht Lust auf mehr.
            </p>
          </div>
        </div>
      )
      
    default:
      return <div className="p-8 text-center text-slate-500">Bereich nicht gefunden</div>
  }
}

function getTipForBereich(key: string): string {
  const tips: Record<string, string> = {
    'das-echte-business': 'Denk daran: Gym Launch dachte, er trainiert Leute. Er erkannte: Er ist im Verkaufs- und Marketing-Business!',
    'icp': 'Je genauer du deinen idealen Kunden kennst, desto besser kannst du ihn ansprechen. Sei spezifisch!',
    'positionierung': 'Du musst nicht für alle da sein. Finde deine Nische und werde dort der Beste.',
    'brand-identity': 'Deine Brand sollte sich anfühlen wie eine Person. Welche Persönlichkeit hat sie?',
    'kernbotschaft': 'Dein Hauptversprechen sollte in einem Satz klar sein. Teste es an Fremden!',
    'vision-werte': 'Werte sind nicht nur Worte - sie sollten sich in deinen Entscheidungen widerspiegeln.',
    'core-angebot': 'Ein starkes Core-Angebot löst EIN großes Problem richtig gut.',
    'value-ladder': 'Jede Stufe sollte natürlich zur nächsten führen. Denke an die Customer Journey.',
    'pricing': 'Preis kommuniziert Wert. Teste verschiedene Preispunkte!',
    'kanaele': 'Lieber 2 Kanäle richtig gut als 5 mittelmäßig.',
    'content-formate': 'Konsistenz schlägt Perfektion. Wähle Formate die du durchhalten kannst.',
    'lead-generierung': 'Der beste Lead Magnet löst ein kleines Problem und macht Lust auf mehr.'
  }
  return tips[key] || 'Nimm dir Zeit für diesen Bereich. Qualität vor Geschwindigkeit!'
}

