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

export interface NetworkInterfaceOption {
  address: string
  interfaceName: string
  isVirtual: boolean
  priority: number
}

export type ViewerServerStatus =
  | 'idle'
  | 'connecting'
  | 'ready'
  | 'reconnecting'
  | 'error'

export type MobileConnectionStatus =
  | 'missing-token'
  | 'connecting'
  | 'connected'
  | 'reconnecting'
  | 'disconnected'
  | 'viewer-offline'
  | 'invalid-token'
  | 'kicked'
  | 'session-ended'

export function isPrivateOrLocalHostname(hostname: string): boolean {
  const h = hostname.trim().toLowerCase()
  if (!h || h === 'localhost' || h === '0.0.0.0' || h === '::1') return true
  if (h.startsWith('127.') || h.startsWith('10.') || h.startsWith('192.168.')) {
    return true
  }
  const parts = h.split('.').map(Number)
  if (parts.length === 4 && parts.every((n) => !Number.isNaN(n))) {
    return parts[0] === 172 && parts[1] >= 16 && parts[1] <= 31
  }
  return false
}

export function isPublicDeploymentOrigin(): boolean {
  if (typeof window === 'undefined') return false
  return !isPrivateOrLocalHostname(window.location.hostname)
}

export function isDisallowedQrHost(host: string): boolean {
  const normalized = host.trim().toLowerCase()
  if (!normalized) return true
  if (normalized === 'localhost' || normalized === '0.0.0.0' || normalized === '::1') {
    return true
  }
  if (normalized.startsWith('127.')) return true
  return false
}

export function isValidLanHostInput(host: string): boolean {
  const trimmed = host.trim()
  if (isDisallowedQrHost(trimmed)) return false
  // IPv4 o hostname LAN simple sin espacios ni protocolo
  return /^[a-zA-Z0-9.-]+$/.test(trimmed)
}

export function buildRemoteUrl(host: string, token: string): string | null {
  const trimmedHost = host.trim()
  if (!token || !isValidLanHostInput(trimmedHost)) return null
  const protocol = window.location.protocol === 'https:' ? 'https:' : 'http:'
  const port = window.location.port ? `:${window.location.port}` : ''
  return `${protocol}//${trimmedHost}${port}/control?token=${encodeURIComponent(token)}`
}

export function createCommandId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    const bytes = new Uint8Array(12)
    crypto.getRandomValues(bytes)
    let hex = ''
    for (const byte of bytes) {
      hex += byte.toString(16).padStart(2, '0')
    }
    return `cmd_${hex}`
  }
  return `cmd_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`
}
