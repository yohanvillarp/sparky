import type { SlideFrameTheme } from '@/widgets/presentation-viewer'

export const CAUCE_TOTAL_SLIDES = 7
export const CAUCE_BRAND = 'UNAMAD · GERENCIA DE TI · UNIDAD II'
export const CAUCE_FOOTER_PREFIX = 'CAUCE · TYPO3 CMS'

export const CAUCE_TOKENS = {
  forestDeep: '#11382C',
  forestBrand: '#164E3E',
  forestSurface: '#18493A',
  forestBorder: '#356656',
  forestInk: '#F6F7F2',
  forestMuted: '#BBD1C7',
  riverSage: '#7EC4A6',
  canvasBg: '#F6F7F2',
  surfaceBg: '#FFFFFF',
  sageSoft: '#E8F0EB',
  inkPrimary: '#172B24',
  inkMuted: '#4F665D',
  border: '#C7D6CE',
  earthAccent: '#A9743D',
  earthLight: '#D6A56C',
  earthSoft: '#F4EAE0',
  earthInk: '#6E481F',
} as const

export const CAUCE_FRAME_THEME: SlideFrameTheme = {
  fontSans: '"DM Sans", "Inter", system-ui, -apple-system, sans-serif',
  fontDisplay: '"Space Grotesk", "Montserrat", system-ui, sans-serif',
  cover: {
    bg: CAUCE_TOKENS.forestDeep,
    text: CAUCE_TOKENS.forestInk,
    headerText: CAUCE_TOKENS.riverSage,
    headerBorder: CAUCE_TOKENS.forestBorder,
    footerText: CAUCE_TOKENS.forestMuted,
    footerBorder: CAUCE_TOKENS.forestBorder,
  },
  default: {
    bg: CAUCE_TOKENS.canvasBg,
    text: CAUCE_TOKENS.inkPrimary,
    titleText: CAUCE_TOKENS.forestDeep,
    headerText: CAUCE_TOKENS.forestBrand,
    headerBorder: CAUCE_TOKENS.border,
    footerText: CAUCE_TOKENS.inkMuted,
    footerBorder: CAUCE_TOKENS.border,
  },
  dark: {
    bg: CAUCE_TOKENS.forestDeep,
    text: CAUCE_TOKENS.forestInk,
    titleText: CAUCE_TOKENS.forestInk,
    headerText: CAUCE_TOKENS.riverSage,
    headerBorder: CAUCE_TOKENS.forestBorder,
    footerText: CAUCE_TOKENS.forestMuted,
    footerBorder: CAUCE_TOKENS.forestBorder,
  },
}
