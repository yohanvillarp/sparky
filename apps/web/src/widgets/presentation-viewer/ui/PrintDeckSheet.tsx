import type { ReactNode } from 'react'
import type { SlideMeta } from '@/entities/exposicion'
import { BRAND } from '@/shared/config'
import { SparkyMark } from '@/shared/ui'
import type { SlideRenderContext } from './PresentationDeck'

interface PrintDeckSheetProps {
  slides: SlideMeta[]
  renderSlide: (index: number, ctx: SlideRenderContext) => ReactNode
}

const NOOP_CONTEXT: SlideRenderContext = {
  goToSlide: () => {},
  onZoom: () => {},
}

export function PrintDeckSheet({ slides, renderSlide }: PrintDeckSheetProps) {
  const totalStr = String(slides.length).padStart(2, '0')

  return (
    <div aria-hidden="true" className="hidden print:block">
      {slides.map((slide, idx) => {
        const numStr = String(idx + 1).padStart(2, '0')
        return (
          <div key={slide.id} className="sparky-print-page">
            {/* Cabecera editorial A4 con logo Sparky siempre legible */}
            <div className="flex w-[277mm] items-center justify-between border-b border-[#dad8ce] pb-1.5">
              <div className="flex items-center gap-2">
                <SparkyMark className="h-4 w-4" />
                <span className="studio-heading text-[11px] font-semibold tracking-[-0.01em] text-[#171916]">
                  {BRAND.name}
                </span>
              </div>
              <span className="font-mono text-[9.5px] tracking-[0.08em] text-[#585c52] uppercase">
                {slide.section}
              </span>
            </div>

            {/* Lienzo 16:9 escalado exactamente al ancho útil de la hoja A4 */}
            <div className="sparky-print-slide-box">
              <div className="sparky-print-slide-canvas">
                {renderSlide(idx, NOOP_CONTEXT)}
              </div>
            </div>

            {/* Pie de hoja A4 equilibrado */}
            <div className="flex w-[277mm] items-center justify-between border-t border-[#dad8ce] pt-1.5 text-[9.5px] text-[#585c52]">
              <span className="truncate font-medium text-[#171916]">
                {slide.title}
              </span>
              <span className="shrink-0 font-mono tabular-nums">
                Hoja A4 · {numStr} / {totalStr}
              </span>
            </div>
          </div>
        )
      })}
    </div>
  )
}
