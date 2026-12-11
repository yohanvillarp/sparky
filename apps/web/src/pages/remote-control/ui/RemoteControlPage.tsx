import {
  ChevronLeft,
  ChevronRight,
  MousePointerClick,
  Move,
  RefreshCw,
  SlidersHorizontal,
  StickyNote,
  WifiOff,
} from 'lucide-react'
import { useState } from 'react'
import { useSearchParams } from 'react-router'
import {
  type MobileConnectionStatus,
  type ScreenEffectType,
  useMobileRemote,
} from '@/features/remote-control'
import { BRAND } from '@/shared/config'
import { SparkyLoader, SparkyMark, SparkyMascot } from '@/shared/ui'
import { ScreenEffectControl } from './ScreenEffectControl'
import { SlideImagesSection } from './SlideImagesSection'
import { SlideInteractivesView } from './SlideInteractivesView'
import { TouchpadZoomView } from './TouchpadZoomView'

function getStatusMeta(status: MobileConnectionStatus): {
  label: string
  tone: 'connected' | 'pending' | 'offline'
  detail: string | null
  canRetry: boolean
} {
  switch (status) {
    case 'connected':
      return {
        label: 'Conectado',
        tone: 'connected',
        detail: null,
        canRetry: false,
      }
    case 'connecting':
      return {
        label: 'Conectando…',
        tone: 'pending',
        detail: 'Estableciendo enlace con el visor de Sparky en la red local.',
        canRetry: false,
      }
    case 'reconnecting':
      return {
        label: 'Reconectando…',
        tone: 'pending',
        detail:
          'Se perdió la señal temporalmente. Los controles se reactivarán al recuperar la conexión.',
        canRetry: true,
      }
    case 'disconnected':
      return {
        label: 'Sin conexión',
        tone: 'offline',
        detail:
          'Verifica que el Wi-Fi o punto de acceso esté activo en la misma red que la computadora.',
        canRetry: true,
      }
    case 'viewer-offline':
      return {
        label: 'Visor en espera',
        tone: 'pending',
        detail:
          'El visor de la computadora se desconectó temporalmente. Esperando sincronización…',
        canRetry: true,
      }
    case 'invalid-token':
      return {
        label: 'Sesión inválida',
        tone: 'offline',
        detail:
          'Este enlace no corresponde a una sesión activa. Escanea un nuevo código QR desde Sparky.',
        canRetry: false,
      }
    case 'kicked':
      return {
        label: 'Desconectado',
        tone: 'offline',
        detail:
          'El dispositivo fue desconectado desde la computadora. Escanea el QR nuevamente si deseas volver a vincularlo.',
        canRetry: false,
      }
    case 'session-ended':
      return {
        label: 'Sesión finalizada',
        tone: 'offline',
        detail:
          'La sesión de control remoto fue cerrada desde el visor de Sparky.',
        canRetry: false,
      }
    case 'missing-token':
      return {
        label: 'Sin código de sesión',
        tone: 'offline',
        detail:
          'Abre este control escaneando el código QR desde el visor de presentaciones de Sparky.',
        canRetry: false,
      }
  }
}

