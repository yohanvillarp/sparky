import { Hand, RotateCcw, ZoomIn, ZoomOut } from 'lucide-react'
import { type PointerEvent, useRef } from 'react'
import type {
  RemoteCommandType,
  RemoteViewportPayload,
  RemoteViewportZoom,
} from '@/features/remote-control'

const SLIDE_BASE_WIDTH = 1440
const SLIDE_BASE_HEIGHT = 810
const MIN_SCALE = 1
const MAX_SCALE = 3.5
const THROTTLE_MS = 24
const DOUBLE_TAP_WINDOW_MS = 280

interface TouchpadZoomViewProps {
  viewportZoom: RemoteViewportZoom
  disabled: boolean
  onSendCommand: (type: RemoteCommandType) => void
  onSendViewport: (payload: RemoteViewportPayload) => void
}

interface ActivePointer {
  x: number
  y: number
}

function distanceBetween(a: ActivePointer, b: ActivePointer): number {
  return Math.hypot(a.x - b.x, a.y - b.y)
}

export function TouchpadZoomView({
  viewportZoom,
  disabled,
  onSendCommand,
  onSendViewport,
}: TouchpadZoomViewProps) {
  const surfaceRef = useRef<HTMLDivElement>(null)
  const pointersRef = useRef<Map<number, ActivePointer>>(new Map())
  const pinchStartRef = useRef<{ distance: number; scale: number } | null>(null)
  const pendingDeltaRef = useRef<{ dx: number; dy: number }>({ dx: 0, dy: 0 })
  const lastEmitAtRef = useRef(0)
  const lastTapAtRef = useRef(0)
  const movedDuringTouchRef = useRef(false)

  const scale = viewportZoom.scale
  const isZoomed = scale > 1.01
  const canZoomIn = scale < MAX_SCALE - 0.05
  const canZoomOut = scale > MIN_SCALE + 0.05

  // Calcular cuadro indicador de posición actual dentro del mapa 16:9 del touchpad
  const boxWidthPct = 100 / scale
  const boxHeightPct = 100 / scale
  const maxPanX = (SLIDE_BASE_WIDTH * (scale - 1)) / 2
  const maxPanY = (SLIDE_BASE_HEIGHT * (scale - 1)) / 2
  const normX = maxPanX > 0 ? -viewportZoom.x / maxPanX : 0
  const normY = maxPanY > 0 ? -viewportZoom.y / maxPanY : 0
  const leftPct = 50 - boxWidthPct / 2 + normX * ((100 - boxWidthPct) / 2)
  const topPct = 50 - boxHeightPct / 2 + normY * ((100 - boxHeightPct) / 2)

  const flushDelta = (force = false) => {
    const now = Date.now()
    if (!force && now - lastEmitAtRef.current < THROTTLE_MS) return
    const { dx, dy } = pendingDeltaRef.current
    if (Math.abs(dx) < 0.0005 && Math.abs(dy) < 0.0005) return
    pendingDeltaRef.current = { dx: 0, dy: 0 }
    lastEmitAtRef.current = now
    onSendViewport({ dx, dy })
  }

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (disabled) return
    e.currentTarget.setPointerCapture(e.pointerId)
    pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY })
    movedDuringTouchRef.current = false

    if (pointersRef.current.size === 2) {
      const [p1, p2] = Array.from(pointersRef.current.values())
      pinchStartRef.current = {
        distance: Math.max(1, distanceBetween(p1, p2)),
        scale,
      }
    }
  }

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (disabled) return
    const prev = pointersRef.current.get(e.pointerId)
    if (!prev) return

    const next = { x: e.clientX, y: e.clientY }
    pointersRef.current.set(e.pointerId, next)

    if (pointersRef.current.size === 2 && pinchStartRef.current) {
      movedDuringTouchRef.current = true
      const now = Date.now()
      if (now - lastEmitAtRef.current < THROTTLE_MS) return
      const [p1, p2] = Array.from(pointersRef.current.values())
      const currentDistance = distanceBetween(p1, p2)
      const ratio = currentDistance / pinchStartRef.current.distance
      const nextScale = Math.max(
        MIN_SCALE,
        Math.min(MAX_SCALE, pinchStartRef.current.scale * ratio),
      )
      lastEmitAtRef.current = now
      onSendViewport({ scale: Math.round(nextScale * 100) / 100 })
      return
    }

    if (pointersRef.current.size === 1) {
      const rect = surfaceRef.current?.getBoundingClientRect()
      if (!rect || rect.width <= 0 || rect.height <= 0) return
      const moveX = next.x - prev.x
      const moveY = next.y - prev.y
      if (Math.hypot(moveX, moveY) > 2) {
        movedDuringTouchRef.current = true
      }

      if (!isZoomed) return

      pendingDeltaRef.current.dx += moveX / rect.width
      pendingDeltaRef.current.dy += moveY / rect.height
      flushDelta(false)
    }
  }

  const handlePointerUpOrCancel = (e: PointerEvent<HTMLDivElement>) => {
    if (pointersRef.current.has(e.pointerId)) {
      pointersRef.current.delete(e.pointerId)
    }
    if (pointersRef.current.size < 2) {
      pinchStartRef.current = null
    }
    flushDelta(true)

    // Doble toque rápido para alternar entre 1.0x y 2.0x
    if (
      !disabled &&
      e.type === 'pointerup' &&
      !movedDuringTouchRef.current &&
      pointersRef.current.size === 0
    ) {
      const now = Date.now()
      if (now - lastTapAtRef.current <= DOUBLE_TAP_WINDOW_MS) {
        lastTapAtRef.current = 0
        if (isZoomed) {
          onSendViewport({ reset: true })
        } else {
          onSendViewport({ scale: 2 })
        }
      } else {
        lastTapAtRef.current = now
      }
    }
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      {/* Área central del touchpad */}
      <main className="flex min-h-0 flex-1 flex-col gap-3 px-4 py-3">
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="inline-flex items-center gap-1.5 text-stone">
            <Hand className="h-3.5 w-3.5 text-lime" />
            <span>
              {isZoomed
                ? 'Arrastra para recorrer · Pellizca para zoom'
                : 'Acerca o haz doble toque para activar el touchpad'}
            </span>
          </span>
          <span className="shrink-0 rounded-xs border border-outline bg-graphite px-2 py-0.5 font-mono text-xs font-semibold text-lime tabular-nums">
            {scale.toFixed(1)}×
          </span>
        </div>

        {/* Superficie táctil principal */}
        <div
          ref={surfaceRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUpOrCancel}
          onPointerCancel={handlePointerUpOrCancel}
          className={`relative flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-xs border touch-none ${
            disabled
              ? 'border-outline bg-graphite/40 opacity-45'
              : isZoomed
                ? 'border-lime bg-graphite'
                : 'border-outline bg-graphite'
          }`}
        >
          {/* Retícula minimalista de referencia */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
          >
            <div className="absolute top-1/2 right-0 left-0 h-px bg-outline/60" />
            <div className="absolute top-0 bottom-0 left-1/2 w-px bg-outline/60" />
          </div>

          {/* Marco proporcional 16:9 con indicador del área visible actual */}
          <div className="pointer-events-none relative aspect-video w-[86%] max-w-[360px] rounded-xs border border-outline bg-carbon/60">
            <div
              style={{
                width: `${boxWidthPct}%`,
                height: `${boxHeightPct}%`,
                left: `${leftPct}%`,
                top: `${topPct}%`,
              }}
              className={`absolute rounded-xs border-2 transition-all duration-75 ${
                isZoomed
                  ? 'border-lime bg-lime/15'
                  : 'border-stone/60 bg-transparent'
              }`}
            />
          </div>

          <span className="pointer-events-none absolute right-3 bottom-2.5 font-mono text-[10px] tracking-wider text-stone uppercase">
            {isZoomed ? 'Touchpad activo' : 'Doble toque = 2.0×'}
          </span>
        </div>
      </main>

      {/* Dock inferior de controles de zoom en la zona del pulgar */}
      <footer className="shrink-0 border-t border-outline bg-carbon px-4 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))]">
        <div className="mx-auto grid w-full max-w-md grid-cols-3 gap-3">
          <button
            type="button"
            disabled={disabled || !canZoomOut}
            onClick={() => onSendCommand('zoom-out')}
            className="flex min-h-[76px] cursor-pointer flex-col items-center justify-center gap-1.5 rounded-xs border border-outline bg-graphite px-3 text-xs font-semibold text-paper transition-transform duration-75 touch-manipulation active:scale-[0.98] active:bg-graphite-hover disabled:cursor-not-allowed disabled:opacity-35 disabled:active:scale-100"
          >
            <ZoomOut className="h-5 w-5" />
            <span>Alejar</span>
          </button>

          <button
            type="button"
            disabled={disabled || !isZoomed}
            onClick={() => onSendCommand('zoom-reset')}
            className={`flex min-h-[76px] cursor-pointer flex-col items-center justify-center gap-1.5 rounded-xs border px-3 text-xs font-semibold transition-transform duration-75 touch-manipulation active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-35 disabled:active:scale-100 ${
              isZoomed
                ? 'border-lime bg-carbon text-lime active:bg-graphite'
                : 'border-outline bg-graphite text-stone'
            }`}
          >
            <RotateCcw className="h-5 w-5" />
            <span>Restaurar</span>
          </button>

          <button
            type="button"
            disabled={disabled || !canZoomIn}
            onClick={() => onSendCommand('zoom-in')}
            className="flex min-h-[76px] cursor-pointer flex-col items-center justify-center gap-1.5 rounded-xs bg-lime px-3 text-xs font-bold text-carbon transition-transform duration-75 touch-manipulation active:scale-[0.98] active:opacity-90 disabled:cursor-not-allowed disabled:bg-graphite disabled:text-stone disabled:opacity-40 disabled:active:scale-100"
          >
            <ZoomIn className="h-5 w-5" />
            <span>Acercar</span>
          </button>
        </div>
      </footer>
    </div>
  )
}
