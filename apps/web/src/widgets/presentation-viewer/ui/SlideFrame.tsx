import type { ReactNode } from 'react'

export interface SlideFrameTheme {
  fontSans?: string
  fontDisplay?: string
  cover: {
    bg: string
    text: string
    headerText: string
    headerBorder: string
    footerText: string
    footerBorder: string
  }
  default: {
    bg: string
    text: string
    titleText: string
    headerText: string
    headerBorder: string
    footerText: string
    footerBorder: string
  }
  dark?: {
    bg: string
    text: string
    titleText: string
    headerText: string
    headerBorder: string
    footerText: string
    footerBorder: string
  }
}

const DEFAULT_SIGA_THEME: SlideFrameTheme = {
  cover: {
    bg: '#143d32',
    text: '#f9f8f1',
    headerText: '#bfd0c5',
    headerBorder: '#628577',
    footerText: '#bfd0c5',
    footerBorder: '#628577',
  },
  default: {
    bg: '#f8f7f2',
    text: '#17312a',
    titleText: '#163a30',
    headerText: '#437160',
    headerBorder: '#c6cfc8',
    footerText: '#617069',
    footerBorder: '#c6cfc8',
  },
}

interface SlideFrameProps {
  slideNumber: number
  totalSlides: number
  section: string
  brand?: string
  title: string
  footerLeft: string
  footerRightPrefix?: string
  variant?: 'default' | 'cover' | 'dark'
  dense?: boolean
  theme?: SlideFrameTheme
  children: ReactNode
}

export function SlideFrame({
  slideNumber,
  totalSlides,
  section,
  brand = 'UNAMAD · AUDITORÍA DE SISTEMAS',
  title,
  footerLeft,
  footerRightPrefix = 'CASO SIMULADO',
  variant = 'default',
  dense = false,
  theme = DEFAULT_SIGA_THEME,
  children,
}: SlideFrameProps) {
  const isCover = variant === 'cover'
  const isDark = variant === 'dark'
  const numStr = String(slideNumber).padStart(2, '0')
  const totalStr = String(totalSlides).padStart(2, '0')

  const palette = isCover
    ? { ...theme.cover, titleText: theme.cover.text }
    : isDark && theme.dark
      ? theme.dark
      : theme.default

  return (
    <section
      aria-label={`Diapositiva ${slideNumber}: ${title}`}
      style={{
        backgroundColor: palette.bg,
        color: palette.text,
        fontFamily: theme.fontSans,
      }}
      className="slide-enter relative flex h-full w-full flex-col overflow-hidden px-[68px] pt-[46px] pb-[20px]"
    >
      <header
        style={{
          borderColor: palette.headerBorder,
          color: palette.headerText,
        }}
        className="flex shrink-0 items-center justify-between border-b pb-[12px] text-[15px] font-bold tracking-[1.6px] uppercase"
      >
        <span>
          {numStr} / {section}
        </span>
        <span className="text-[14px] tracking-[1.1px]">{brand}</span>
      </header>

      {!isCover && (
        <h2
          style={{
            color: palette.titleText,
            fontFamily: theme.fontDisplay,
          }}
          className={`shrink-0 leading-[1.08] font-semibold tracking-[-1.2px] ${
            dense
              ? 'mt-[16px] mb-[14px] text-[44px]'
              : 'mt-[20px] mb-[18px] text-[46px]'
          }`}
        >
          {title}
        </h2>
      )}

      <div
        className={`slide-rise flex min-h-0 flex-1 flex-col overflow-x-hidden overflow-y-auto ${
          isCover ? 'justify-center' : 'justify-start'
        }`}
      >
        {children}
      </div>

      <footer
        style={{
          borderColor: palette.footerBorder,
          color: palette.footerText,
        }}
        className="mt-[14px] flex shrink-0 justify-between gap-[18px] border-t pt-[10px] text-[14px]"
      >
        <span className="min-w-0 truncate">{footerLeft}</span>
        <span className="shrink-0 whitespace-nowrap tabular-nums">
          {footerRightPrefix} · {numStr} / {totalStr}
        </span>
      </footer>
    </section>
  )
}
