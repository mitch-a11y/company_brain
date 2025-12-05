// Task Templates by Industry/Type

export interface TaskTemplate {
  id: string
  title: string
  category: 'fundament' | 'urgent' | 'client' | 'setup'
  assigneeType: 'team' | 'client' | 'both'
  priority: 'low' | 'medium' | 'high'
  estimatedDays?: number
  description?: string
}

export interface TemplateSet {
  id: string
  name: string
  description: string
  industry: string
  icon: string
  tasks: TaskTemplate[]
}

// Pre-built template sets
export const templateSets: TemplateSet[] = [
  {
    id: 'coaching-business',
    name: 'Coaching Business',
    description: 'Perfekt für Coaches, Berater und Trainer',
    industry: 'Coaching',
    icon: '🎯',
    tasks: [
      // Setup Tasks
      { id: 't1', title: 'Calendly/Booking-Tool einrichten', category: 'setup', assigneeType: 'team', priority: 'high', estimatedDays: 1 },
      { id: 't2', title: 'Zoom/Meet Account erstellen', category: 'setup', assigneeType: 'client', priority: 'high', estimatedDays: 1 },
      { id: 't3', title: 'E-Mail Signatur erstellen', category: 'setup', assigneeType: 'team', priority: 'medium', estimatedDays: 1 },
      { id: 't4', title: 'LinkedIn Profil optimieren', category: 'setup', assigneeType: 'both', priority: 'high', estimatedDays: 3 },
      // Client Tasks
      { id: 't5', title: 'Testimonials von bisherigen Kunden sammeln', category: 'client', assigneeType: 'client', priority: 'high', estimatedDays: 7 },
      { id: 't6', title: 'Profilbild in hoher Qualität liefern', category: 'client', assigneeType: 'client', priority: 'medium', estimatedDays: 3 },
      { id: 't7', title: 'Bio/Kurzvorstellung schreiben', category: 'client', assigneeType: 'client', priority: 'medium', estimatedDays: 3 },
      // Fundament Tasks
      { id: 't8', title: 'ICP Workshop durchführen', category: 'fundament', assigneeType: 'both', priority: 'high', estimatedDays: 2 },
      { id: 't9', title: 'Signature Offer definieren', category: 'fundament', assigneeType: 'both', priority: 'high', estimatedDays: 5 },
      { id: 't10', title: 'Pricing-Strategie festlegen', category: 'fundament', assigneeType: 'both', priority: 'high', estimatedDays: 3 },
    ]
  },
  {
    id: 'local-business',
    name: 'Lokales Geschäft',
    description: 'Für Restaurants, Läden, lokale Dienstleister',
    industry: 'Gastronomie / Retail',
    icon: '🏪',
    tasks: [
      // Setup Tasks
      { id: 't11', title: 'Google Business Profil erstellen', category: 'setup', assigneeType: 'client', priority: 'high', estimatedDays: 1 },
      { id: 't12', title: 'Instagram Business Account', category: 'setup', assigneeType: 'client', priority: 'high', estimatedDays: 1 },
      { id: 't13', title: 'Bewertungsplattform-Profile (Yelp, TripAdvisor)', category: 'setup', assigneeType: 'both', priority: 'medium', estimatedDays: 2 },
      { id: 't14', title: 'Lieferando/Lieferservice Setup', category: 'setup', assigneeType: 'client', priority: 'medium', estimatedDays: 3 },
      // Client Tasks
      { id: 't15', title: 'Fotos von Räumlichkeiten/Produkten', category: 'client', assigneeType: 'client', priority: 'high', estimatedDays: 5 },
      { id: 't16', title: 'Menü/Preisliste aktuell halten', category: 'client', assigneeType: 'client', priority: 'high', estimatedDays: 2 },
      { id: 't17', title: 'Öffnungszeiten finalisieren', category: 'client', assigneeType: 'client', priority: 'high', estimatedDays: 1 },
      // Fundament Tasks
      { id: 't18', title: 'Lokale Zielgruppe definieren', category: 'fundament', assigneeType: 'both', priority: 'high', estimatedDays: 2 },
      { id: 't19', title: 'Wettbewerbsanalyse lokal', category: 'fundament', assigneeType: 'team', priority: 'medium', estimatedDays: 3 },
      { id: 't20', title: 'USP für lokalen Markt', category: 'fundament', assigneeType: 'both', priority: 'high', estimatedDays: 2 },
    ]
  },
  {
    id: 'ecommerce',
    name: 'E-Commerce',
    description: 'Online Shops und digitale Produkte',
    industry: 'E-Commerce',
    icon: '🛒',
    tasks: [
      // Setup Tasks
      { id: 't21', title: 'Shopify/WooCommerce Setup', category: 'setup', assigneeType: 'team', priority: 'high', estimatedDays: 5 },
      { id: 't22', title: 'Payment Provider einrichten (Stripe/PayPal)', category: 'setup', assigneeType: 'both', priority: 'high', estimatedDays: 2 },
      { id: 't23', title: 'Versanddienstleister anbinden', category: 'setup', assigneeType: 'client', priority: 'high', estimatedDays: 3 },
      { id: 't24', title: 'Newsletter Tool (Klaviyo/Mailchimp)', category: 'setup', assigneeType: 'team', priority: 'medium', estimatedDays: 2 },
      // Client Tasks
      { id: 't25', title: 'Produktfotos in hoher Qualität', category: 'client', assigneeType: 'client', priority: 'high', estimatedDays: 7 },
      { id: 't26', title: 'Produktbeschreibungen liefern', category: 'client', assigneeType: 'client', priority: 'high', estimatedDays: 5 },
      { id: 't27', title: 'Preise und Lagerbestand', category: 'client', assigneeType: 'client', priority: 'high', estimatedDays: 2 },
      // Fundament Tasks
      { id: 't28', title: 'Buyer Persona für Online-Käufer', category: 'fundament', assigneeType: 'both', priority: 'high', estimatedDays: 3 },
      { id: 't29', title: 'Produktkategorien und Struktur', category: 'fundament', assigneeType: 'both', priority: 'medium', estimatedDays: 2 },
      { id: 't30', title: 'Pricing & Marge kalkulieren', category: 'fundament', assigneeType: 'both', priority: 'high', estimatedDays: 3 },
    ]
  },
  {
    id: 'saas-startup',
    name: 'SaaS / Startup',
    description: 'Software-Unternehmen und Tech-Startups',
    industry: 'Tech / SaaS',
    icon: '💻',
    tasks: [
      // Setup Tasks
      { id: 't31', title: 'Slack/Discord Community', category: 'setup', assigneeType: 'both', priority: 'medium', estimatedDays: 1 },
      { id: 't32', title: 'Intercom/Zendesk Support', category: 'setup', assigneeType: 'team', priority: 'medium', estimatedDays: 2 },
      { id: 't33', title: 'Analytics (Mixpanel/Amplitude)', category: 'setup', assigneeType: 'team', priority: 'high', estimatedDays: 2 },
      { id: 't34', title: 'CRM Setup (HubSpot/Pipedrive)', category: 'setup', assigneeType: 'team', priority: 'high', estimatedDays: 3 },
      // Client Tasks
      { id: 't35', title: 'Produkt-Demo vorbereiten', category: 'client', assigneeType: 'client', priority: 'high', estimatedDays: 3 },
      { id: 't36', title: 'Early Adopter Liste', category: 'client', assigneeType: 'client', priority: 'high', estimatedDays: 5 },
      { id: 't37', title: 'Feature-Roadmap teilen', category: 'client', assigneeType: 'client', priority: 'medium', estimatedDays: 2 },
      // Fundament Tasks
      { id: 't38', title: 'ICP für B2B/B2C definieren', category: 'fundament', assigneeType: 'both', priority: 'high', estimatedDays: 3 },
      { id: 't39', title: 'Pricing Model (Freemium, Subscription)', category: 'fundament', assigneeType: 'both', priority: 'high', estimatedDays: 5 },
      { id: 't40', title: 'Go-to-Market Strategie', category: 'fundament', assigneeType: 'both', priority: 'high', estimatedDays: 5 },
    ]
  },
  {
    id: 'agency',
    name: 'Agentur',
    description: 'Marketing, Design, Development Agenturen',
    industry: 'Agentur',
    icon: '🚀',
    tasks: [
      // Setup Tasks
      { id: 't41', title: 'Projektmanagement Tool (Asana/Monday)', category: 'setup', assigneeType: 'team', priority: 'high', estimatedDays: 2 },
      { id: 't42', title: 'Time Tracking (Toggl/Harvest)', category: 'setup', assigneeType: 'team', priority: 'medium', estimatedDays: 1 },
      { id: 't43', title: 'Proposal/Contract Templates', category: 'setup', assigneeType: 'team', priority: 'high', estimatedDays: 3 },
      { id: 't44', title: 'Portfolio Website', category: 'setup', assigneeType: 'team', priority: 'high', estimatedDays: 10 },
      // Client Tasks
      { id: 't45', title: 'Case Studies von bisherigen Projekten', category: 'client', assigneeType: 'client', priority: 'high', estimatedDays: 7 },
      { id: 't46', title: 'Referenzen und Testimonials', category: 'client', assigneeType: 'client', priority: 'high', estimatedDays: 5 },
      { id: 't47', title: 'Team-Fotos und Bios', category: 'client', assigneeType: 'client', priority: 'medium', estimatedDays: 5 },
      // Fundament Tasks
      { id: 't48', title: 'Service-Pakete schnüren', category: 'fundament', assigneeType: 'both', priority: 'high', estimatedDays: 5 },
      { id: 't49', title: 'Nische und Spezialisierung', category: 'fundament', assigneeType: 'both', priority: 'high', estimatedDays: 3 },
      { id: 't50', title: 'Pricing und Stundensätze', category: 'fundament', assigneeType: 'both', priority: 'high', estimatedDays: 2 },
    ]
  }
]

// Helper functions
export function getTemplateById(id: string): TemplateSet | undefined {
  return templateSets.find(t => t.id === id)
}

export function getTemplatesByIndustry(industry: string): TemplateSet[] {
  return templateSets.filter(t => 
    t.industry.toLowerCase().includes(industry.toLowerCase())
  )
}

export function getTasksByCategory(templateId: string, category: TaskTemplate['category']): TaskTemplate[] {
  const template = getTemplateById(templateId)
  if (!template) return []
  return template.tasks.filter(t => t.category === category)
}

export function getTasksByAssigneeType(templateId: string, assigneeType: TaskTemplate['assigneeType']): TaskTemplate[] {
  const template = getTemplateById(templateId)
  if (!template) return []
  return template.tasks.filter(t => t.assigneeType === assigneeType || t.assigneeType === 'both')
}

