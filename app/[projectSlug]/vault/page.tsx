'use client'

import { useParams } from 'next/navigation'
import { useState } from 'react'
import { Header } from '@/components/layout/Header'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { getProjectBySlug, projects } from '@/lib/projects-data'
import { cn } from '@/lib/utils'
import {
  Search,
  Plus,
  Filter,
  Grid3X3,
  List,
  ExternalLink,
  FileText,
  Image,
  Video,
  Link2,
  File,
  Folder,
  FolderOpen,
  ChevronRight,
  ChevronDown,
  MoreVertical,
  Download,
  Copy,
  Trash2,
  Edit3,
  Eye,
  Calendar,
  User,
  Tag,
  X,
  Upload,
  Globe,
  Figma,
  Table,
  Presentation,
  Mail,
  Sparkles,
  CheckCircle2,
  Clock,
  Layers,
  Rocket,
  TrendingUp,
  Archive
} from 'lucide-react'
import Link from 'next/link'
import { GeniusFloatingHelper } from '@/components/GeniusHelper'

// Asset Types
type AssetType = 'document' | 'design' | 'video' | 'image' | 'spreadsheet' | 'presentation' | 'link' | 'email' | 'other'
type AssetSource = 'in-app' | 'google-docs' | 'google-sheets' | 'google-slides' | 'figma' | 'notion' | 'youtube' | 'vimeo' | 'upload' | 'link'
type AssetPhase = 'fundament' | 'launch' | 'scale'
type AssetStatus = 'draft' | 'review' | 'approved' | 'archived'

interface VaultAsset {
  id: string
  title: string
  description?: string
  type: AssetType
  source: AssetSource
  phase: AssetPhase
  category: string // e.g., 'icp', 'brand-identity', 'landing-page'
  url?: string
  thumbnail?: string
  createdAt: string
  updatedAt: string
  createdBy: string
  status: AssetStatus
  tags: string[]
  linkedTaskId?: string
  linkedFundamentBereich?: string
  fileSize?: string
}

// Type configurations
const typeConfig: Record<AssetType, { icon: React.ComponentType<{ className?: string }>; label: string; color: string }> = {
  document: { icon: FileText, label: 'Dokument', color: 'text-blue-400 bg-blue-500/20' },
  design: { icon: Figma, label: 'Design', color: 'text-purple-400 bg-purple-500/20' },
  video: { icon: Video, label: 'Video', color: 'text-red-400 bg-red-500/20' },
  image: { icon: Image, label: 'Bild', color: 'text-emerald-400 bg-emerald-500/20' },
  spreadsheet: { icon: Table, label: 'Tabelle', color: 'text-green-400 bg-green-500/20' },
  presentation: { icon: Presentation, label: 'Präsentation', color: 'text-amber-400 bg-amber-500/20' },
  link: { icon: Link2, label: 'Link', color: 'text-cyan-400 bg-cyan-500/20' },
  email: { icon: Mail, label: 'E-Mail', color: 'text-pink-400 bg-pink-500/20' },
  other: { icon: File, label: 'Sonstiges', color: 'text-slate-400 bg-slate-500/20' },
}

const sourceConfig: Record<AssetSource, { icon: React.ComponentType<{ className?: string }>; label: string; color: string }> = {
  'in-app': { icon: Sparkles, label: 'In-App', color: 'text-amber-400' },
  'google-docs': { icon: FileText, label: 'Google Docs', color: 'text-blue-400' },
  'google-sheets': { icon: Table, label: 'Google Sheets', color: 'text-green-400' },
  'google-slides': { icon: Presentation, label: 'Google Slides', color: 'text-yellow-400' },
  'figma': { icon: Figma, label: 'Figma', color: 'text-purple-400' },
  'notion': { icon: FileText, label: 'Notion', color: 'text-slate-400' },
  'youtube': { icon: Video, label: 'YouTube', color: 'text-red-400' },
  'vimeo': { icon: Video, label: 'Vimeo', color: 'text-cyan-400' },
  'upload': { icon: Upload, label: 'Upload', color: 'text-slate-400' },
  'link': { icon: Globe, label: 'Link', color: 'text-slate-400' },
}

