import { useMemo, useState } from 'react'
import { ArrowUpRight, Lock, LockOpen, RotateCcw, X } from 'lucide-react'
import type { SlideMeta } from '@/entities/exposicion'
import {
  ContextMenu,
  type ContextMenuEntry,
  type ContextMenuPosition,
} from '@/shared/ui'

interface OverviewModalProps {
  slides: SlideMeta[]
  currentIndex: number
  blockedSlides: ReadonlySet<number>
  canBlockSlide: (index: number) => boolean
  onSelect: (index: number) => void
  onToggleBlock: (index: number) => void
  onClearBlocked: () => void
  onClose: () => void
}

interface SlideContextState {
  index: number
  position: ContextMenuPosition
}

export function OverviewModal({
  slides,
  currentIndex,
  blockedSlides,
  canBlockSlide,
  onSelect,
  onToggleBlock,
  onClearBlocked,
  onClose,
}: OverviewModalProps) {
  const [contextState, setContextState] = useState<SlideContextState | null>(
    null,
  )

  const blockedCount = blockedSlides.size

  const contextEntries = useMemo<ContextMenuEntry[]>(() => {
    if (!contextState) return []
    const idx = contextState.index
    const isBlocked = blockedSlides.has(idx)
    const allowBlock = canBlockSlide(idx)

    const entries: ContextMenuEntry[] = [
      {
        id: 'go-to-slide',
        label: 'Ir a esta diapositiva',
        icon: <ArrowUpRight className="h-3.5 w-3.5" />,
        disabled: isBlocked,
        onSelect: () => {
          onSelect(idx)
          onClose()
        },
      },
      {
        id: 'toggle-block',
        label: isBlocked
          ? 'Desbloquear diapositiva'
          : 'Bloquear diapositiva',
        icon: isBlocked ? (
          <LockOpen className="h-3.5 w-3.5" />
        ) : (
          <Lock className="h-3.5 w-3.5" />
        ),
        tone: isBlocked ? 'accent' : 'default',
        disabled: !isBlocked && !allowBlock,
        onSelect: () => {
          onToggleBlock(idx)
        },
      },
    ]

    if (blockedCount > 0) {
      entries.push(
        { type: 'separator', id: 'sep-reset' },
        {
          id: 'clear-blocked',
          label: `Desbloquear todas (${blockedCount})`,
          icon: <RotateCcw className="h-3.5 w-3.5" />,
          onSelect: onClearBlocked,
        },
      )
    }

    return entries
  }, [
    blockedCount,
    blockedSlides,
    canBlockSlide,
    contextState,
    onClearBlocked,
    onClose,
    onSelect,
    onToggleBlock,
  ])

  const contextSlide =
    contextState !== null ? slides[contextState.index] : undefined

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Índice de diapositivas"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          setContextState(null)
          onClose()
        }
      }}
      className="fixed inset-0 z-40 flex items-center justify-center bg-carbon/92 p-6"
    >
      <div className="relative max-h-[90vh] w-[min(1040px,92vw)] overflow-auto rounded-xs border border-outline bg-carbon p-6 text-paper shadow-2xl">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-outline pb-4">
          <div className="min-w-0">
            <h3 className="studio-heading m-0 text-xl font-semibold text-paper">
              Índice de diapositivas
            </h3>
            <p className="mt-1 text-xs text-stone">
              Clic derecho sobre una diapositiva para bloquearla u omitirla en
              la exposición.
            </p>
          </div>

          <div className="flex items-center gap-2">
            {blockedCount > 0 && (
              <button
                type="button"
                onClick={onClearBlocked}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xs border border-outline bg-graphite px-2.5 py-1.5 text-xs font-medium text-paper transition-colors hover:border-stone hover:bg-graphite-hover"
              >
                <RotateCcw className="h-3.5 w-3.5 text-lime" />
                <span>
                  Desbloquear todas ({blockedCount})
                </span>
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                setContextState(null)
                onClose()
              }}
              aria-label="Cerrar índice"
              className="inline-flex cursor-pointer items-center justify-center rounded-xs border border-outline bg-graphite p-2 text-paper transition-colors hover:border-stone"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5 md:grid-cols-4">
          {slides.map((slide, idx) => {
            const isActive = idx === currentIndex
            const isBlocked = blockedSlides.has(idx)
            const isContextTarget = contextState?.index === idx

            return (
              <button
                key={slide.id}
                type="button"
                onClick={(e) => {
                  if (isBlocked) {
                    setContextState({
                      index: idx,
                      position: { x: e.clientX, y: e.clientY },
                    })
                    return
                  }
                  onSelect(idx)
                  onClose()
                }}
                onContextMenu={(e) => {
                  e.preventDefault()
                  setContextState({
                    index: idx,
                    position: { x: e.clientX, y: e.clientY },
                  })
                }}
                className={`relative min-h-[88px] cursor-pointer rounded-xs border p-3.5 text-left transition-colors ${
                  isBlocked
                    ? 'border-dashed border-outline bg-carbon text-stone/65 hover:border-stone hover:bg-graphite/50'
                    : isActive
                      ? 'border-lime bg-lime text-carbon'
                      : 'border-outline bg-graphite text-paper hover:border-stone hover:bg-graphite-hover'
                } ${isContextTarget ? 'ring-1 ring-lime' : ''}`}
              >
                <div className="mb-1.5 flex items-center justify-between gap-2">
                  <span
                    className={`truncate font-mono text-xs ${
                      isBlocked
                        ? 'text-stone/60'
                        : isActive
                          ? 'font-semibold text-carbon/75'
                          : 'text-stone'
                    }`}
                  >
                    {slide.id} · {slide.section}
                  </span>

                  {isBlocked && (
                    <span
                      title="Diapositiva bloqueada (se omitirá al avanzar)"
                      className="inline-flex shrink-0 items-center gap-1 rounded-xs border border-outline bg-graphite px-1.5 py-0.5 font-mono text-[10px] text-stone"
                    >
                      <Lock className="h-2.5 w-2.5" />
                      <span>Omitida</span>
                    </span>
                  )}
                </div>

                <span
                  className={`block text-sm leading-snug font-medium ${
                    isBlocked ? 'line-through decoration-stone/50' : ''
                  }`}
                >
                  {slide.title}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      <ContextMenu
        position={contextState?.position ?? null}
        entries={contextEntries}
        header={
          contextSlide
            ? `${contextSlide.id} · ${contextSlide.section}`
            : undefined
        }
        ariaLabel="Opciones de diapositiva"
        onClose={() => setContextState(null)}
      />
    </div>
  )
}