export function RemoteControlPage() {
  const [searchParams] = useSearchParams()
  const token = searchParams.get('token')
  const {
    status,
    deckState,
    canSendCommands,
    sendCommand,
    sendViewport,
    reconnectNow,
  } = useMobileRemote(token)
  const [notesExpanded, setNotesExpanded] = useState(true)
  const [activeMode, setActiveMode] = useState<
    'control' | 'interact' | 'touchpad'
  >('control')

  const statusMeta = getStatusMeta(status)
  const totalSlides = deckState?.totalSlides ?? 0
  const currentIndex = deckState?.currentIndex ?? 0
  const hasSlide = deckState !== null && totalSlides > 0
  const isFirstSlide = !hasSlide || currentIndex <= 0
  const isLastSlide = !hasSlide || currentIndex >= totalSlides - 1
  const slideInteractives = deckState?.slideInteractives ?? []
  const activeEffect: ScreenEffectType =
    deckState?.screenEffect ?? (deckState?.blackout ? 'blackout' : 'none')
  const effectBadgeLabel: Record<Exclude<ScreenEffectType, 'none'>, string> = {
    blackout: 'OSCURECIDA',
    whiteout: 'EN BLANCO',
    dim: 'ATENUADA',
    qa: 'PREGUNTAS',
  }
  const viewportZoom = deckState?.viewportZoom ?? { scale: 1, x: 0, y: 0 }
  const isViewportZoomed = viewportZoom.scale > 1.01
  const hasNotes = Boolean(deckState?.notes?.trim())
  const progressPct = hasSlide ? ((currentIndex + 1) / totalSlides) * 100 : 0

  const isTerminalState =
    status === 'missing-token' ||
    status === 'invalid-token' ||
    status === 'kicked' ||
    status === 'session-ended'

  return (
    <div className="studio-root flex h-dvh max-h-dvh w-full flex-col overflow-x-hidden bg-carbon text-paper select-none">
      {/* Barra superior compacta con safe-area */}
      <header className="shrink-0 border-b border-outline bg-carbon px-4 pt-[max(0.75rem,env(safe-area-inset-top))] pb-3">
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2">
            <SparkyMark className="h-4 w-4 shrink-0" />
            <span className="studio-heading text-sm font-semibold tracking-tight text-paper">
              {BRAND.name}
            </span>
          </div>

          <div
            role="status"
            aria-live="polite"
            className="inline-flex shrink-0 items-center gap-2 rounded-xs border border-outline bg-graphite px-2.5 py-1 text-xs"
          >
            <span
              className={`h-2 w-2 rounded-full ${
                statusMeta.tone === 'connected'
                  ? 'bg-lime'
                  : statusMeta.tone === 'pending'
                    ? 'bg-paper'
                    : 'bg-stone'
              }`}
            />
            <span
              className={
                statusMeta.tone === 'connected'
                  ? 'font-medium text-paper'
                  : 'text-stone'
              }
            >
              {statusMeta.label}
            </span>
          </div>
        </div>

        {/* Posición y progreso (ocultos en estados terminales para no confundir con datos antiguos) */}
        {!isTerminalState && (
          <>
            <div className="mt-3 flex items-center justify-between gap-3">
              <span className="font-mono text-sm font-medium text-paper tabular-nums">
                {hasSlide ? `${currentIndex + 1} / ${totalSlides}` : '— / —'}
              </span>
              {deckState?.slideSection ? (
                <span className="truncate text-xs text-stone">
                  {deckState.slideSection}
                </span>
              ) : null}
            </div>

            <div className="mt-2 h-[3px] w-full bg-outline">
              <div
                className="h-full bg-lime transition-[width] duration-150 ease-out"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </>
        )}

        {/* Selector de pantalla: Control principal, Interactuar y Zoom / Touchpad */}
        {!isTerminalState && (
          <div
            role="tablist"
            aria-label="Modo del control remoto"
            className="mt-3 grid grid-cols-3 gap-1.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeMode === 'control'}
              onClick={() => setActiveMode('control')}
              className={`flex min-h-[38px] cursor-pointer items-center justify-center gap-1.5 rounded-xs border px-2 text-xs font-semibold transition-colors touch-manipulation ${
                activeMode === 'control'
                  ? 'border-lime bg-lime text-carbon'
                  : 'border-outline bg-graphite text-paper active:bg-graphite-hover'
              }`}
            >
              <SlidersHorizontal className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">Control</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeMode === 'interact'}
              onClick={() => setActiveMode('interact')}
              className={`flex min-h-[38px] cursor-pointer items-center justify-center gap-1.5 rounded-xs border px-2 text-xs font-semibold transition-colors touch-manipulation ${
                activeMode === 'interact'
                  ? 'border-lime bg-lime text-carbon'
                  : slideInteractives.length > 0
                    ? 'border-outline bg-graphite text-paper active:bg-graphite-hover'
                    : 'border-outline bg-carbon text-stone'
              }`}
            >
              <MousePointerClick className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">
                {slideInteractives.length > 0
                  ? `Panel (${slideInteractives.length})`
                  : 'Panel'}
              </span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeMode === 'touchpad'}
              onClick={() => setActiveMode('touchpad')}
              className={`flex min-h-[38px] cursor-pointer items-center justify-center gap-1.5 rounded-xs border px-2 text-xs font-semibold transition-colors touch-manipulation ${
                activeMode === 'touchpad'
                  ? 'border-lime bg-lime text-carbon'
                  : isViewportZoomed
                    ? 'border-lime bg-graphite text-lime'
                    : 'border-outline bg-graphite text-paper active:bg-graphite-hover'
              }`}
            >
              <Move className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">
                {isViewportZoomed
                  ? `${viewportZoom.scale.toFixed(1)}×`
                  : 'Zoom'}
              </span>
            </button>
          </div>
        )}
      </header>

      {activeMode === 'touchpad' && hasSlide && !isTerminalState ? (
        <TouchpadZoomView
          viewportZoom={viewportZoom}
          disabled={!canSendCommands}
          onSendCommand={(type) => sendCommand(type)}
          onSendViewport={sendViewport}
        />
      ) : activeMode === 'interact' && hasSlide && !isTerminalState ? (
        <SlideInteractivesView
          items={slideInteractives}
          disabled={!canSendCommands}
          isFirstSlide={isFirstSlide}
          isLastSlide={isLastSlide}
          onTrigger={(targetId) =>
            sendCommand('trigger-interactive', { targetId })
          }
          onPrev={() => sendCommand('prev')}
          onNext={() => sendCommand('next')}
          onBackToControl={() => setActiveMode('control')}
        />
      ) : (
        <>
          {/* Zona media: estado / título de diapositiva / notas */}
          <main className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto px-4 py-4">
        {status === 'connecting' && !hasSlide ? (
          <div className="flex flex-1 items-center justify-center">
            <SparkyLoader
              variant="panel"
              mood="connecting"
              label="Conectando con Sparky…"
              detail="Sincronizando diapositiva actual."
              className="w-full max-w-xs"
            />
          </div>
        ) : (
          statusMeta.detail && (
            <div className="rounded-xs border border-outline bg-graphite p-3.5">
              <div className="flex items-start gap-3">
                {isTerminalState ? (
                  <SparkyMascot mood="offline" size="sm" />
                ) : (
                  <WifiOff className="mt-0.5 h-4 w-4 shrink-0 text-stone" />
                )}
                <div className="min-w-0 flex-1">
                  <p className="m-0 text-xs leading-relaxed text-paper">
                    {statusMeta.detail}
                  </p>
                  {statusMeta.canRetry && (
                    <button
                      type="button"
                      onClick={reconnectNow}
                      className="mt-2.5 inline-flex cursor-pointer items-center gap-1.5 rounded-xs border border-outline bg-carbon px-3 py-1.5 text-xs font-medium text-paper touch-manipulation active:bg-graphite-hover"
                    >
                      <RefreshCw className="h-3.5 w-3.5" />
                      <span>Reintentar conexión</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          )
        )}

        {hasSlide && !isTerminalState && (
          <>
            <section className="shrink-0 rounded-xs border border-outline bg-graphite p-4">
              <div className="flex items-start justify-between gap-2">
                <h1 className="studio-heading m-0 text-lg leading-snug font-semibold text-paper">
                  {deckState.slideTitle || `Diapositiva ${currentIndex + 1}`}
                </h1>
                {activeEffect !== 'none' && (
                  <span className="shrink-0 rounded-xs border border-lime bg-carbon px-2 py-0.5 font-mono text-[11px] font-medium text-lime">
                    {effectBadgeLabel[activeEffect]}
                  </span>
                )}
              </div>
            </section>

            {hasNotes && (
              <section
                className={`flex flex-col rounded-xs border border-outline bg-graphite ${
                  notesExpanded ? 'min-h-0 flex-1' : 'shrink-0'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setNotesExpanded((prev) => !prev)}
                  className={`flex w-full shrink-0 cursor-pointer items-center justify-between gap-2 px-3.5 py-2.5 text-left text-xs font-medium text-stone touch-manipulation active:bg-graphite-hover ${
                    notesExpanded ? 'border-b border-outline' : ''
                  }`}
                >
                  <span className="inline-flex items-center gap-1.5 text-paper">
                    <StickyNote className="h-3.5 w-3.5 text-lime" />
                    <span>Notas del expositor</span>
                  </span>
                  <span className="font-mono text-[11px] text-stone">
                    {notesExpanded ? 'Ocultar' : 'Mostrar'}
                  </span>
                </button>
                {notesExpanded && (
                  <div className="min-h-0 flex-1 overflow-y-auto px-3.5 py-3">
                    <p className="m-0 text-sm leading-relaxed text-paper/95 whitespace-pre-line">
                      {deckState.notes}
                    </p>
                  </div>
                )}
              </section>
            )}
          </>
        )}
      </main>

      {/* Zona inferior de control físico para una sola mano (oculta si la sesión terminó) */}
      {!isTerminalState && (
        <footer className="shrink-0 border-t border-outline bg-carbon px-4 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))]">
          <div className="mx-auto flex w-full max-w-md flex-col gap-3">
            {/* Imágenes ampliables de la diapositiva en zona del pulgar */}
            {hasSlide && (
              <SlideImagesSection
                images={deckState.slideImages ?? []}
                activeZoomImageId={deckState.activeZoomImageId ?? null}
                disabled={!canSendCommands}
                onZoomImage={(imageId) => sendCommand('zoom-image', { imageId })}
                onCloseZoom={() => sendCommand('close-zoom')}
              />
            )}
            {/* Fila secundaria: Anterior y Split-button de efectos de pantalla */}
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                disabled={!canSendCommands || isFirstSlide}
                onClick={() => sendCommand('prev')}
                className="flex min-h-[68px] cursor-pointer items-center justify-center gap-2 rounded-xs border border-outline bg-graphite px-4 text-base font-semibold text-paper transition-transform duration-75 touch-manipulation active:scale-[0.98] active:bg-graphite-hover disabled:cursor-not-allowed disabled:opacity-35 disabled:active:scale-100"
              >
                <ChevronLeft className="h-5 w-5 shrink-0" />
                <span>Anterior</span>
              </button>

              <ScreenEffectControl
                activeEffect={activeEffect}
                disabled={!canSendCommands}
                onApplyEffect={(effect) =>
                  sendCommand('set-screen-effect', { effect })
                }
              />
            </div>

            {/* Acción principal: Avanzar (máximo protagonismo, acento lime) */}
            <button
              type="button"
              disabled={!canSendCommands || isLastSlide}
              onClick={() => sendCommand('next')}
              className="studio-heading flex min-h-[112px] w-full cursor-pointer items-center justify-center gap-3 rounded-xs bg-lime px-6 text-xl font-bold text-carbon transition-transform duration-75 touch-manipulation active:scale-[0.985] active:opacity-90 disabled:cursor-not-allowed disabled:bg-graphite disabled:text-stone disabled:opacity-45 disabled:active:scale-100"
            >
              <span>Siguiente</span>
              <ChevronRight className="h-7 w-7 shrink-0" />
            </button>
          </div>
        </footer>
      )}
        </>
      )}
    </div>
  )
}
