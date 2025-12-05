'use client'

import { useParams } from 'next/navigation'
import { useState, useEffect } from 'react'
import { Header } from '@/components/layout/Header'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { getProjectBySlug, projects } from '@/lib/projects-data'
import { getFundamentProgress } from '@/lib/fundament-data'
import { cn } from '@/lib/utils'
import {
  Sparkles,
  AlertTriangle,
  Target,
  TrendingUp,
  Calendar,
  ArrowRight,
  Zap,
  Flame,
  Coffee,
  Play
} from 'lucide-react'
import Link from 'next/link'

// 10 Random Genius Greetings - Oriental Style
const geniusGreetings = [
  {
    emoji: '🧞',
    greeting: 'Salaam!',
    subtext: (deadlines: number) => `${deadlines} Wünsche... ähm, Deadlines warten darauf, erfüllt zu werden. Ich hoffe du hast die Lampe gut poliert.`,
  },
  {
    emoji: '🪔',
    greeting: 'Die Lampe glüht!',
    subtext: (deadlines: number) => `${deadlines} unerledigte Aufgaben. In 1001 Nacht hättest du das locker geschafft... aber du hast nur bis Freitag.`,
  },
  {
    emoji: '✨',
    greeting: 'Dein Wunsch sei mir Befehl!',
    subtext: (deadlines: number) => `Naja, fast. ${deadlines} Deadlines kann ich nicht wegzaubern. Die musst du schon selbst erledigen.`,
  },
  {
    emoji: '🏜️',
    greeting: 'Aus den Tiefen der Wüste...',
    subtext: (deadlines: number) => `...erscheine ich mit ${deadlines} brennenden Aufgaben. Selbst Aladdin hatte weniger Stress.`,
  },
  {
    emoji: '🌙',
    greeting: 'Bei den Sternen von Agrabah!',
    subtext: (deadlines: number) => `${deadlines} Deadlines? Das ist mehr als Jafar Intrigen hatte. Aber keine Sorge, wir schaffen das.`,
  },
  {
    emoji: '💫',
    greeting: 'Abrakadabra... oh.',
    subtext: (deadlines: number) => `Der Zauberspruch für "${deadlines} Deadlines verschwinden" existiert leider nicht. Aber ich kann dir helfen.`,
  },
  {
    emoji: '🔮',
    greeting: 'Die Kristallkugel zeigt...',
    subtext: (deadlines: number) => `...${deadlines} überfällige Tasks. Ich sehe auch: Du wirst heute produktiv sein. Oder ich täusche mich. Passiert selten.`,
  },
  {
    emoji: '⚡',
    greeting: 'PHENOMENALE COSMIC POWER!',
    subtext: (deadlines: number) => `...itty bitty living space. Und ${deadlines} Deadlines. Zumindest hast du mich!`,
  },
  {
    emoji: '🪔',
    greeting: 'Tausendundeine Deadline...',
    subtext: (deadlines: number) => `Okay, es sind nur ${deadlines}. Aber es fühlt sich nach tausend an, oder? Lass uns das ändern.`,
  },
  {
    emoji: '🏺',
    greeting: 'Aus der Flasche befreit!',
    subtext: (deadlines: number) => `Nach 10.000 Jahren... okay, seit heute Morgen. ${deadlines} Aufgaben warten. Was wünscht du dir zuerst?`,
  },
]

// Special greetings for edge cases
const specialGreetings = {
  noDeadlines: {
    emoji: '👑',
    greeting: 'Mashallah!',
    subtext: 'Keine überfälligen Deadlines? Du bist der Sultan der Produktivität. Ich verbeuge mich.',
  },
  monday: {
    emoji: '😴',
    greeting: 'Montag... der Fluch der Wüste.',
    subtext: (deadlines: number) => `${deadlines} Aufgaben. Selbst ein Genie braucht erstmal Kaffee.`,
  },
  friday: {
    emoji: '🎉',
    greeting: 'Das Wochenende naht!',
    subtext: (deadlines: number) => `Nur noch ${deadlines} Tasks, dann kannst du wie ein Pascha entspannen.`,
  },
  manyDeadlines: {
    emoji: '🔥',
    greeting: 'Bei allen Geistern der Wüste!',
    subtext: (deadlines: number) => `${deadlines} brennende Deadlines. Das ist mehr Feuer als in meiner Lampe. Lass uns löschen!`,
  },
}

