import { Check, ChevronLeft, ChevronRight, MousePointerClick } from 'lucide-react'
import type { RemoteInteractiveItem } from '@/features/remote-control'

interface SlideInteractivesViewProps {
  items: RemoteInteractiveItem[]
  disabled: boolean
  isFirstSlide: boolean
  isLastSlide: boolean
  onTrigger: (targetId: string) => void
  onPrev: () => void
  onNext: () => void
  onBackToControl: () => void
}

export function SlideInteractivesView({
  items,
  disabled,
  isFirstSlide,
  isLastSlide,
  onTrigger,
  onPrev,
  onNext,
  onBackToControl,
}: SlideInteractivesViewProps) {
  const tabs = items.filter((item) => item.group === 'tab')
  const actions = items.filter((item) => item.group === 'action')

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <main className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto px-4 py-4">
        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center rounded-xs border border-outline bg-graphite p-6 text-center">
            <MousePointerClick className="h-6 w-6 text-stone" />
            <p className="studio-heading mt-3 mb-1 text-sm font-semibold text-paper">
              Sin elementos interactivos en esta diapositiva
            </p>
            <p className="m-0 text-xs text-stone">
              Cuando pases a una lámina con pestañas, nodos o detalles
              desplegables, aparecerán aquí automáticamente.
            </p>
            <button
              type="button"
              onClick={onBackToControl}
              className="mt-4 cursor-pointer rounded-xs border border-outline bg-carbon px-4 py-2 text-xs font-semibold text-paper touch-manipulation active:bg-graphite-hover"
            >
              Volver a Control
            </button>
          </div>
        ) : (
          <>
            {tabs.length > 0 && (
              <section className="rounded-xs border border-outline bg-graphite p-3.5">
                <span className="mb-2.5 block font-mono text-[11px] tracking-wider text-stone uppercase">
                  Vistas / Pestañas
                </span>
                <div className="flex flex-wrap gap-2">
                  {tabs.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      disabled={disabled}
                      aria-pressed={item.active}
                      onClick={() => onTrigger(item.id)}
                      className={`inline-flex min-h-[44px] flex-1 basis-[110px] cursor-pointer items-center justify-center gap-1.5 rounded-xs border px-3 py-2 text-xs font-semibold transition-transform duration-75 touch-manipulation active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-35 ${
                        item.active
                          ? 'border-lime bg-lime text-carbon'
                          : 'border-outline bg-carbon text-paper active:bg-graphite-hover'
                      }`}
                    >
                      <span className="truncate">{item.label}</span>
                    </button>
                  ))}
                </div>
              </section>
            )}

            {actions.length > 0 && (
              <section className="rounded-xs border border-outline bg-graphite p-3.5">
                <span className="mb-2.5 block font-mono text-[11px] tracking-wider text-stone uppercase">
                  Nodos y controles ({actions.length})
                </span>
                <div className="flex flex-col gap-2">
                  {actions.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      disabled={disabled}
                      aria-pressed={item.active}
                      onClick={() => onTrigger(item.id)}
                      className={`flex min-h-[50px] w-full cursor-pointer items-center justify-between gap-3 rounded-xs border px-3.5 py-2.5 text-left text-xs font-medium transition-transform duration-75 touch-manipulation active:scale-[0.985] disabled:cursor-not-allowed disabled:opacity-35 ${
                        item.active
                          ? 'border-lime bg-carbon text-lime'
                          : 'border-outline bg-carbon text-paper active:bg-graphite-hover'
                      }`}
                    >
                      <span className="min-w-0 flex-1 leading-snug">
                        {item.label}
                      </span>
                      {item.active ? (
                        <Check className="h-4 w-4 shrink-0 text-lime" />
                      ) : (
                        <MousePointerClick className="h-4 w-4 shrink-0 text-stone" />
                      )}
                    </button>
                  ))}
                </div>
              </section>
            )}
          </>
        )}
      </main>

      {/* Barra inferior compacta para seguir navegando sin salir de Interactuar */}
      <footer className="shrink-0 border-t border-outline bg-carbon px-4 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))]">
        <div className="mx-auto grid w-full max-w-md grid-cols-2 gap-3">
          <button
            type="button"
            disabled={disabled || isFirstSlide}
            onClick={onPrev}
            className="flex min-h-[56px] cursor-pointer items-center justify-center gap-2 rounded-xs border border-outline bg-graphite px-4 text-sm font-semibold text-paper transition-transform duration-75 touch-manipulation active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-35"
          >
            <ChevronLeft className="h-4 w-4 shrink-0" />
            <span>Anterior</span>
          </button>
          <button
            type="button"
            disabled={disabled || isLastSlide}
            onClick={onNext}
            className="studio-heading flex min-h-[56px] cursor-pointer items-center justify-center gap-2 rounded-xs bg-lime px-4 text-sm font-bold text-carbon transition-transform duration-75 touch-manipulation active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-graphite disabled:text-stone disabled:opacity-40"
          >
            <span>Siguiente</span>
            <ChevronRight className="h-5 w-5 shrink-0" />
          </button>
        </div>
      </footer>
    </div>
  )
}
