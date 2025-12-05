'use client'

import { useState, useRef, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { Send, X, Sparkles, Lightbulb, Star } from 'lucide-react'

interface GeniusHelperProps {
  context: string
  tip?: string
  className?: string
}

// Context-based tips
const contextTips: Record<string, string> = {
  tasks: "Fokussiere dich auf die Tasks mit der höchsten Priorität. Der Rest kann warten.",
  wochenplan: "Plane Deep Work in die Morgenstunden – da bist du am produktivsten.",
  fundament: "Arbeite die Bereiche der Reihe nach ab. Das Fundament braucht Struktur.",
  icp: "Je genauer dein ICP, desto einfacher wird alles andere. Nimm dir Zeit hier.",
  positionierung: "Was macht dich einzigartig? Das ist dein Goldschatz.",
  'brand-identity': "Konsistenz ist wichtiger als Perfektion. Wähle und bleib dabei.",
  kernbotschaft: "Wenn du es nicht in einem Satz sagen kannst, verstehst du es noch nicht.",
  'vision-werte': "Werte sind kein Poster an der Wand. Sie zeigen sich in Entscheidungen.",
  'core-angebot': "Ein gutes Angebot löst EIN Problem richtig gut.",
  'value-ladder': "Jede Stufe sollte Lust auf die nächste machen.",
  pricing: "Preis = Wert, nicht Kosten. Was ist die Transformation wert?",
  kanaele: "Besser ein Kanal richtig als fünf halbherzig.",
  'content-formate': "Qualität > Quantität. Immer.",
  'lead-generierung': "Gib erst Wert, dann frag nach der E-Mail.",
  import: "Je mehr Context ich habe, desto besser kann ich helfen.",
  notizen: "Auch wirre Gedanken können Gold sein. Schreib alles auf.",
  vault: "Alles Fertige an einem Ort. Nie wieder in Google Drive suchen.",
  roadmap: "Der große Plan braucht Struktur. Meilenstein für Meilenstein.",
  default: "Konzentriere dich auf das Wichtigste. Der Rest ergibt sich.",
}

// Genie responses based on context and wish type
const getGenieResponse = (wish: string, context: string): { response: string; emoji: string }[] => {
  const wishLower = wish.toLowerCase()
  
  if (wishLower.includes('hilf') || wishLower.includes('help') || wishLower.includes('unterstütz')) {
    return [
      { response: `Natürlich! Bei "${context}" empfehle ich dir: Fang mit dem Wichtigsten an, nicht dem Dringendsten. Was bringt dich langfristig weiter?`, emoji: '✨' },
      { response: `Ich bin da! Hier ein Geheimnis: Die besten Ergebnisse entstehen, wenn du eine Sache richtig machst, statt zehn halbherzig.`, emoji: '🪔' },
      { response: `Dein Wunsch ist mir Befehl! Tipp: Setz dir einen Timer für 25 Minuten und arbeite fokussiert. Dann Pause. Repeat.`, emoji: '⏰' },
    ]
  }
  
  if (wishLower.includes('zeit') || wishLower.includes('schnell') || wishLower.includes('fertig')) {
    return [
      { response: `Zeit ist wie Sand in der Wüste – sie rinnt durch die Finger. Aber: Fokus macht schnell. Was ist das EINE, das jetzt zählt?`, emoji: '⏳' },
      { response: `Ah, der klassische "Ich brauch mehr Zeit"-Wunsch. Plot twist: Du brauchst weniger Ablenkung. Was kannst du streichen?`, emoji: '🎯' },
      { response: `Selbst Aladdin brauchte Zeit für seine Wünsche. Aber hier ein Trick: Mach die wichtigste Aufgabe ZUERST. Bevor der Tag dich überholt.`, emoji: '🌅' },
    ]
  }
  
  if (wishLower.includes('idee') || wishLower.includes('inspiration') || wishLower.includes('kreativ')) {
    return [
      { response: `Ideen sind wie Geister – sie kommen wenn du sie nicht erwartest. Geh spazieren, dusch heiß, oder mach was komplett anderes.`, emoji: '💡' },
      { response: `Die besten Ideen kommen aus der Kombination von Bestehendem. Was haben erfolgreiche Wettbewerber gemacht? Stiehl wie ein Künstler.`, emoji: '🎨' },
      { response: `Frag dich: Was würde mein Kunde um 3 Uhr nachts googlen? Da liegt deine Idee.`, emoji: '🔮' },
    ]
  }
  
  if (wishLower.includes('geld') || wishLower.includes('umsatz') || wishLower.includes('verkauf') || wishLower.includes('kunde')) {
    return [
      { response: `Geld folgt Wert. Frag nicht "Wie verkaufe ich mehr?" sondern "Wie helfe ich mehr?". Der Rest kommt.`, emoji: '💰' },
      { response: `Der schnellste Weg zu mehr Umsatz? Bestehende Kunden besser bedienen. Upsell schlägt Neukunde.`, emoji: '📈' },
      { response: `Ein Wunsch nach Gold! Klassiker. Hier die Wahrheit: Löse ein echtes Problem, und die Kunden kommen.`, emoji: '🏆' },
    ]
  }
  
  if (wishLower.includes('stress') || wishLower.includes('überfordert') || wishLower.includes('viel') || wishLower.includes('chaos')) {
    return [
      { response: `Atme. Selbst in der Wüste gibt es Oasen. Schreib ALLES auf, was dich stresst. Dann: Was davon ist in 5 Jahren noch wichtig?`, emoji: '🧘' },
      { response: `Chaos ist nur Ordnung, die du noch nicht verstehst. Sortiere nach: Muss heute / Diese Woche / Irgendwann / Nie.`, emoji: '📋' },
      { response: `Fun Fact: Ich war 10.000 Jahre in einer Lampe. Das war Stress. Das hier? Das schaffst du. Ein Task nach dem anderen.`, emoji: '💪' },
    ]
  }
  
  return [
    { response: `Interessanter Wunsch! Mach den ersten Schritt, auch wenn er klein ist. Bewegung schlägt Perfektion.`, emoji: '🚀' },
    { response: `Hmm, lass mich in meiner Kristallkugel schauen... Du weißt eigentlich schon, was zu tun ist. Tu es. Jetzt.`, emoji: '🔮' },
    { response: `Ein weiser Wunsch! Die Antwort liegt oft nicht im Mehr-Tun, sondern im Richtig-Tun. Was kannst du weglassen?`, emoji: '✨' },
  ]
}

// Motivational CTAs
const motivationalCTAs = [
  "Also los – lass uns die nächste Prio angehen! 🚀",
  "Auf geht's! Die Deadlines warten nicht. ⚡",
  "Yalla! Zeit für Taten, nicht Träume. 🌟",
  "Los, zeig der To-Do-Liste wer der Boss ist! 💪",
  "Die Lampe glüht – und du auch gleich! 🪔",
  "Bismillah, let's do this! ✨",
  "Dein Wunsch wartet darauf, wahr zu werden! 🎯",
]

const getRandomCTA = () => motivationalCTAs[Math.floor(Math.random() * motivationalCTAs.length)]

export function GeniusHelper({ context, tip, className }: GeniusHelperProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [showWishInput, setShowWishInput] = useState(false)
  const [wish, setWish] = useState('')
  const [response, setResponse] = useState<{ response: string; emoji: string } | null>(null)
  const [isThinking, setIsThinking] = useState(false)
  const [motivationalCTA, setMotivationalCTA] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  
  const currentTip = tip || contextTips[context] || contextTips.default
  
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false)
        setShowWishInput(false)
        setResponse(null)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])
  
  useEffect(() => {
    if (showWishInput && inputRef.current) {
      inputRef.current.focus()
    }
  }, [showWishInput])
  
  const handleRubLamp = () => {
    setShowWishInput(true)
    setResponse(null)
  }
  
  const handleSubmitWish = () => {
    if (!wish.trim()) return
    setIsThinking(true)
    setTimeout(() => {
      const responses = getGenieResponse(wish, context)
      const randomResponse = responses[Math.floor(Math.random() * responses.length)]
      setResponse(randomResponse)
      setMotivationalCTA(getRandomCTA())
      setIsThinking(false)
      setWish('')
    }, 1500)
  }
  
  return (
    <div ref={containerRef} className={cn("relative inline-block", className)}>
      {/* Genius Button - Premium Design */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "group relative h-16 w-16 rounded-2xl flex items-center justify-center transition-all duration-300",
          "bg-gradient-to-br from-amber-400 via-orange-500 to-amber-600",
          "shadow-[0_0_30px_rgba(251,146,60,0.5)]",
          "hover:shadow-[0_0_50px_rgba(251,146,60,0.7)] hover:scale-110",
          isOpen && "scale-110 shadow-[0_0_50px_rgba(251,146,60,0.7)]"
        )}
        title="Genius"
      >
        {/* Animated glow ring */}
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 opacity-0 group-hover:opacity-100 animate-pulse" />
        
        {/* Sparkle effects */}
        <Star className="absolute -top-1 -right-1 h-3 w-3 text-yellow-300 animate-pulse opacity-80" />
        <Star className="absolute -bottom-0.5 -left-0.5 h-2 w-2 text-amber-300 animate-pulse opacity-60" style={{ animationDelay: '0.5s' }} />
        
        <span className="relative text-4xl drop-shadow-lg">🧞</span>
      </button>
      
      {/* Popup - Premium Oriental Design */}
      {isOpen && (
        <div className="absolute bottom-full right-0 mb-4 w-[380px] overflow-hidden rounded-3xl shadow-2xl shadow-black/60 z-[9999]">
          {/* Ornate border */}
          <div className="absolute inset-0 bg-gradient-to-br from-amber-500/30 via-orange-600/20 to-amber-500/30 rounded-3xl" />
          
          {/* Main container */}
          <div className="relative bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 m-[1px] rounded-3xl">
            {/* Header with ornate design */}
            <div className="relative overflow-hidden">
              {/* Background pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute inset-0" style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23fbbf24' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                }} />
              </div>
              
              <div className="relative px-5 py-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="absolute inset-0 bg-amber-500/30 rounded-full blur-md" />
                    <span className="relative text-3xl">🧞</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-lg">Genius</h3>
                    <p className="text-amber-400/80 text-xs">Dein magischer Helfer</p>
                  </div>
                </div>
                <button 
                  onClick={() => setIsOpen(false)} 
                  className="p-2 hover:bg-white/10 rounded-xl transition-colors"
                >
                  <X className="h-4 w-4 text-slate-400" />
                </button>
              </div>
              
              {/* Decorative line */}
              <div className="h-px bg-gradient-to-r from-transparent via-amber-500/50 to-transparent" />
            </div>
            
            {/* Content */}
            <div className="p-5">
              {!showWishInput && !response && (
                <div className="space-y-4">
                  {/* Tip Card */}
                  <div className="relative p-4 rounded-2xl bg-gradient-to-br from-amber-500/10 to-orange-500/5 border border-amber-500/20">
                    <div className="absolute top-3 right-3">
                      <Lightbulb className="h-4 w-4 text-amber-500/50" />
                    </div>
                    <p className="text-sm text-slate-300 leading-relaxed pr-6">{currentTip}</p>
                  </div>
                  
                  {/* Rub Lamp Button */}
                  <button
                    onClick={handleRubLamp}
                    className="w-full group relative overflow-hidden rounded-2xl p-4 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 transition-all duration-300 shadow-lg shadow-amber-500/25 hover:shadow-amber-500/40"
                  >
                    {/* Shimmer effect */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                    </div>
                    
                    <div className="relative flex items-center justify-center gap-2 text-white font-semibold">
                      <Sparkles className="h-5 w-5" />
                      <span>Lampe reiben</span>
                      <span className="text-lg">✨</span>
                    </div>
                  </button>
                </div>
              )}
              
              {showWishInput && !response && (
                <div className="space-y-4">
                  <p className="text-sm text-amber-400/80 font-medium">Was wünschst du dir?</p>
                  
                  <div className="relative">
                    <input
                      ref={inputRef}
                      type="text"
                      value={wish}
                      onChange={e => setWish(e.target.value)}
                      onKeyDown={e => e.key === 'Enter' && handleSubmitWish()}
                      placeholder="z.B. Ich brauche mehr Zeit..."
                      className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700/50 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500/50 transition-all"
                      disabled={isThinking}
                    />
                    <button
                      onClick={handleSubmitWish}
                      disabled={!wish.trim() || isThinking}
                      className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 disabled:opacity-50 disabled:hover:from-amber-500 disabled:hover:to-orange-500 rounded-lg transition-all"
                    >
                      {isThinking ? (
                        <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      ) : (
                        <Send className="h-4 w-4 text-white" />
                      )}
                    </button>
                  </div>
                  
                  {isThinking && (
                    <div className="flex items-center gap-2 text-amber-400 animate-pulse">
                      <span className="text-lg">🔮</span>
                      <span className="text-sm">Der Genie schaut in die Kristallkugel...</span>
                    </div>
                  )}
                </div>
              )}
              
              {response && (
                <div className="space-y-4">
                  {/* Response */}
                  <div className="flex items-start gap-4">
                    <div className="relative flex-shrink-0">
                      <div className="absolute inset-0 bg-amber-500/20 rounded-full blur-lg" />
                      <span className="relative text-4xl">{response.emoji}</span>
                    </div>
                    <p className="text-slate-200 leading-relaxed pt-1">{response.response}</p>
                  </div>
                  
                  {/* Motivational CTA */}
                  <div className="relative overflow-hidden rounded-xl bg-gradient-to-r from-amber-500/15 to-orange-500/15 border border-amber-500/30 p-4">
                    <div className="absolute top-0 right-0 w-20 h-20 bg-amber-500/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
                    <p className="relative text-amber-200 font-medium text-center">{motivationalCTA}</p>
                  </div>
                  
                  {/* Action Buttons */}
                  <div className="flex gap-3">
                    <button
                      onClick={() => { setResponse(null); setShowWishInput(true); setMotivationalCTA('') }}
                      className="flex-1 py-3 px-4 rounded-xl border border-amber-500/30 text-amber-400 hover:bg-amber-500/10 transition-all flex items-center justify-center gap-2 font-medium"
                    >
                      <span>🪔</span>
                      <span>Noch ein Wunsch</span>
                    </button>
                    <button
                      onClick={() => { setIsOpen(false); setShowWishInput(false); setResponse(null); setMotivationalCTA('') }}
                      className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-white font-semibold shadow-lg shadow-amber-500/25 transition-all flex items-center justify-center gap-2"
                    >
                      <span>Let's go!</span>
                      <span>🚀</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
            
            {/* Footer decoration */}
            <div className="h-1 bg-gradient-to-r from-amber-500/0 via-amber-500/50 to-amber-500/0" />
          </div>
        </div>
      )}
    </div>
  )
}

// Floating version with portal
export function GeniusFloatingHelper({ context, className }: { context: string; className?: string }) {
  const [mounted, setMounted] = useState(false)
  
  useEffect(() => {
    setMounted(true)
  }, [])
  
  if (!mounted) return null
  
  return createPortal(
    <div className={cn("fixed bottom-6 right-6 z-[9999]", className)}>
      <GeniusHelper context={context} />
    </div>,
    document.body
  )
}
