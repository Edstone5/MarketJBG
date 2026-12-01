/**
 * Design tokens compartidos entre `apps/web` (globals.css, Tailwind 4) y
 * `apps/mobile` (tailwind.config.js + NativeWind). Un solo lugar para
 * ajustar la paleta de MarketJBG.
 *
 * Paleta tomada del diseño de Figma Make «Marketplace Universitario MarketJBG»
 * (azul institucional + ámbar de acento, tipografía Inter). Tres valores se
 * ajustaron respecto al diseño para cumplir el contraste WCAG 2.1 AA (4,5:1):
 *   - `mute`  #718096 → #5b6b82 (texto secundario; 4,0:1 → 5,4:1)
 *   - `ok`    #16a36a → #0f7a4f (texto de disponibilidad; 3,2:1 → 5,4:1)
 *   - los botones ámbar llevan texto `navy` en vez de blanco (blanco sobre #f59e0b = 2,1:1)
 *
 * Si cambias un valor aquí, cámbialo también en `apps/web/src/app/globals.css`
 * (Tailwind 4 no puede importar este archivo).
 */
export const colors = {
  /** Azul institucional: 600 = `brand`, 500 = `brand2`, 400 = `sky`, 800 = `navy`. */
  primary: {
    50: '#eaf3ff',
    100: '#d3e6fd',
    200: '#a8cdfa',
    300: '#70aef6',
    400: '#42a5f5',
    500: '#2585e8',
    600: '#1769d2',
    700: '#1256ad',
    800: '#123b70',
    900: '#0c2a52',
  },
  /** Ámbar/naranja de acento (botón «Vender», avisos). 500 = `warn`. */
  accent: {
    50: '#fffbeb',
    100: '#fef3c7',
    200: '#fde68a',
    300: '#fcd34d',
    400: '#fbbf24',
    500: '#f59e0b',
    600: '#d97706',
    700: '#b45309',
  },
  /** Nombres semánticos del diseño de Figma Make. */
  navy: '#123b70',
  brand: '#1769d2',
  brand2: '#2585e8',
  sky: '#42a5f5',
  tint: '#eaf3ff',
  page: '#f5f8fc',
  ink: '#172b4d',
  mute: '#5b6b82',
  ok: '#0f7a4f',
  warn: '#f59e0b',
  /** Verde de WhatsApp oscurecido (#25D366 con texto blanco da 1,9:1): 5,0:1 con texto blanco. */
  whatsapp: '#15803d',
  success: '#0f7a4f',
  warning: '#b45309',
  danger: '#dc2626',
  neutral: {
    0: '#ffffff',
    50: '#f8fafc',
    100: '#f1f5f9',
    200: '#e2e8f0',
    300: '#cbd5e1',
    400: '#94a3b8',
    500: '#64748b',
    600: '#475569',
    700: '#334155',
    800: '#1e293b',
    900: '#0f172a',
    950: '#020617',
  },
} as const;

export const radii = {
  sm: 6,
  md: 10,
  lg: 16,
  xl: 24,
  full: 9999,
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  '2xl': 48,
} as const;

export const fontSizes = {
  xs: 12,
  sm: 14,
  base: 16,
  lg: 18,
  xl: 20,
  '2xl': 24,
  '3xl': 30,
} as const;