// Get random greeting or special one based on context
const getGreeting = (deadlines: number, hour: number) => {
  const isMonday = new Date().getDay() === 1
  const isFriday = new Date().getDay() === 5
  
  if (deadlines === 0) {
    return specialGreetings.noDeadlines
  }
  
  if (deadlines > 10) {
    return {
      ...specialGreetings.manyDeadlines,
      subtext: specialGreetings.manyDeadlines.subtext(deadlines)
    }
  }
  
  if (isMonday && hour < 12) {
    return {
      ...specialGreetings.monday,
      subtext: specialGreetings.monday.subtext(deadlines)
    }
  }
  
  if (isFriday && hour > 14) {
    return {
      ...specialGreetings.friday,
      subtext: specialGreetings.friday.subtext(deadlines)
    }
  }
  
  // Random greeting
  const randomGreeting = geniusGreetings[Math.floor(Math.random() * geniusGreetings.length)]
  return {
    ...randomGreeting,
    subtext: randomGreeting.subtext(deadlines)
  }
}

// Mock data for dashboard
const getMockStats = () => ({
  missedDeadlines: 7,
  tasksToday: 4,
  urgentTasks: 2,
  progressThisWeek: 23,
  nextMeeting: '14:00 - Weekly Sync',
  streak: 3,
})

