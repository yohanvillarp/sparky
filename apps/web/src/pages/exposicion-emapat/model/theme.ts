import type { SlideFrameTheme } from '@/widgets/presentation-viewer'

export const EMAPAT_TOTAL_SLIDES = 14
export const EMAPAT_BRAND = 'UNAMAD · ING. DE SISTEMAS'
export const EMAPAT_FOOTER_PREFIX = 'DE LA TESIS AL ARTÍCULO'

export const HYDRO_SIGNAL_TOKENS = {
  coverBg: '#102D38',
  coverInk: '#F5F4EF',
  coverMuted: '#B9D4D5',
  coverAccent: '#74B8BC',
  coverDivider: '#42616A',
  canvasBg: '#F5F4EF',
  surfaceBg: '#FFFFFF',
  inkPrimary: '#26333D',
  inkMuted: '#52656A',
  accent: '#007D83',
  accentSoft: '#DDE9E7',
  danger: '#8A4C1D',
  border: '#BDC9C5',
  warningBg: '#F1E4D4',
  warningAccent: '#C58A48',
  reference: '#354257',
  articles: {
    A1: '#E84680',
    A2: '#E84680',
    A3: '#10295C',
    A4: '#B70B24',
    teacher: '#354257',
  },
} as const

export const HYDRO_SIGNAL_FRAME_THEME: SlideFrameTheme = {
  fontSans: '"Inter", "DM Sans", system-ui, -apple-system, sans-serif',
  fontDisplay: '"Montserrat", "Space Grotesk", system-ui, sans-serif',
  cover: {
    bg: HYDRO_SIGNAL_TOKENS.coverBg,
    text: HYDRO_SIGNAL_TOKENS.coverInk,
    headerText: HYDRO_SIGNAL_TOKENS.coverAccent,
    headerBorder: HYDRO_SIGNAL_TOKENS.coverDivider,
    footerText: HYDRO_SIGNAL_TOKENS.coverMuted,
    footerBorder: HYDRO_SIGNAL_TOKENS.coverDivider,
  },
  default: {
    bg: HYDRO_SIGNAL_TOKENS.canvasBg,
    text: HYDRO_SIGNAL_TOKENS.inkPrimary,
    titleText: HYDRO_SIGNAL_TOKENS.coverBg,
    headerText: HYDRO_SIGNAL_TOKENS.accent,
    headerBorder: HYDRO_SIGNAL_TOKENS.border,
    footerText: HYDRO_SIGNAL_TOKENS.inkMuted,
    footerBorder: HYDRO_SIGNAL_TOKENS.border,
  },
  dark: {
    bg: HYDRO_SIGNAL_TOKENS.coverBg,
    text: HYDRO_SIGNAL_TOKENS.coverInk,
    titleText: HYDRO_SIGNAL_TOKENS.coverInk,
    headerText: HYDRO_SIGNAL_TOKENS.coverAccent,
    headerBorder: HYDRO_SIGNAL_TOKENS.coverDivider,
    footerText: HYDRO_SIGNAL_TOKENS.coverMuted,
    footerBorder: HYDRO_SIGNAL_TOKENS.coverDivider,
  },
}
