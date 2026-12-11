export type ScreenEffectType = 'none' | 'blackout' | 'whiteout' | 'dim' | 'qa'

export type RemoteCommandType =
  | 'next'
  | 'prev'
  | 'toggle-blackout'
  | 'set-screen-effect'
  | 'zoom-image'
  | 'close-zoom'
  | 'zoom-in'
  | 'zoom-out'
  | 'zoom-reset'
  | 'trigger-interactive'

export interface RemoteSlideImage {
  id: string
  label: string
}

export interface RemoteInteractiveItem {
  id: string
  label: string
  group: 'tab' | 'action'
  active: boolean
}

export interface RemoteViewportZoom {
  scale: number
  x: number
  y: number
}

export interface RemoteViewportPayload {
  dx?: number
  dy?: number
  scale?: number
  reset?: boolean
}

export interface DeckRemoteState {
  currentIndex: number
  totalSlides: number
  slideTitle: string
  slideSection: string
  notes: string
  blackout: boolean
  screenEffect: ScreenEffectType
  slideImages: RemoteSlideImage[]
  slideInteractives: RemoteInteractiveItem[]
  activeZoomImageId: string | null
  viewportZoom: RemoteViewportZoom
  updatedAt: number
  revision: number
  ackCommandId?: string
}

export interface RemoteCommandPayload {
  commandId: string
  type: RemoteCommandType
  imageId?: string
  effect?: ScreenEffectType
  targetId?: string
}

export interface NetworkCandidate {
  address: string
  interfaceName: string
  isVirtual: boolean
  priority: number
}

export interface SessionCredentials {
  sessionId: string
  viewerSecret: string
  controllerToken: string
}

export interface ControllerPresencePayload {
  connected: boolean
  connectedAt: number | null
}

const VALID_SCREEN_EFFECTS = new Set<string>([
  'none',
  'blackout',
  'whiteout',
  'dim',
  'qa',
])

const VALID_COMMAND_TYPES = new Set<string>([
  'next',
  'prev',
  'toggle-blackout',
  'set-screen-effect',
  'zoom-image',
  'close-zoom',
  'zoom-in',
  'zoom-out',
  'zoom-reset',
  'trigger-interactive',
])

export function isValidViewportPayload(
  payload: unknown,
): payload is RemoteViewportPayload {
  if (!payload || typeof payload !== 'object') return false
  const raw = payload as Record<string, unknown>

  if (raw.reset !== undefined && typeof raw.reset !== 'boolean') return false
  if (
    raw.dx !== undefined &&
    (typeof raw.dx !== 'number' || !Number.isFinite(raw.dx) || Math.abs(raw.dx) > 1.5)
  ) {
    return false
  }
  if (
    raw.dy !== undefined &&
    (typeof raw.dy !== 'number' || !Number.isFinite(raw.dy) || Math.abs(raw.dy) > 1.5)
  ) {
    return false
  }
  if (
    raw.scale !== undefined &&
    (typeof raw.scale !== 'number' ||
      !Number.isFinite(raw.scale) ||
      raw.scale < 1 ||
      raw.scale > 4)
  ) {
    return false
  }

  return (
    raw.reset === true ||
    raw.dx !== undefined ||
    raw.dy !== undefined ||
    raw.scale !== undefined
  )
}

export function isValidRemoteCommand(
  payload: unknown,
): payload is RemoteCommandPayload {
  if (!payload || typeof payload !== 'object') return false
  const candidate = payload as Record<string, unknown>
  if (
    typeof candidate.commandId !== 'string' ||
    candidate.commandId.trim().length < 4 ||
    candidate.commandId.length > 128
  ) {
    return false
  }
  if (
    typeof candidate.type !== 'string' ||
    !VALID_COMMAND_TYPES.has(candidate.type)
  ) {
    return false
  }
  if (candidate.type === 'zoom-image') {
    if (
      typeof candidate.imageId !== 'string' ||
      !/^[a-zA-Z0-9_-]{1,64}$/.test(candidate.imageId)
    ) {
      return false
    }
  }
  if (candidate.type === 'set-screen-effect') {
    if (
      typeof candidate.effect !== 'string' ||
      !VALID_SCREEN_EFFECTS.has(candidate.effect)
    ) {
      return false
    }
  }
  if (candidate.type === 'trigger-interactive') {
    if (
      typeof candidate.targetId !== 'string' ||
      !/^act-\d{1,2}$/.test(candidate.targetId)
    ) {
      return false
    }
  }
  return true
}