// Full Screen Animated Desert Component
const DesertScene = ({ showCamel, showPoop }: { showCamel: boolean; showPoop: boolean }) => {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Gradient Sky */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-indigo-950 to-amber-950" />
      
      {/* Stars - Animated */}
      {[...Array(30)].map((_, i) => (
        <div 
          key={i}
          className="absolute w-1 h-1 bg-white rounded-full animate-pulse"
          style={{ 
            top: `${Math.random() * 40}%`, 
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 3}s`,
            opacity: Math.random() * 0.7 + 0.3
          }} 
        />
      ))}
      
      {/* Moon */}
      <div className="absolute top-16 right-[15%]">
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-amber-100 to-amber-200 shadow-2xl shadow-amber-200/30" />
        <div className="absolute top-2 right-2 w-4 h-4 rounded-full bg-amber-300/50" />
        <div className="absolute top-6 right-6 w-2 h-2 rounded-full bg-amber-300/30" />
      </div>
      
      {/* Far Mountains/Dunes */}
      <svg className="absolute bottom-0 left-0 right-0 h-64" viewBox="0 0 1440 256" preserveAspectRatio="none">
        <path d="M0,256 L0,180 Q180,120 360,160 T720,140 T1080,170 T1440,150 L1440,256 Z" fill="#4a3728" fillOpacity="0.4" />
      </svg>
      
      {/* Middle Dunes */}
      <svg className="absolute bottom-0 left-0 right-0 h-48" viewBox="0 0 1440 192" preserveAspectRatio="none">
        <path d="M0,192 L0,120 Q120,80 240,110 T480,90 T720,120 T960,85 T1200,115 T1440,100 L1440,192 Z" fill="#5c4433" fillOpacity="0.6" />
      </svg>
      
      {/* Front Dunes */}
      <svg className="absolute bottom-0 left-0 right-0 h-36" viewBox="0 0 1440 144" preserveAspectRatio="none">
        <path d="M0,144 L0,80 Q100,50 200,70 T400,55 T600,75 T800,50 T1000,70 T1200,60 T1440,80 L1440,144 Z" fill="#6b4f3a" fillOpacity="0.8" />
      </svg>
      
      {/* Ground */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-amber-900/90 to-amber-800/70" />
      
      {/* Pyramids */}
      <div className="absolute bottom-28 left-[15%]">
        <svg viewBox="0 0 120 80" className="w-32 h-24">
          <defs>
            <linearGradient id="pyramidGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#8b6914" />
              <stop offset="50%" stopColor="#d4a84b" />
              <stop offset="100%" stopColor="#6b4f1c" />
            </linearGradient>
          </defs>
          <path d="M60,0 L120,80 L0,80 Z" fill="url(#pyramidGrad)" opacity="0.7" />
        </svg>
      </div>
      
      <div className="absolute bottom-24 left-[28%]">
        <svg viewBox="0 0 80 60" className="w-20 h-16">
          <path d="M40,0 L80,60 L0,60 Z" fill="#7a5c28" opacity="0.5" />
        </svg>
      </div>
      
      {/* Palm Tree */}
      <div className="absolute bottom-20 right-[20%]">
        <div className="w-3 h-20 bg-gradient-to-t from-amber-900 to-amber-800 rounded-sm" />
        <div className="absolute -top-4 left-1/2 -translate-x-1/2">
          {[-45, -20, 0, 20, 45].map((angle, i) => (
            <div 
              key={i}
              className="absolute w-12 h-2 bg-gradient-to-r from-emerald-800 to-emerald-600 rounded-full origin-left"
              style={{ transform: `rotate(${angle}deg)`, top: i * 2 }}
            />
          ))}
        </div>
      </div>
      
      {/* Animated Camel */}
      {showCamel && (
        <div className="absolute bottom-16 animate-[camelWalk_6s_linear_forwards]">
          <div className="relative">
            {/* Camel Body */}
            <svg viewBox="0 0 100 60" className="w-24 h-16">
              {/* Body */}
              <ellipse cx="50" cy="35" rx="30" ry="15" fill="#8B6914" />
              {/* Hump */}
              <ellipse cx="45" cy="22" rx="12" ry="10" fill="#9A7B19" />
              {/* Head */}
              <ellipse cx="85" cy="25" rx="10" ry="8" fill="#8B6914" />
              {/* Snout */}
              <ellipse cx="95" cy="28" rx="6" ry="5" fill="#7A5C14" />
              {/* Eye */}
              <circle cx="88" cy="23" r="2" fill="#2D1F0F" />
              {/* Ear */}
              <ellipse cx="80" cy="18" rx="3" ry="5" fill="#9A7B19" />
              {/* Neck */}
              <path d="M70,30 Q75,15 85,20" stroke="#8B6914" strokeWidth="8" fill="none" />
              {/* Legs */}
              <rect x="30" y="45" width="6" height="15" rx="2" fill="#7A5C14" className="animate-[legMove_0.3s_ease-in-out_infinite]" />
              <rect x="42" y="45" width="6" height="15" rx="2" fill="#8B6914" className="animate-[legMove_0.3s_ease-in-out_infinite_0.15s]" />
              <rect x="58" y="45" width="6" height="15" rx="2" fill="#7A5C14" className="animate-[legMove_0.3s_ease-in-out_infinite]" />
              <rect x="70" y="45" width="6" height="15" rx="2" fill="#8B6914" className="animate-[legMove_0.3s_ease-in-out_infinite_0.15s]" />
              {/* Tail */}
              <path d="M20,35 Q10,40 15,50" stroke="#6B4F14" strokeWidth="3" fill="none" />
            </svg>
          </div>
        </div>
      )}
      
      {/* Poop Animation */}
      {showPoop && (
        <div className="absolute bottom-14 left-1/2 -translate-x-1/2 animate-[poopDrop_0.5s_ease-in_forwards]">
          <div className="text-4xl">💩</div>
        </div>
      )}
      
      {/* Cactus */}
      <div className="absolute bottom-20 left-[8%]">
        <div className="relative">
          <div className="w-4 h-16 bg-gradient-to-r from-green-800 to-green-600 rounded-full" />
          <div className="absolute top-4 -left-4 w-8 h-3 bg-gradient-to-r from-green-700 to-green-600 rounded-full rotate-45" />
          <div className="absolute top-8 -right-3 w-6 h-3 bg-gradient-to-r from-green-700 to-green-600 rounded-full -rotate-45" />
        </div>
      </div>
      
      {/* Another Cactus */}
      <div className="absolute bottom-18 right-[35%]">
        <div className="relative">
          <div className="w-3 h-12 bg-gradient-to-r from-green-900 to-green-700 rounded-full" />
          <div className="absolute top-3 -right-3 w-6 h-2.5 bg-gradient-to-r from-green-800 to-green-700 rounded-full -rotate-30" />
        </div>
      </div>
    </div>
  )
}

export default function GeniusPage() {
  const params = useParams()
  const projectSlug = params.projectSlug as string
  const project = getProjectBySlug(projectSlug) || projects[0]
  const progress = getFundamentProgress(project.id)
  
  const [showWelcome, setShowWelcome] = useState(true)
  const [showDesertScreen, setShowDesertScreen] = useState(false)
  const [desertStep, setDesertStep] = useState(0)
  const [greeting, setGreeting] = useState<{ emoji: string; greeting: string; subtext: string } | null>(null)
  
  const stats = getMockStats()
  const hour = new Date().getHours()
  
  // Set greeting on mount (client-side only for randomness)
  useEffect(() => {
    setGreeting(getGreeting(stats.missedDeadlines, hour))
  }, [])
  
  const [showCamel, setShowCamel] = useState(false)
  const [showPoop, setShowPoop] = useState(false)
  
  // Handle "No" button click
  const handleNo = () => {
    setShowDesertScreen(true)
    setDesertStep(0)
    setShowCamel(false)
    setShowPoop(false)
    
    // Step 1: Show text
    setTimeout(() => setDesertStep(1), 500)
    // Step 2: Camel enters
    setTimeout(() => setShowCamel(true), 1500)
    // Step 3: Camel poops at center
    setTimeout(() => setShowPoop(true), 5000)
    // Step 4: Show continue button
    setTimeout(() => setDesertStep(2), 6000)
  }
  
  // Handle continue from desert screen
  const handleContinue = () => {
    setShowDesertScreen(false)
    setShowWelcome(false)
  }
  
  // Handle "Yes" button click
  const handleYes = () => {
    setShowWelcome(false)
  }
  
  // Desert Screen Easter Egg - Full Experience
  if (showDesertScreen) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden">
        <DesertScene showCamel={showCamel} showPoop={showPoop} />
        
        <div className="relative z-10 text-center max-w-lg px-8">
          {desertStep >= 1 && !showPoop && (
            <div className={cn("transition-all duration-1000", desertStep >= 1 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4")}>
              <div className="text-6xl mb-6 animate-bounce">🏺</div>
              <p className="text-amber-100 text-2xl font-light leading-relaxed mb-2 drop-shadow-lg" style={{ fontFamily: 'serif' }}>
                In der Weite der Wüste...
              </p>
              <p className="text-amber-200/80 text-lg font-light drop-shadow-lg" style={{ fontFamily: 'serif' }}>
                ...liegen die Träume derer, die "Nein" sagten.
              </p>
              {showCamel && !showPoop && (
                <p className="text-amber-300/60 text-sm mt-6 animate-pulse">
                  🐫 Oh, da kommt jemand...
                </p>
              )}
            </div>
          )}
          
          {/* After Poop - New Message */}
          {showPoop && (
            <div className="animate-[fadeIn_0.5s_ease-in_forwards]">
              <div className="text-6xl mb-4">💩</div>
              <p className="text-amber-100 text-2xl font-bold leading-relaxed mb-2 drop-shadow-lg">
                Naja, "Nein" ist auch nur...
              </p>
              <p className="text-amber-200 text-xl font-light drop-shadow-lg" style={{ fontFamily: 'serif' }}>
                ...Dünger für die besten Ideen.
              </p>
              <p className="text-amber-400/70 text-sm mt-4">
                🌱 Aus jedem Mist kann etwas wachsen!
              </p>
            </div>
          )}
          
          {desertStep >= 2 && (
            <div className={cn("mt-10 transition-all duration-700", desertStep >= 2 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4")}>
              <Button 
                onClick={handleContinue}
                className="bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 text-white px-10 py-4 text-lg rounded-full shadow-lg shadow-amber-500/30 hover:shadow-amber-500/50 transition-all hover:scale-105"
              >
                <Play className="h-5 w-5 mr-2" />
                Okay okay, ich mach ja schon!
              </Button>
            </div>
          )}
        </div>
        
        {/* Subtle hint */}
        <div className="absolute bottom-4 left-0 right-0 text-center">
          <p className="text-amber-200/30 text-xs">
            🪔 Keine Sorge, war nur Spaß...
          </p>
        </div>
      </div>
    )
  }
  
  if (!greeting) return null
  
  return (
    <div className="min-h-screen bg-slate-950">
      <Header breadcrumbs={[{ label: project.name, href: `/${project.slug}` }, { label: 'Genius' }]} />
      
      {showWelcome ? (
        /* ═══════════════ WELCOME SCREEN ═══════════════ */
        <div className="flex items-center justify-center min-h-[calc(100vh-60px)] p-4">
          <div className="max-w-xl w-full">
            {/* Genie Lamp Animation */}
            <div className="relative mb-10">
              <div className="absolute inset-0 bg-gradient-to-t from-amber-500/20 via-orange-500/10 to-transparent blur-3xl rounded-full" />
              <div className="relative flex justify-center">
                <div className="relative">
                  {/* Lamp */}
                  <div className="text-8xl animate-bounce" style={{ animationDuration: '3s' }}>
                    🪔
                  </div>
                  {/* Sparkles */}
                  <div className="absolute -top-6 -right-6 text-3xl animate-pulse">✨</div>
                  <div className="absolute -top-4 -left-6 text-2xl animate-pulse" style={{ animationDelay: '0.5s' }}>✨</div>
                  <div className="absolute top-2 right-2 text-xl animate-pulse" style={{ animationDelay: '1s' }}>💫</div>
                  {/* Smoke effect */}
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 text-4xl opacity-60 animate-pulse" style={{ animationDelay: '0.3s' }}>
                    🧞
                  </div>
                </div>
              </div>
            </div>
            
            {/* Greeting */}
            <div className="text-center mb-10">
              <div className="text-6xl mb-5">{greeting.emoji}</div>
              <h1 className="text-4xl font-bold text-white mb-4 leading-tight" style={{ fontFamily: 'serif' }}>
                {greeting.greeting}
              </h1>
              <p className="text-xl text-slate-300 leading-relaxed max-w-md mx-auto">
                {greeting.subtext}
              </p>
            </div>
            
            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-4 mb-10">
              <div className="bg-slate-900/80 border border-slate-700/50 rounded-2xl p-5 text-center backdrop-blur-sm">
                <div className="text-3xl font-bold text-red-400 mb-1">{stats.missedDeadlines}</div>
                <div className="text-sm text-slate-400">Überfällig</div>
              </div>
              <div className="bg-slate-900/80 border border-slate-700/50 rounded-2xl p-5 text-center backdrop-blur-sm">
                <div className="text-3xl font-bold text-amber-400 mb-1">{stats.tasksToday}</div>
                <div className="text-sm text-slate-400">Heute</div>
              </div>
              <div className="bg-slate-900/80 border border-slate-700/50 rounded-2xl p-5 text-center backdrop-blur-sm">
                <div className="text-3xl font-bold text-emerald-400 mb-1">{stats.streak}<span className="text-xl">🔥</span></div>
                <div className="text-sm text-slate-400">Tage Streak</div>
              </div>
            </div>
            
            {/* CTA */}
            <div className="text-center mb-6">
              <p className="text-white text-xl mb-8 font-light">
                Sollen wir deine Wünsche erfüllen?
              </p>
              
              <div className="flex gap-4 justify-center">
                <Button 
                  onClick={handleYes}
                  className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-white px-10 py-4 text-lg rounded-full shadow-lg shadow-orange-500/30 transition-all hover:shadow-orange-500/50 hover:scale-105"
                >
                  <Zap className="h-5 w-5 mr-2" />
                  Let's go!
                </Button>
                <Button 
                  onClick={handleNo}
                  variant="outline"
                  className="border-slate-600 text-slate-300 hover:bg-slate-800 hover:text-white hover:border-slate-500 px-10 py-4 text-lg rounded-full transition-all"
                >
                  Nein
                </Button>
              </div>
            </div>
            
            {/* Hint */}
            <p className="text-center text-sm text-slate-500 mt-10">
              🪔 Tipp: Du hast heute noch 3 Wünsche frei. Verschwende sie nicht.
            </p>
          </div>
        </div>
      ) : (
        /* ═══════════════ GENIUS DASHBOARD ═══════════════ */
        <div className="p-6 max-w-6xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-3xl shadow-lg shadow-orange-500/30">
                🧞
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">Deine Wünsche, Meister</h1>
                <p className="text-sm text-slate-400">Was soll ich heute für dich erledigen?</p>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-slate-900/50 border border-slate-700/50 rounded-full px-4 py-2">
              <span className="text-sm text-slate-400">Streak:</span>
              <span className="text-xl font-bold text-amber-400">{stats.streak}🔥</span>
            </div>
          </div>
          
          {/* Priority Alert */}
          {stats.urgentTasks > 0 && (
            <Card className="bg-gradient-to-r from-red-500/10 to-orange-500/10 border-red-500/30 p-5 mb-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-red-500/20 rounded-xl">
                  <AlertTriangle className="h-6 w-6 text-red-400" />
                </div>
                <div className="flex-1">
                  <p className="text-base font-medium text-red-300">
                    {stats.urgentTasks} dringende Wünsche brauchen deine Aufmerksamkeit
                  </p>
                  <p className="text-sm text-red-400/70">
                    Selbst ein Genie kann nur so viel aufschieben...
                  </p>
                </div>
                <Link href={`/${project.slug}/tasks`}>
                  <Button size="sm" className="bg-red-500 hover:bg-red-600 text-white rounded-full px-6">
                    Jetzt löschen 🔥
                  </Button>
                </Link>
              </div>
            </Card>
          )}
          
          {/* Main Grid */}
          <div className="grid grid-cols-3 gap-5 mb-6">
            {/* Today's Focus */}
            <Card className="bg-slate-900/50 border-slate-800 p-6 col-span-2 backdrop-blur-sm">
              <div className="flex items-center gap-2 mb-5">
                <Target className="h-5 w-5 text-amber-500" />
                <h2 className="font-semibold text-white text-lg">Deine Aufgaben heute</h2>
              </div>
              <div className="space-y-3">
                {[
                  { title: 'ICP Interview vorbereiten', time: '60 min', priority: 'high', category: 'Strategie' },
                  { title: 'Landing Page Feedback geben', time: '30 min', priority: 'medium', category: 'Marketing' },
                  { title: 'Sales Skript überarbeiten', time: '45 min', priority: 'high', category: 'Sales' },
                ].map((task, i) => (
                  <div key={i} className="flex items-center gap-4 p-4 rounded-xl bg-slate-800/50 hover:bg-slate-800 transition-colors cursor-pointer group">
                    <div className={cn(
                      "h-4 w-4 rounded-full",
                      task.priority === 'high' ? 'bg-red-500 shadow-lg shadow-red-500/50' : 'bg-amber-500 shadow-lg shadow-amber-500/50'
                    )} />
                    <div className="flex-1">
                      <p className="text-base text-white group-hover:text-amber-400 transition-colors">{task.title}</p>
                      <p className="text-sm text-slate-500">{task.category} • {task.time}</p>
                    </div>
                    <ArrowRight className="h-5 w-5 text-slate-600 group-hover:text-amber-400 transition-colors" />
                  </div>
                ))}
              </div>
              <Link href={`/${project.slug}/tasks`}>
                <Button variant="ghost" className="w-full mt-4 text-slate-400 hover:text-white rounded-full">
                  Alle Wünsche anzeigen ✨
                </Button>
              </Link>
            </Card>
            
            {/* Progress */}
            <Card className="bg-slate-900/50 border-slate-800 p-6 backdrop-blur-sm">
              <div className="flex items-center gap-2 mb-5">
                <TrendingUp className="h-5 w-5 text-emerald-500" />
                <h2 className="font-semibold text-white text-lg">Fortschritt</h2>
              </div>
              
              <div className="text-center mb-5">
                <div className="relative inline-flex">
                  <svg className="w-28 h-28 transform -rotate-90">
                    <circle cx="56" cy="56" r="48" stroke="#1e293b" strokeWidth="10" fill="none" />
                    <circle 
                      cx="56" cy="56" r="48" 
                      stroke="url(#gradient)" 
                      strokeWidth="10" 
                      fill="none"
                      strokeDasharray={`${progress.percentage * 3.02} 302`}
                      strokeLinecap="round"
                    />
                    <defs>
                      <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#f59e0b" />
                        <stop offset="100%" stopColor="#f97316" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-3xl font-bold text-white">{progress.percentage}%</span>
                  </div>
                </div>
                <p className="text-sm text-slate-400 mt-3">Fundament</p>
              </div>
              
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-400">Diese Woche</span>
                  <span className="text-emerald-400 font-medium">+{stats.progressThisWeek}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Nächster Meilenstein</span>
                  <span className="text-white font-medium">ICP fertig</span>
                </div>
              </div>
            </Card>
          </div>
          
          {/* Quick Actions */}
          <div className="grid grid-cols-4 gap-4">
            <Link href={`/${project.slug}/wochenplan`}>
              <Card className="bg-slate-900/50 border-slate-800 p-5 hover:border-amber-500/50 transition-all cursor-pointer group backdrop-blur-sm">
                <Calendar className="h-7 w-7 text-slate-400 group-hover:text-amber-400 mb-3 transition-colors" />
                <p className="text-base font-medium text-white">Wochenplan</p>
                <p className="text-sm text-slate-500">Nächster Call: {stats.nextMeeting}</p>
              </Card>
            </Link>
            <Link href={`/${project.slug}/fundament`}>
              <Card className="bg-slate-900/50 border-slate-800 p-5 hover:border-amber-500/50 transition-all cursor-pointer group backdrop-blur-sm">
                <Sparkles className="h-7 w-7 text-slate-400 group-hover:text-amber-400 mb-3 transition-colors" />
                <p className="text-base font-medium text-white">Fundament</p>
                <p className="text-sm text-slate-500">{progress.completed}/{progress.total} Bereiche</p>
              </Card>
            </Link>
            <Link href={`/${project.slug}/import`}>
              <Card className="bg-slate-900/50 border-slate-800 p-5 hover:border-amber-500/50 transition-all cursor-pointer group backdrop-blur-sm">
                <Coffee className="h-7 w-7 text-slate-400 group-hover:text-amber-400 mb-3 transition-colors" />
                <p className="text-base font-medium text-white">Import</p>
                <p className="text-sm text-slate-500">Calls, Notizen, Docs</p>
              </Card>
            </Link>
            <Link href={`/${project.slug}/notizen`}>
              <Card className="bg-slate-900/50 border-slate-800 p-5 hover:border-amber-500/50 transition-all cursor-pointer group backdrop-blur-sm">
                <Flame className="h-7 w-7 text-slate-400 group-hover:text-amber-400 mb-3 transition-colors" />
                <p className="text-base font-medium text-white">Notizen</p>
                <p className="text-sm text-slate-500">3 neue Insights</p>
              </Card>
            </Link>
          </div>
          
          {/* Genius Tip */}
          <div className="mt-6 p-5 bg-gradient-to-r from-amber-500/10 via-orange-500/10 to-amber-500/10 border border-amber-500/20 rounded-2xl">
            <div className="flex items-start gap-4">
              <span className="text-3xl">🧞</span>
              <div>
                <p className="text-base text-amber-200 font-medium">Weisheit des Genies</p>
                <p className="text-base text-slate-300 mt-2 leading-relaxed">
                  "Dein ICP ist zu 60% fertig. Wenn du heute noch die Pain Points ergänzt, 
                  bist du bereit für die Positionierung. Ich hab schon mal alles vorbereitet – du musst nur noch denken."
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