const phaseConfig: Record<AssetPhase, { icon: React.ComponentType<{ className?: string }>; label: string; color: string; bgColor: string }> = {
  fundament: { icon: Layers, label: 'Fundament', color: 'text-amber-400', bgColor: 'bg-amber-500/10 border-amber-500/30' },
  launch: { icon: Rocket, label: 'Launch', color: 'text-blue-400', bgColor: 'bg-blue-500/10 border-blue-500/30' },
  scale: { icon: TrendingUp, label: 'Scale', color: 'text-emerald-400', bgColor: 'bg-emerald-500/10 border-emerald-500/30' },
}

const statusConfig: Record<AssetStatus, { label: string; color: string }> = {
  draft: { label: 'Entwurf', color: 'bg-slate-500/20 text-slate-400' },
  review: { label: 'In Review', color: 'bg-amber-500/20 text-amber-400' },
  approved: { label: 'Freigegeben', color: 'bg-emerald-500/20 text-emerald-400' },
  archived: { label: 'Archiviert', color: 'bg-slate-500/20 text-slate-500' },
}

// Mock data
const mockAssets: VaultAsset[] = [
  // Fundament
  { id: 'a1', title: 'ICP Dokument v2', description: 'Idealkunden-Profil mit Pain Points und Kaufmotiven', type: 'document', source: 'in-app', phase: 'fundament', category: 'ICP', url: '/fundament/icp', createdAt: '2024-01-15', updatedAt: '2024-01-20', createdBy: 'Mitch', status: 'approved', tags: ['icp', 'strategie', 'kunde'], linkedFundamentBereich: 'icp' },
  { id: 'a2', title: 'Brand Guidelines', description: 'Farben, Fonts, Logo-Verwendung, Tone of Voice', type: 'document', source: 'in-app', phase: 'fundament', category: 'Brand Identity', url: '/fundament/brand-identity', createdAt: '2024-01-10', updatedAt: '2024-01-18', createdBy: 'Ellen', status: 'approved', tags: ['brand', 'design', 'guidelines'] },
  { id: 'a3', title: 'Logo Files', description: 'Alle Logo-Varianten in verschiedenen Formaten', type: 'design', source: 'figma', phase: 'fundament', category: 'Brand Identity', url: 'https://figma.com/file/xxx', createdAt: '2024-01-08', updatedAt: '2024-01-08', createdBy: 'Ellen', status: 'approved', tags: ['logo', 'design'], fileSize: '2.4 MB' },
  { id: 'a4', title: 'Pricing Kalkulation', description: 'Value Ladder mit Preisen und Margen', type: 'spreadsheet', source: 'google-sheets', phase: 'fundament', category: 'Pricing', url: 'https://docs.google.com/spreadsheets/xxx', createdAt: '2024-01-12', updatedAt: '2024-01-19', createdBy: 'Mitch', status: 'review', tags: ['pricing', 'finanzen'] },
  { id: 'a5', title: 'Wettbewerbsanalyse', description: 'Top 5 Konkurrenten im Vergleich', type: 'spreadsheet', source: 'google-sheets', phase: 'fundament', category: 'Positionierung', url: 'https://docs.google.com/spreadsheets/xxx', createdAt: '2024-01-05', updatedAt: '2024-01-05', createdBy: 'Tobi', status: 'approved', tags: ['wettbewerb', 'analyse', 'strategie'] },
  
  // Launch
  { id: 'a6', title: 'Landingpage Copy v3', description: 'Finale Version der Landingpage Texte', type: 'document', source: 'google-docs', phase: 'launch', category: 'Landingpage', url: 'https://docs.google.com/document/xxx', createdAt: '2024-01-18', updatedAt: '2024-01-22', createdBy: 'Ellen', status: 'approved', tags: ['copy', 'landingpage', 'marketing'] },
  { id: 'a7', title: 'Hero Section Design', description: 'Desktop + Mobile Designs für Hero', type: 'design', source: 'figma', phase: 'launch', category: 'Landingpage', url: 'https://figma.com/file/xxx', createdAt: '2024-01-19', updatedAt: '2024-01-21', createdBy: 'Ellen', status: 'approved', tags: ['design', 'landingpage', 'hero'] },
  { id: 'a8', title: 'E-Mail Sequenz (5 Mails)', description: 'Onboarding-Sequenz für neue Leads', type: 'document', source: 'in-app', phase: 'launch', category: 'E-Mail', url: '/content/email-sequenz', createdAt: '2024-01-20', updatedAt: '2024-01-20', createdBy: 'Mitch', status: 'draft', tags: ['email', 'sequenz', 'leadgen'] },
  { id: 'a9', title: 'Webinar Slides', description: 'Präsentation für das Launch-Webinar', type: 'presentation', source: 'google-slides', phase: 'launch', category: 'Webinar', url: 'https://docs.google.com/presentation/xxx', createdAt: '2024-01-21', updatedAt: '2024-01-23', createdBy: 'Mitch', status: 'review', tags: ['webinar', 'präsentation', 'launch'] },
  { id: 'a10', title: 'Ad Creatives Set 1', description: '5 verschiedene Ad-Varianten für Meta', type: 'design', source: 'figma', phase: 'launch', category: 'Ads', url: 'https://figma.com/file/xxx', createdAt: '2024-01-22', updatedAt: '2024-01-22', createdBy: 'Ellen', status: 'review', tags: ['ads', 'meta', 'design', 'marketing'] },
  { id: 'a11', title: 'Produktvideo Teaser', description: '30-Sekunden Teaser für Social Media', type: 'video', source: 'youtube', phase: 'launch', category: 'Video', url: 'https://youtube.com/watch?v=xxx', createdAt: '2024-01-23', updatedAt: '2024-01-23', createdBy: 'Tobi', status: 'approved', tags: ['video', 'teaser', 'social'] },
  
  // Scale
  { id: 'a12', title: 'Case Study: Kunde A', description: 'Erfolgsgeschichte mit Ergebnissen', type: 'document', source: 'google-docs', phase: 'scale', category: 'Case Studies', url: 'https://docs.google.com/document/xxx', createdAt: '2024-01-25', updatedAt: '2024-01-25', createdBy: 'Mitch', status: 'draft', tags: ['case-study', 'testimonial', 'kunde'] },
]

