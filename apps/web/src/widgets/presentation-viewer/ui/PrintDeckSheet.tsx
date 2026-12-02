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
  return (
    <div
      aria-hidden="true"
      className="hidden print:block"
    >
      {slides.map((slide, idx) => (
        <div key={slide.id} className="sparky-print-slide">
          {renderSlide(idx, NOOP_CONTEXT)}
          {/* Sello discreto de identidad Sparky en exportación PDF */}
          <div className="pointer-events-none absolute top-[14px] right-[68px] z-20 flex items-center gap-1.5 opacity-75">
            <SparkyMark className="h-3.5 w-3.5" />
            <span className="font-mono text-[10px] tracking-[0.14em] uppercase">
              {BRAND.name}
            </span>
          </div>
        </div>
      ))}
    </div>
  )
}
