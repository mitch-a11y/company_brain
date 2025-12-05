'use client'

import { Header } from '@/components/layout/Header'
import { Card, CardContent } from '@/components/ui/card'
import { mockProject } from '@/lib/mock-data'
import { Rocket, Lock, ArrowRight, Bell } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export default function LaunchPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <Header 
        breadcrumbs={[
          { label: mockProject.name, href: `/${mockProject.slug}` },
          { label: 'Launch' }
        ]} 
      />
      
      <div className="flex items-center justify-center min-h-[calc(100vh-4rem)] p-8">
        <div className="text-center max-w-2xl">
          {/* Rocket Animation */}
          <div className="relative mb-8">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="h-48 w-48 rounded-full bg-gradient-to-br from-blue-500/20 to-purple-500/20 blur-3xl" />
            </div>
            <div className="relative h-32 w-32 mx-auto rounded-3xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-2xl shadow-purple-500/30">
              <Rocket className="h-16 w-16 text-white" />
            </div>
            <div className="absolute -top-2 -right-2 h-12 w-12 rounded-full bg-slate-700 flex items-center justify-center border-4 border-slate-800">
              <Lock className="h-5 w-5 text-slate-400" />
            </div>
          </div>
          
          <h1 className="text-4xl font-bold text-white mb-4">
            Launch Phase
          </h1>
          <p className="text-xl text-slate-400 mb-2">
            Coming Soon
          </p>
          <p className="text-slate-500 mb-8 max-w-md mx-auto">
            Die Launch Phase wird freigeschaltet, sobald du die Fundament Phase abgeschlossen hast. 
            Hier geht es um Go-to-Market, erste Kampagnen und Kundengewinnung.
          </p>
          
          {/* What's included */}
          <Card className="bg-slate-800/50 border-slate-700 mb-8">
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Was dich erwartet:</h3>
              <div className="grid grid-cols-2 gap-4 text-left">
                {[
                  'Go-to-Market Strategie',
                  'Erste Kampagnen',
                  'Landing Pages',
                  'Sales Funnels',
                  'Launch-Kalender',
                  'KPI Dashboard',
                  'A/B Testing',
                  'Conversion Tracking'
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-slate-300">
                    <div className="h-2 w-2 rounded-full bg-purple-500" />
                    {item}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
          
          <div className="flex items-center justify-center gap-4">
            <Link href={`/${mockProject.slug}/fundament`}>
              <Button className="gap-2 bg-gradient-to-r from-[#F86A1B] to-[#E85A0B]">
                Fundament abschließen
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Button variant="outline" className="gap-2 border-slate-600 text-slate-300 hover:bg-slate-800">
              <Bell className="h-4 w-4" />
              Benachrichtigen
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