// Categories per phase
const phaseCategories: Record<AssetPhase, string[]> = {
  fundament: ['ICP', 'Positionierung', 'Brand Identity', 'Kernbotschaft', 'Vision & Werte', 'Core Angebot', 'Value Ladder', 'Pricing', 'Kanäle', 'Content Formate', 'Lead Generierung'],
  launch: ['Landingpage', 'E-Mail', 'Webinar', 'Ads', 'Video', 'Social Media', 'PR', 'Partner'],
  scale: ['Case Studies', 'Testimonials', 'Automationen', 'Team', 'Prozesse'],
}

type ViewMode = 'grid' | 'list'

export default function VaultPage() {
  const params = useParams()
  const projectSlug = params.projectSlug as string
  const project = getProjectBySlug(projectSlug) || projects[0]
  
  const [assets, setAssets] = useState<VaultAsset[]>(mockAssets)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedPhase, setSelectedPhase] = useState<AssetPhase | 'all'>('all')
  const [selectedType, setSelectedType] = useState<AssetType | 'all'>('all')
  const [selectedStatus, setSelectedStatus] = useState<AssetStatus | 'all'>('all')
  const [viewMode, setViewMode] = useState<ViewMode>('grid')
  const [expandedPhases, setExpandedPhases] = useState<Record<AssetPhase, boolean>>({
    fundament: true,
    launch: true,
    scale: false,
  })
  const [showAddModal, setShowAddModal] = useState(false)
  const [selectedAsset, setSelectedAsset] = useState<VaultAsset | null>(null)
  
  // New asset form
  const [newAsset, setNewAsset] = useState({
    title: '',
    description: '',
    type: 'document' as AssetType,
    source: 'link' as AssetSource,
    phase: 'fundament' as AssetPhase,
    category: '',
    url: '',
    tags: '',
  })
  
  const togglePhase = (phase: AssetPhase) => {
    setExpandedPhases(prev => ({ ...prev, [phase]: !prev[phase] }))
  }
  
  // Filter assets
  const filteredAssets = assets.filter(asset => {
    if (searchQuery && !asset.title.toLowerCase().includes(searchQuery.toLowerCase()) && !asset.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()))) return false
    if (selectedPhase !== 'all' && asset.phase !== selectedPhase) return false
    if (selectedType !== 'all' && asset.type !== selectedType) return false
    if (selectedStatus !== 'all' && asset.status !== selectedStatus) return false
    return true
  })
  
  // Group by phase
  const assetsByPhase = {
    fundament: filteredAssets.filter(a => a.phase === 'fundament'),
    launch: filteredAssets.filter(a => a.phase === 'launch'),
    scale: filteredAssets.filter(a => a.phase === 'scale'),
  }
  
  // Stats
  const totalAssets = assets.length
  const approvedAssets = assets.filter(a => a.status === 'approved').length
  const draftAssets = assets.filter(a => a.status === 'draft').length
  
  // Add new asset
  const handleAddAsset = () => {
    if (!newAsset.title.trim()) return
    
    const asset: VaultAsset = {
      id: `asset-${Date.now()}`,
      title: newAsset.title,
      description: newAsset.description,
      type: newAsset.type,
      source: newAsset.source,
      phase: newAsset.phase,
      category: newAsset.category || 'Sonstiges',
      url: newAsset.url,
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0],
      createdBy: 'Mitch',
      status: 'draft',
      tags: newAsset.tags.split(',').map(t => t.trim()).filter(Boolean),
    }
    
    setAssets(prev => [asset, ...prev])
    setShowAddModal(false)
    setNewAsset({ title: '', description: '', type: 'document', source: 'link', phase: 'fundament', category: '', url: '', tags: '' })
  }
  
  // Render asset card
  const renderAssetCard = (asset: VaultAsset) => {
    const typeConf = typeConfig[asset.type]
    const sourceConf = sourceConfig[asset.source]
    const TypeIcon = typeConf.icon
    const SourceIcon = sourceConf.icon
    
    return (
      <Card 
        key={asset.id}
        className={cn(
          "group cursor-pointer transition-all hover:shadow-lg",
          "bg-slate-900/50 border-slate-800 hover:border-slate-700",
          selectedAsset?.id === asset.id && "ring-2 ring-amber-500"
        )}
        onClick={() => setSelectedAsset(asset)}
      >
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            {/* Type Icon */}
            <div className={cn("p-2.5 rounded-xl flex-shrink-0", typeConf.color)}>
              <TypeIcon className="h-5 w-5" />
            </div>
            
            <div className="flex-1 min-w-0">
              {/* Title & Source */}
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <h3 className="font-medium text-white truncate group-hover:text-amber-400 transition-colors">
                    {asset.title}
                  </h3>
                  <div className="flex items-center gap-2 mt-1">
                    <SourceIcon className={cn("h-3 w-3", sourceConf.color)} />
                    <span className="text-xs text-slate-500">{sourceConf.label}</span>
                    <span className="text-xs text-slate-600">•</span>
                    <span className="text-xs text-slate-500">{asset.category}</span>
                  </div>
                </div>
                
                {/* Status Badge */}
                <Badge className={cn("text-[10px] flex-shrink-0", statusConfig[asset.status].color)}>
                  {statusConfig[asset.status].label}
                </Badge>
              </div>
              
              {/* Description */}
              {asset.description && (
                <p className="text-xs text-slate-400 mt-2 line-clamp-2">{asset.description}</p>
              )}
              
              {/* Tags */}
              {asset.tags.length > 0 && (
                <div className="flex flex-wrap gap-1 mt-2">
                  {asset.tags.slice(0, 3).map(tag => (
                    <span key={tag} className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-400">
                      #{tag}
                    </span>
                  ))}
                  {asset.tags.length > 3 && (
                    <span className="text-[10px] text-slate-500">+{asset.tags.length - 3}</span>
                  )}
                </div>
              )}
              
              {/* Footer */}
              <div className="flex items-center justify-between mt-3 pt-2 border-t border-slate-800">
                <div className="flex items-center gap-3 text-xs text-slate-500">
                  <span className="flex items-center gap-1">
                    <User className="h-3 w-3" />
                    {asset.createdBy}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {asset.updatedAt}
                  </span>
                </div>
                
                {asset.url && (
                  <a 
                    href={asset.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    onClick={e => e.stopPropagation()}
                    className="p-1.5 rounded-lg hover:bg-slate-800 transition-colors"
                  >
                    <ExternalLink className="h-4 w-4 text-slate-400 hover:text-amber-400" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="min-h-screen bg-slate-950">
      <Header breadcrumbs={[{ label: project.name, href: `/${project.slug}` }, { label: 'Vault' }]} />
      
      <div className="p-6 max-w-[1600px] mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-gradient-to-br from-amber-500/20 to-orange-500/20 border border-amber-500/30">
                <Archive className="h-6 w-6 text-amber-400" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">Vault</h1>
                <p className="text-sm text-slate-400">Alle fertigen Deliverables an einem Ort</p>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            {/* Stats */}
            <div className="flex items-center gap-4 mr-4">
              <div className="text-center">
                <p className="text-xl font-bold text-white">{totalAssets}</p>
                <p className="text-xs text-slate-500">Assets</p>
              </div>
              <div className="text-center">
                <p className="text-xl font-bold text-emerald-400">{approvedAssets}</p>
                <p className="text-xs text-slate-500">Freigegeben</p>
              </div>
              <div className="text-center">
                <p className="text-xl font-bold text-amber-400">{draftAssets}</p>
                <p className="text-xs text-slate-500">Entwürfe</p>
              </div>
            </div>
            
            <Button 
              onClick={() => setShowAddModal(true)}
              className="gap-2 bg-amber-500 hover:bg-amber-600 text-black font-semibold"
            >
              <Plus className="h-4 w-4" />
              Asset hinzufügen
            </Button>
          </div>
        </div>
        
        {/* Search & Filters */}
        <div className="flex items-center gap-4 mb-6">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
            <input
              type="text"
              placeholder="Suchen nach Titel, Tags..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-900 border border-slate-800 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
            />
          </div>
          
          {/* Phase Filter */}
          <div className="flex items-center gap-1 bg-slate-900 border border-slate-800 rounded-xl p-1">
            <button
              onClick={() => setSelectedPhase('all')}
              className={cn("px-3 py-1.5 rounded-lg text-sm font-medium transition-all", selectedPhase === 'all' ? "bg-slate-800 text-white" : "text-slate-400 hover:text-white")}
            >
              Alle
            </button>
            {(Object.keys(phaseConfig) as AssetPhase[]).map(phase => {
              const conf = phaseConfig[phase]
              const Icon = conf.icon
              return (
                <button
                  key={phase}
                  onClick={() => setSelectedPhase(phase)}
                  className={cn("flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all", selectedPhase === phase ? cn("bg-slate-800", conf.color) : "text-slate-400 hover:text-white")}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {conf.label}
                </button>
              )
            })}
          </div>
          
          {/* Type Filter */}
          <select
            value={selectedType}
            onChange={e => setSelectedType(e.target.value as AssetType | 'all')}
            className="px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50"
          >
            <option value="all">Alle Typen</option>
            {(Object.keys(typeConfig) as AssetType[]).map(type => (
              <option key={type} value={type}>{typeConfig[type].label}</option>
            ))}
          </select>
          
          {/* Status Filter */}
          <select
            value={selectedStatus}
            onChange={e => setSelectedStatus(e.target.value as AssetStatus | 'all')}
            className="px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50"
          >
            <option value="all">Alle Status</option>
            {(Object.keys(statusConfig) as AssetStatus[]).map(status => (
              <option key={status} value={status}>{statusConfig[status].label}</option>
            ))}
          </select>
          
          {/* View Mode */}
          <div className="flex items-center gap-1 bg-slate-900 border border-slate-800 rounded-xl p-1">
            <button
              onClick={() => setViewMode('grid')}
              className={cn("p-2 rounded-lg transition-all", viewMode === 'grid' ? "bg-slate-800 text-white" : "text-slate-400 hover:text-white")}
            >
              <Grid3X3 className="h-4 w-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={cn("p-2 rounded-lg transition-all", viewMode === 'list' ? "bg-slate-800 text-white" : "text-slate-400 hover:text-white")}
            >
              <List className="h-4 w-4" />
            </button>
          </div>
        </div>
        
        {/* Main Content */}
        <div className="grid grid-cols-12 gap-6">
          {/* Asset Grid */}
          <div className="col-span-8 space-y-6">
            {(Object.keys(phaseConfig) as AssetPhase[]).map(phase => {
              const conf = phaseConfig[phase]
              const Icon = conf.icon
              const phaseAssets = assetsByPhase[phase]
              
              if (selectedPhase !== 'all' && selectedPhase !== phase) return null
              if (phaseAssets.length === 0 && selectedPhase === 'all') return null
              
              return (
                <div key={phase}>
                  {/* Phase Header */}
                  <button
                    onClick={() => togglePhase(phase)}
                    className={cn("w-full flex items-center justify-between p-4 rounded-xl border transition-all mb-3", conf.bgColor, "hover:brightness-110")}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className={cn("h-5 w-5", conf.color)} />
                      <h2 className={cn("font-semibold", conf.color)}>{conf.label}</h2>
                      <Badge variant="secondary" className="text-xs">{phaseAssets.length}</Badge>
                    </div>
                    {expandedPhases[phase] ? (
                      <ChevronDown className={cn("h-5 w-5", conf.color)} />
                    ) : (
                      <ChevronRight className={cn("h-5 w-5", conf.color)} />
                    )}
                  </button>
                  
                  {/* Assets Grid */}
                  {expandedPhases[phase] && (
                    <div className={cn(
                      viewMode === 'grid' 
                        ? "grid grid-cols-2 gap-4" 
                        : "space-y-3"
                    )}>
                      {phaseAssets.length > 0 ? (
                        phaseAssets.map(asset => renderAssetCard(asset))
                      ) : (
                        <div className="col-span-2 text-center py-8 text-slate-500">
                          <Archive className="h-8 w-8 mx-auto mb-2 opacity-50" />
                          <p>Keine Assets in dieser Phase</p>
                          <button 
                            onClick={() => { setShowAddModal(true); setNewAsset(prev => ({ ...prev, phase })) }}
                            className="text-sm text-amber-400 hover:underline mt-1"
                          >
                            + Erstes Asset hinzufügen
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
          
          {/* Detail Panel */}
          <div className="col-span-4">
            {selectedAsset ? (
              <Card className="bg-slate-900 border-slate-800 sticky top-4">
                <CardContent className="p-0">
                  {/* Header */}
                  <div className="p-4 border-b border-slate-800 flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className={cn("p-2.5 rounded-xl", typeConfig[selectedAsset.type].color)}>
                        {(() => { const Icon = typeConfig[selectedAsset.type].icon; return <Icon className="h-5 w-5" /> })()}
                      </div>
                      <div>
                        <h3 className="font-semibold text-white">{selectedAsset.title}</h3>
                        <p className="text-xs text-slate-500">{selectedAsset.category}</p>
                      </div>
                    </div>
                    <button onClick={() => setSelectedAsset(null)} className="p-1 hover:bg-slate-800 rounded">
                      <X className="h-4 w-4 text-slate-400" />
                    </button>
                  </div>
                  
                  <div className="p-4 space-y-4">
                    {/* Status & Source */}
                    <div className="flex items-center gap-2">
                      <Badge className={statusConfig[selectedAsset.status].color}>
                        {statusConfig[selectedAsset.status].label}
                      </Badge>
                      <Badge variant="secondary" className="gap-1">
                        {(() => { const Icon = sourceConfig[selectedAsset.source].icon; return <Icon className="h-3 w-3" /> })()}
                        {sourceConfig[selectedAsset.source].label}
                      </Badge>
                    </div>
                    
                    {/* Description */}
                    {selectedAsset.description && (
                      <div>
                        <p className="text-xs font-medium text-slate-500 mb-1">Beschreibung</p>
                        <p className="text-sm text-slate-300">{selectedAsset.description}</p>
                      </div>
                    )}
                    
                    {/* URL */}
                    {selectedAsset.url && (
                      <div>
                        <p className="text-xs font-medium text-slate-500 mb-1">Link</p>
                        <a 
                          href={selectedAsset.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-amber-400 hover:underline flex items-center gap-1 truncate"
                        >
                          <ExternalLink className="h-3 w-3 flex-shrink-0" />
                          <span className="truncate">{selectedAsset.url}</span>
                        </a>
                      </div>
                    )}
                    
                    {/* Tags */}
                    {selectedAsset.tags.length > 0 && (
                      <div>
                        <p className="text-xs font-medium text-slate-500 mb-1">Tags</p>
                        <div className="flex flex-wrap gap-1">
                          {selectedAsset.tags.map(tag => (
                            <span key={tag} className="text-xs px-2 py-0.5 rounded-full bg-slate-800 text-slate-400">
                              #{tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    {/* Meta */}
                    <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-800">
                      <div>
                        <p className="text-xs text-slate-500">Erstellt von</p>
                        <p className="text-sm text-white">{selectedAsset.createdBy}</p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-500">Erstellt am</p>
                        <p className="text-sm text-white">{selectedAsset.createdAt}</p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-500">Aktualisiert</p>
                        <p className="text-sm text-white">{selectedAsset.updatedAt}</p>
                      </div>
                      {selectedAsset.fileSize && (
                        <div>
                          <p className="text-xs text-slate-500">Dateigröße</p>
                          <p className="text-sm text-white">{selectedAsset.fileSize}</p>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  {/* Actions */}
                  <div className="p-4 border-t border-slate-800 flex gap-2">
                    {selectedAsset.url && (
                      <a
                        href={selectedAsset.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1"
                      >
                        <Button className="w-full gap-2 bg-amber-500 hover:bg-amber-600 text-black">
                          <ExternalLink className="h-4 w-4" />
                          Öffnen
                        </Button>
                      </a>
                    )}
                    <Button variant="outline" className="gap-1 dark:border-slate-700 dark:text-slate-300">
                      <Edit3 className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" className="gap-1 text-red-400 hover:text-red-300 dark:border-slate-700">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Card className="bg-slate-900/50 border-slate-800 border-dashed">
                <CardContent className="p-8 text-center">
                  <Archive className="h-12 w-12 mx-auto text-slate-600 mb-3" />
                  <p className="text-slate-400 mb-1">Kein Asset ausgewählt</p>
                  <p className="text-xs text-slate-500">Klicke auf ein Asset für Details</p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
      
      {/* Add Asset Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60" onClick={() => setShowAddModal(false)}>
          <div className="bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl w-[520px] max-h-[85vh] overflow-hidden" onClick={e => e.stopPropagation()}>
            <div className="p-4 border-b border-slate-800 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-white">Asset hinzufügen</h3>
              <button onClick={() => setShowAddModal(false)} className="p-2 hover:bg-slate-800 rounded-lg">
                <X className="h-5 w-5 text-slate-400" />
              </button>
            </div>
            
            <div className="p-4 space-y-4 max-h-[60vh] overflow-y-auto">
              {/* Title */}
              <div>
                <label className="text-xs text-slate-400 mb-1 block">Titel *</label>
                <input
                  type="text"
                  placeholder="z.B. Landingpage Copy v3"
                  value={newAsset.title}
                  onChange={e => setNewAsset(prev => ({ ...prev, title: e.target.value }))}
                  className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                />
              </div>
              
              {/* Description */}
              <div>
                <label className="text-xs text-slate-400 mb-1 block">Beschreibung</label>
                <textarea
                  placeholder="Kurze Beschreibung des Assets"
                  value={newAsset.description}
                  onChange={e => setNewAsset(prev => ({ ...prev, description: e.target.value }))}
                  rows={2}
                  className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50 resize-none"
                />
              </div>
              
              {/* Phase */}
              <div>
                <label className="text-xs text-slate-400 mb-1 block">Phase</label>
                <div className="flex gap-2">
                  {(Object.keys(phaseConfig) as AssetPhase[]).map(phase => {
                    const conf = phaseConfig[phase]
                    const Icon = conf.icon
                    return (
                      <button
                        key={phase}
                        onClick={() => setNewAsset(prev => ({ ...prev, phase, category: '' }))}
                        className={cn(
                          "flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-medium transition-all border",
                          newAsset.phase === phase ? cn(conf.bgColor, conf.color) : "border-slate-700 text-slate-400 hover:text-white hover:border-slate-600"
                        )}
                      >
                        <Icon className="h-4 w-4" />
                        {conf.label}
                      </button>
                    )
                  })}
                </div>
              </div>
              
              {/* Category */}
              <div>
                <label className="text-xs text-slate-400 mb-1 block">Kategorie</label>
                <select
                  value={newAsset.category}
                  onChange={e => setNewAsset(prev => ({ ...prev, category: e.target.value }))}
                  className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                >
                  <option value="">Kategorie wählen</option>
                  {phaseCategories[newAsset.phase].map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
              
              {/* Type */}
              <div>
                <label className="text-xs text-slate-400 mb-1 block">Typ</label>
                <div className="grid grid-cols-4 gap-2">
                  {(Object.keys(typeConfig) as AssetType[]).slice(0, 8).map(type => {
                    const conf = typeConfig[type]
                    const Icon = conf.icon
                    return (
                      <button
                        key={type}
                        onClick={() => setNewAsset(prev => ({ ...prev, type }))}
                        className={cn(
                          "flex flex-col items-center gap-1 p-2 rounded-lg text-xs transition-all border",
                          newAsset.type === type ? cn(conf.color, "border-current") : "border-slate-700 text-slate-400 hover:text-white"
                        )}
                      >
                        <Icon className="h-4 w-4" />
                        {conf.label}
                      </button>
                    )
                  })}
                </div>
              </div>
              
              {/* Source */}
              <div>
                <label className="text-xs text-slate-400 mb-1 block">Quelle</label>
                <select
                  value={newAsset.source}
                  onChange={e => setNewAsset(prev => ({ ...prev, source: e.target.value as AssetSource }))}
                  className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                >
                  {(Object.keys(sourceConfig) as AssetSource[]).map(source => (
                    <option key={source} value={source}>{sourceConfig[source].label}</option>
                  ))}
                </select>
              </div>
              
              {/* URL */}
              <div>
                <label className="text-xs text-slate-400 mb-1 block">URL / Link</label>
                <input
                  type="url"
                  placeholder="https://..."
                  value={newAsset.url}
                  onChange={e => setNewAsset(prev => ({ ...prev, url: e.target.value }))}
                  className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                />
              </div>
              
              {/* Tags */}
              <div>
                <label className="text-xs text-slate-400 mb-1 block">Tags (kommagetrennt)</label>
                <input
                  type="text"
                  placeholder="z.B. copy, landingpage, marketing"
                  value={newAsset.tags}
                  onChange={e => setNewAsset(prev => ({ ...prev, tags: e.target.value }))}
                  className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                />
              </div>
            </div>
            
            <div className="p-4 border-t border-slate-800 flex gap-3">
              <Button variant="outline" onClick={() => setShowAddModal(false)} className="flex-1 dark:border-slate-700 dark:text-slate-300">
                Abbrechen
              </Button>
              <Button onClick={handleAddAsset} disabled={!newAsset.title.trim()} className="flex-1 bg-amber-500 hover:bg-amber-600 text-black font-semibold">
                <Plus className="h-4 w-4 mr-2" />
                Hinzufügen
              </Button>
            </div>
          </div>
        </div>
      )}
      
      <GeniusFloatingHelper context="vault" />
    </div>
  )
}

