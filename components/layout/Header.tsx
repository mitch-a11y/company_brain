'use client'

import { Search, User, Eye, Users, ChevronDown, Check, Moon, Sun } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useState, useRef, useEffect } from 'react'
import { mockTeamMembers } from '@/lib/mock-data'
import { cn } from '@/lib/utils'
import { NotificationCenter } from '@/components/NotificationCenter'
import { useTheme } from '@/components/ThemeProvider'

interface HeaderProps {
  breadcrumbs?: { label: string; href?: string }[]
}

type ViewMode = 'team' | 'client' | 'me'

const viewModes: { value: ViewMode; label: string; icon: typeof Eye; description: string }[] = [
  { value: 'team', label: 'Team-Ansicht', icon: Users, description: 'Alle Team-Tasks anzeigen' },
  { value: 'client', label: 'Kunden-Ansicht', icon: Eye, description: 'Was der Kunde sieht' },
  { value: 'me', label: 'Meine Ansicht', icon: User, description: 'Nur meine Tasks' }
]

export function Header({ breadcrumbs = [] }: HeaderProps) {
  const [currentView, setCurrentView] = useState<ViewMode>('team')
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const { theme, toggleTheme } = useTheme()
  
  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false)
      }
    }
    
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])
  
  const currentViewConfig = viewModes.find(v => v.value === currentView)!
  const CurrentIcon = currentViewConfig.icon
  
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 px-6 backdrop-blur-sm">
      {/* Breadcrumbs */}
      <div className="flex items-center gap-2 text-sm">
        {breadcrumbs.map((crumb, index) => (
          <div key={index} className="flex items-center gap-2">
            {index > 0 && <span className="text-slate-300 dark:text-slate-600">/</span>}
            {crumb.href ? (
              <a 
                href={crumb.href} 
                className="text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                {crumb.label}
              </a>
            ) : (
              <span className="font-medium text-slate-900 dark:text-white">{crumb.label}</span>
            )}
          </div>
        ))}
      </div>
      
      {/* Right Side */}
      <div className="flex items-center gap-3">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-slate-500" />
          <input
            type="text"
            placeholder="Suchen..."
            className="h-9 w-64 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 pl-10 pr-4 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-slate-300 dark:focus:border-slate-600 focus:bg-white dark:focus:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-100 dark:focus:ring-slate-700 transition-all"
          />
        </div>
        
        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
          title={theme === 'light' ? 'Dark Mode' : 'Light Mode'}
        >
          {theme === 'light' ? (
            <Moon className="h-4 w-4 text-slate-600 dark:text-slate-400" />
          ) : (
            <Sun className="h-4 w-4 text-amber-500" />
          )}
        </button>
        
        {/* Notifications */}
        <NotificationCenter />
        
        {/* View Mode Dropdown */}
        <div className="relative" ref={dropdownRef}>
        <Button
            variant="outline"
          size="sm"
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="gap-2 min-w-[160px] justify-between dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-700"
          >
            <div className="flex items-center gap-2">
              <CurrentIcon className="h-3.5 w-3.5" />
              {currentViewConfig.label}
            </div>
            <ChevronDown className={cn(
              "h-3.5 w-3.5 transition-transform",
              isDropdownOpen && "rotate-180"
            )} />
          </Button>
          
          {/* Dropdown Menu */}
          {isDropdownOpen && (
            <div className="absolute right-0 top-full mt-2 w-64 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 shadow-lg overflow-hidden z-50">
              <div className="p-2">
                {viewModes.map(mode => {
                  const Icon = mode.icon
                  const isSelected = currentView === mode.value
                  
                  return (
                    <button
                      key={mode.value}
                      onClick={() => {
                        setCurrentView(mode.value)
                        setIsDropdownOpen(false)
                      }}
                      className={cn(
                        "w-full flex items-start gap-3 p-3 rounded-lg transition-all text-left",
                        isSelected 
                          ? "bg-amber-50 dark:bg-amber-900/30" 
                          : "hover:bg-slate-50 dark:hover:bg-slate-700"
                      )}
                    >
                      <div className={cn(
                        "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg",
                        isSelected 
                          ? "bg-amber-500 text-white" 
                          : "bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300"
                      )}>
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className={cn(
                          "font-medium",
                          isSelected ? "text-amber-700 dark:text-amber-400" : "text-slate-900 dark:text-white"
                        )}>
                          {mode.label}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                          {mode.description}
                        </p>
                      </div>
                      {isSelected && (
                        <Check className="h-4 w-4 text-amber-500 mt-0.5" />
                      )}
                    </button>
                  )
                })}
              </div>
              
              {/* Quick Team Selection for "Meine Ansicht" */}
              {currentView === 'me' && (
                <div className="border-t border-slate-100 dark:border-slate-700 p-3">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-2">Eingeloggt als:</p>
                  <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 dark:bg-slate-700 text-xs font-medium text-white">
                      M
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-900 dark:text-white">Mitch</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">Geschäftsführer</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
        
        {/* User */}
        <div className="flex items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-700 py-1.5 pl-1.5 pr-3 bg-white dark:bg-slate-800">
          <div className="flex h-7 w-7 items-center justify-center rounded-md bg-slate-900 dark:bg-[#F86A1B] text-xs font-medium text-white">
            M
          </div>
          <span className="text-sm font-medium text-slate-700 dark:text-white">Mitch</span>
        </div>
      </div>
    </header>
  )
}
