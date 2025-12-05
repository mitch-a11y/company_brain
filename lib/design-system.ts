// ============================================
// COMPANY BRAIN - DESIGN SYSTEM
// ============================================

// Farb-Palette: "Neural Blueprint"
export const colors = {
  // Primary: Deep Navy - Vertrauen, Intelligenz
  primary: {
    50: '#E8EDF5',
    100: '#C5D1E8',
    200: '#9FB3D9',
    300: '#7895CA',
    400: '#5A7EBF',
    500: '#3D67B4',
    600: '#2E4F8A',
    700: '#1E3A5F',
    800: '#0F2744',
    900: '#0D1B2A', // Main
    950: '#080F17',
  },
  
  // Accent: Warm Orange - Energie (Digital Sun Brand)
  accent: {
    50: '#FFF4ED',
    100: '#FFE6D5',
    200: '#FFCAA8',
    300: '#FFA66F',
    400: '#FF7D35',
    500: '#F86A1B', // Main - Digital Sun Orange
    600: '#E85A0B',
    700: '#C24608',
    800: '#9A380F',
    900: '#7C3010',
  },
  
  // Secondary: Teal/Cyan - Modern, Tech
  secondary: {
    50: '#ECFEFF',
    100: '#CFFAFE',
    200: '#A5F3FC',
    300: '#67E8F9',
    400: '#22D3EE',
    500: '#06B6D4', // Main
    600: '#0891B2',
    700: '#0E7490',
    800: '#155E75',
    900: '#164E63',
  },
  
  // Success: Emerald
  success: {
    light: '#D1FAE5',
    main: '#10B981',
    dark: '#059669',
  },
  
  // Warning: Amber
  warning: {
    light: '#FEF3C7',
    main: '#F59E0B',
    dark: '#D97706',
  },
  
  // Error: Rose
  error: {
    light: '#FFE4E6',
    main: '#F43F5E',
    dark: '#E11D48',
  },
  
  // Neutrals: Warme Grays statt kaltes Slate
  neutral: {
    0: '#FFFFFF',
    50: '#FAFAF9',
    100: '#F5F5F4',
    200: '#E7E5E4',
    300: '#D6D3D1',
    400: '#A8A29E',
    500: '#78716C',
    600: '#57534E',
    700: '#44403C',
    800: '#292524',
    900: '#1C1917',
    950: '#0C0A09',
  },
}

// Typography
export const typography = {
  fontFamily: {
    heading: '"Plus Jakarta Sans", system-ui, sans-serif',
    body: '"Inter", system-ui, sans-serif',
    mono: '"JetBrains Mono", monospace',
  },
  
  fontSize: {
    xs: '0.75rem',    // 12px
    sm: '0.875rem',   // 14px
    base: '1rem',     // 16px
    lg: '1.125rem',   // 18px
    xl: '1.25rem',    // 20px
    '2xl': '1.5rem',  // 24px
    '3xl': '1.875rem', // 30px
    '4xl': '2.25rem', // 36px
    '5xl': '3rem',    // 48px
  },
  
  fontWeight: {
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },
  
  lineHeight: {
    tight: 1.25,
    normal: 1.5,
    relaxed: 1.75,
  },
}

// Spacing (8px base)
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
  12: '3rem',    // 48px
  16: '4rem',    // 64px
  20: '5rem',    // 80px
}

// Border Radius
export const borderRadius = {
  none: '0',
  sm: '0.25rem',   // 4px
  md: '0.5rem',    // 8px
  lg: '0.75rem',   // 12px
  xl: '1rem',      // 16px
  '2xl': '1.5rem', // 24px
  full: '9999px',
}

// Shadows
export const shadows = {
  sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
  md: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
  lg: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
  xl: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
  glow: {
    orange: '0 0 20px rgba(248, 106, 27, 0.3)',
    teal: '0 0 20px rgba(6, 182, 212, 0.3)',
    primary: '0 0 20px rgba(13, 27, 42, 0.2)',
  },
}

// Animations
export const animations = {
  duration: {
    fast: '150ms',
    normal: '300ms',
    slow: '500ms',
  },
  easing: {
    default: 'cubic-bezier(0.4, 0, 0.2, 1)',
    spring: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
    bounce: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
  },
}

// Icon Sizes (consistent)
export const iconSizes = {
  xs: 12,
  sm: 16,
  md: 20,
  lg: 24,
  xl: 32,
  '2xl': 40,
}

