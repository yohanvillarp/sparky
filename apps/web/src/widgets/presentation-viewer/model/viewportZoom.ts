import type {
  RemoteViewportPayload,
  RemoteViewportZoom,
} from '@/features/remote-control'
import { SLIDE_BASE_HEIGHT, SLIDE_BASE_WIDTH } from './useDeckScale'

export const MIN_ZOOM_SCALE = 1
export const MAX_ZOOM_SCALE = 3.5
export const ZOOM_STEP = 0.4

export const DEFAULT_VIEWPORT_ZOOM: RemoteViewportZoom = {
  scale: 1,
  x: 0,
  y: 0,
}

export function clampViewportZoom(
  scale: number,
  x: number,
  y: number,
): RemoteViewportZoom {
  const clampedScale = Math.max(
    MIN_ZOOM_SCALE,
    Math.min(MAX_ZOOM_SCALE, Math.round(scale * 100) / 100),
  )

  if (clampedScale <= 1.01) {
    return DEFAULT_VIEWPORT_ZOOM
  }

  const maxPanX = (SLIDE_BASE_WIDTH * (clampedScale - 1)) / 2
  const maxPanY = (SLIDE_BASE_HEIGHT * (clampedScale - 1)) / 2

  return {
    scale: clampedScale,
    x: Math.round(Math.max(-maxPanX, Math.min(maxPanX, x))),
    y: Math.round(Math.max(-maxPanY, Math.min(maxPanY, y))),
  }
}

export function stepViewportZoom(
  current: RemoteViewportZoom,
  delta: number,
): RemoteViewportZoom {
  return clampViewportZoom(current.scale + delta, current.x, current.y)
}

export function applyViewportUpdate(
  current: RemoteViewportZoom,
  payload: RemoteViewportPayload,
): RemoteViewportZoom {
  if (payload.reset) {
    return DEFAULT_VIEWPORT_ZOOM
  }

  const nextScale =
    typeof payload.scale === 'number' ? payload.scale : current.scale

  // Dirección natural de touchpad: deslizar hacia la derecha/abajo enfoca la parte derecha/inferior
  const panMultiplier = Math.max(1, nextScale)
  const nextX =
    current.x - (payload.dx ?? 0) * SLIDE_BASE_WIDTH * 0.9 * panMultiplier
  const nextY =
    current.y - (payload.dy ?? 0) * SLIDE_BASE_HEIGHT * 0.9 * panMultiplier

  return clampViewportZoom(nextScale, nextX, nextY)
}
