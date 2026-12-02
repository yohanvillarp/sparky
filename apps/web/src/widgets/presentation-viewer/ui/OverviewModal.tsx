import { X } from 'lucide-react'
import type { SlideMeta } from '@/entities/exposicion'

interface OverviewModalProps {
  slides: SlideMeta[]
  currentIndex: number
  onSelect: (index: number) => void
  onClose: () => void
}

export function OverviewModal({
  slides,
  currentIndex,
  onSelect,
  onClose,
}: OverviewModalProps) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Índice de diapositivas"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
      className="fixed inset-0 z-40 flex items-center justify-center bg-carbon/92 p-6"
    >
      <div className="relative max-h-[90vh] w-[min(1040px,92vw)] overflow-auto rounded-xs border border-outline bg-carbon p-6 text-paper shadow-2xl">
        <div className="mb-5 flex items-center justify-between border-b border-outline pb-4">
          <h3 className="studio-heading m-0 text-xl font-semibold text-paper">
            Índice de diapositivas
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar índice"
            className="inline-flex cursor-pointer items-center justify-center rounded-xs border border-outline bg-graphite p-2 text-paper transition-colors hover:border-stone"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-2.5 md:grid-cols-4">
          {slides.map((slide, idx) => {
            const isActive = idx === currentIndex
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => {
                  onSelect(idx)
                  onClose()
                }}
                className={`min-h-[88px] cursor-pointer rounded-xs border p-3.5 text-left transition-colors ${
                  isActive
                    ? 'border-lime bg-lime text-carbon'
                    : 'border-outline bg-graphite text-paper hover:border-stone hover:bg-graphite-hover'
                }`}
              >
                <span
                  className={`mb-1.5 block font-mono text-xs ${
                    isActive ? 'font-semibold text-carbon/75' : 'text-stone'
                  }`}
                >
                  {slide.id} · {slide.section}
                </span>
                <span className="block text-sm leading-snug font-medium">
                  {slide.title}
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