export function sanitizeDeckState(
  payload: unknown,
  previousRevision: number,
): DeckRemoteState | null {
  if (!payload || typeof payload !== 'object') return null
  const raw = payload as Record<string, unknown>

  const totalSlides =
    typeof raw.totalSlides === 'number' &&
    Number.isInteger(raw.totalSlides) &&
    raw.totalSlides >= 1 &&
    raw.totalSlides <= 1000
      ? raw.totalSlides
      : null

  if (totalSlides === null) return null

  const currentIndex =
    typeof raw.currentIndex === 'number' &&
    Number.isInteger(raw.currentIndex) &&
    raw.currentIndex >= 0 &&
    raw.currentIndex < totalSlides
      ? raw.currentIndex
      : null

  if (currentIndex === null) return null

  const slideTitle =
    typeof raw.slideTitle === 'string' ? raw.slideTitle.slice(0, 300) : ''
  const slideSection =
    typeof raw.slideSection === 'string' ? raw.slideSection.slice(0, 120) : ''
  const notes = typeof raw.notes === 'string' ? raw.notes.slice(0, 4000) : ''
  const rawEffect =
    typeof raw.screenEffect === 'string' &&
    VALID_SCREEN_EFFECTS.has(raw.screenEffect)
      ? (raw.screenEffect as ScreenEffectType)
      : raw.blackout
        ? 'blackout'
        : 'none'
  const blackout = rawEffect === 'blackout'
  const slideImages: RemoteSlideImage[] = Array.isArray(raw.slideImages)
    ? raw.slideImages
        .slice(0, 20)
        .filter(
          (item): item is { id: string; label: string } =>
            Boolean(item) &&
            typeof item === 'object' &&
            typeof (item as Record<string, unknown>).id === 'string' &&
            typeof (item as Record<string, unknown>).label === 'string',
        )
        .map((item) => ({
          id: item.id.slice(0, 64),
          label: item.label.slice(0, 140),
        }))
    : []
  const slideInteractives: RemoteInteractiveItem[] = Array.isArray(
    raw.slideInteractives,
  )
    ? raw.slideInteractives
        .slice(0, 24)
        .filter(
          (
            item,
          ): item is {
            id: string
            label: string
            group?: string
            active?: boolean
          } =>
            Boolean(item) &&
            typeof item === 'object' &&
            typeof (item as Record<string, unknown>).id === 'string' &&
            typeof (item as Record<string, unknown>).label === 'string',
        )
        .map((item) => ({
          id: item.id.slice(0, 32),
          label: item.label.slice(0, 90),
          group: item.group === 'tab' ? 'tab' : 'action',
          active: Boolean(item.active),
        }))
    : []
  const activeZoomImageId =
    typeof raw.activeZoomImageId === 'string' &&
    raw.activeZoomImageId.length <= 64
      ? raw.activeZoomImageId
      : null
  const rawZoom =
    raw.viewportZoom && typeof raw.viewportZoom === 'object'
      ? (raw.viewportZoom as Record<string, unknown>)
      : null
  const zoomScale =
    rawZoom &&
    typeof rawZoom.scale === 'number' &&
    Number.isFinite(rawZoom.scale)
      ? Math.max(1, Math.min(4, rawZoom.scale))
      : 1
  const zoomX =
    rawZoom && typeof rawZoom.x === 'number' && Number.isFinite(rawZoom.x)
      ? Math.max(-2000, Math.min(2000, rawZoom.x))
      : 0
  const zoomY =
    rawZoom && typeof rawZoom.y === 'number' && Number.isFinite(rawZoom.y)
      ? Math.max(-2000, Math.min(2000, rawZoom.y))
      : 0
  const ackCommandId =
    typeof raw.ackCommandId === 'string' && raw.ackCommandId.length <= 128
      ? raw.ackCommandId
      : undefined

  return {
    currentIndex,
    totalSlides,
    slideTitle,
    slideSection,
    notes,
    blackout,
    screenEffect: rawEffect,
    slideImages,
    slideInteractives,
    activeZoomImageId,
    viewportZoom: { scale: zoomScale, x: zoomX, y: zoomY },
    updatedAt: Date.now(),
    revision: previousRevision + 1,
    ...(ackCommandId ? { ackCommandId } : {}),
  }
}
