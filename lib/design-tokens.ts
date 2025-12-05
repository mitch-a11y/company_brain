// Design Tokens - Monochrome Orange CI
// Nur 3 Farben: Orange (Primary), Slate (Neutral), Green (Success)

export const colors = {
  // Primary - Orange (für CTAs, aktive States, wichtige Elemente)
  primary: {
    50: '#FFF7ED',
    100: '#FFEDD5',
    200: '#FED7AA',
    300: '#FDBA74',
    400: '#FB923C',
    500: '#F86A1B', // Main brand color
    600: '#EA580C',
    700: '#C2410C',
    800: '#9A3412',
    900: '#7C2D12',
  },
  
  // Neutral - Slate (für alles andere)
  neutral: {
    0: '#FFFFFF',
    50: '#F8FAFC',
    100: '#F1F5F9',
    200: '#E2E8F0',
    300: '#CBD5E1',
    400: '#94A3B8',
    500: '#64748B',
    600: '#475569',
    700: '#334155',
    800: '#1E293B',
    900: '#0F172A',
    950: '#020617',
  },
  
  // Success - Grün (NUR für Checkmarks und "Fertig" States)
  success: {
    light: '#D1FAE5',
    main: '#10B981',
    dark: '#059669',
  }
}

// Fundament-Bereiche mit Lucide Icons (keine Emojis!)
export const fundamentIcons = {
  'das-echte-business': 'Crosshair',
  'icp': 'User',
  'positionierung': 'Award',
  'brand-identity': 'Palette',
  'kernbotschaft': 'MessageCircle',
  'vision-werte': 'Compass',
  'core-angebot': 'Package',
  'value-ladder': 'BarChart3',
  'pricing': 'CreditCard',
  'kanaele': 'Radio',
  'content-formate': 'FileText',
  'lead-generierung': 'Magnet',
} as const

// Status - Nur durch Opacity/Shade unterschieden, NICHT durch Farbe
export const statusStyles = {
  1: { label: 'Nicht begonnen', opacity: 0.3, shade: 'neutral-300' },
  2: { label: 'In Planung', opacity: 0.5, shade: 'neutral-400' },
  3: { label: 'In Umsetzung', opacity: 0.7, shade: 'primary-400' },
  4: { label: 'Testing', opacity: 0.85, shade: 'primary-500' },
  5: { label: 'Fast fertig', opacity: 0.95, shade: 'primary-600' },
  6: { label: 'Abgeschlossen', opacity: 1, shade: 'success-main' },
}

// Typography
export const typography = {
  fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
  sizes: {
    xs: '0.75rem',    // 12px
    sm: '0.875rem',   // 14px
    base: '1rem',     // 16px
    lg: '1.125rem',   // 18px
    xl: '1.25rem',    // 20px
    '2xl': '1.5rem',  // 24px
    '3xl': '1.875rem', // 30px
  },
  weights: {
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  }
}

// Spacing
export const spacing = {
  0: '0',
  1: '0.25rem',  // 4px
  2: '0.5rem',   // 8px
  3: '0.75rem',  // 12px
  4: '1rem',     // 16px
  5: '1.25rem',  // 20px
  6: '1.5rem',   // 24px
  8: '2rem',     // 32px
  10: '2.5rem', // 40px
  12: '3rem',   // 48px
}

// Border radius
export const radius = {
  none: '0',
  sm: '0.25rem',  // 4px
  md: '0.375rem', // 6px
  lg: '0.5rem',   // 8px
  xl: '0.75rem',  // 12px
  '2xl': '1rem',  // 16px
  full: '9999px',
}

// Shadows - Subtle only
export const shadows = {
  none: 'none',
  sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
  md: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
  lg: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
}

