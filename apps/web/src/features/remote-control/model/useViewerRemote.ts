import { useCallback, useEffect, useRef, useState } from 'react'
import { io, type Socket } from 'socket.io-client'
import type { SlideMeta } from '@/entities/exposicion'
import {
  buildRemoteUrl,
  isPublicDeploymentOrigin,
  type NetworkInterfaceOption,
  type RemoteCommandPayload,
  type RemoteInteractiveItem,
  type RemoteSlideImage,
  type RemoteViewportPayload,
  type RemoteViewportZoom,
  type ScreenEffectType,
  type ViewerServerStatus,
} from './types'

interface UseViewerRemoteOptions {
  slides: SlideMeta[]
  currentIndex: number
  screenEffect: ScreenEffectType
  slideImages: RemoteSlideImage[]
  slideInteractives: RemoteInteractiveItem[]
  activeZoomImageId: string | null
  viewportZoom: RemoteViewportZoom
  onCommand: (command: RemoteCommandPayload) => void
  onViewportUpdate: (payload: RemoteViewportPayload) => void
}

interface SessionCredentials {
  sessionId: string
  viewerSecret: string
  controllerToken: string
}

const SESSION_STORAGE_KEY = 'sparky:remote-viewer-session'

function readStoredSession(): SessionCredentials | null {
  try {
    const raw = window.sessionStorage.getItem(SESSION_STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as Partial<SessionCredentials>
    if (
      typeof parsed.sessionId === 'string' &&
      typeof parsed.viewerSecret === 'string' &&
      typeof parsed.controllerToken === 'string'
    ) {
      return {
        sessionId: parsed.sessionId,
        viewerSecret: parsed.viewerSecret,
        controllerToken: parsed.controllerToken,
      }
    }
    return null
  } catch {
    return null
  }
}

function writeStoredSession(creds: SessionCredentials | null): void {
  try {
    if (!creds) {
      window.sessionStorage.removeItem(SESSION_STORAGE_KEY)
    } else {
      window.sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(creds))
    }
  } catch {
    // Ignorar si sessionStorage no está disponible
  }
}

interface NetworkResponse {
  interfaces: NetworkInterfaceOption[]
  recommendedIp: string | null
}

export interface UseViewerRemoteReturn {
  serverStatus: ViewerServerStatus
  errorMessage: string | null
  hasActiveSession: boolean
  controllerConnected: boolean
  isPublicOrigin: boolean
  interfaces: NetworkInterfaceOption[]
  selectedIp: string
  remoteUrl: string | null
  setSelectedIp: (ip: string) => void
  refreshNetwork: () => Promise<void>
  startSession: () => void
  disconnectController: () => void
  endSession: () => void
}

export function useViewerRemote({
  slides,
  currentIndex,
  screenEffect,
  slideImages,
  slideInteractives,
  activeZoomImageId,
  viewportZoom,
  onCommand,
  onViewportUpdate,
}: UseViewerRemoteOptions): UseViewerRemoteReturn {
  const [serverStatus, setServerStatus] = useState<ViewerServerStatus>('idle')
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [credentials, setCredentials] = useState<SessionCredentials | null>(null)
  const [controllerConnected, setControllerConnected] = useState(false)
  const [interfaces, setInterfaces] = useState<NetworkInterfaceOption[]>([])
  const [selectedIp, setSelectedIp] = useState('')

  const socketRef = useRef<Socket | null>(null)
  const credentialsRef = useRef<SessionCredentials | null>(null)
  const onCommandRef = useRef(onCommand)
  const onViewportUpdateRef = useRef(onViewportUpdate)
  const processedCommandsRef = useRef<Set<string>>(new Set())
  const pendingAckCommandIdRef = useRef<string | undefined>(undefined)

  const activeSlide = slides[currentIndex]
  const latestStateRef = useRef({
    currentIndex,
    totalSlides: slides.length,
    slideTitle: activeSlide?.title ?? '',
    slideSection: activeSlide?.section ?? '',
    notes: activeSlide?.notes ?? '',
    blackout: screenEffect === 'blackout',
    screenEffect,
    slideImages,
    slideInteractives,
    activeZoomImageId,
    viewportZoom,
  })

  useEffect(() => {
    onCommandRef.current = onCommand
    onViewportUpdateRef.current = onViewportUpdate
  }, [onCommand, onViewportUpdate])

  useEffect(() => {
    latestStateRef.current = {
      currentIndex,
      totalSlides: slides.length,
      slideTitle: activeSlide?.title ?? '',
      slideSection: activeSlide?.section ?? '',
      notes: activeSlide?.notes ?? '',
      blackout: screenEffect === 'blackout',
      screenEffect,
      slideImages,
      slideInteractives,
      activeZoomImageId,
      viewportZoom,
    }
  }, [
    activeSlide,
    activeZoomImageId,
    currentIndex,
    screenEffect,
    slideImages,
    slideInteractives,
    slides.length,
    viewportZoom,
  ])

  const emitDeckState = useCallback((ackCommandId?: string) => {
    const socket = socketRef.current
    if (!socket?.connected || !credentialsRef.current) return
    socket.emit('viewer:state', {
      ...latestStateRef.current,
      ...(ackCommandId ? { ackCommandId } : {}),
    })
  }, [])

  const isPublicOrigin = isPublicDeploymentOrigin()

  const refreshNetwork = useCallback(async () => {
    if (isPublicOrigin) return
    try {
      const response = await fetch('/api/remote/network', {
        cache: 'no-store',
      })
      if (!response.ok) {
        throw new Error('No se pudo consultar la red local')
      }
      const data = (await response.json()) as NetworkResponse
      setInterfaces(data.interfaces)
      setSelectedIp((prev) => {
        if (prev.trim()) return prev
        if (data.recommendedIp) return data.recommendedIp
        const currentHost = window.location.hostname
        if (
          currentHost &&
          currentHost !== 'localhost' &&
          !currentHost.startsWith('127.')
        ) {
          return currentHost
        }
        return ''
      })
    } catch {
      setErrorMessage(
        'No se pudo contactar el servidor local de control remoto. Verifica que Sparky se haya iniciado con `pnpm dev`.',
      )
    }
  }, [isPublicOrigin])

  const startSession = useCallback(() => {
    void refreshNetwork()

    if (socketRef.current) {
      if (!socketRef.current.connected) {
        setServerStatus('connecting')
        socketRef.current.connect()
      }
      return
    }

    setServerStatus('connecting')
    setErrorMessage(null)

    const socket = io(window.location.origin, {
      auth: (cb) => {
        const creds = credentialsRef.current
        if (creds) {
          cb({
            role: 'viewer',
            sessionId: creds.sessionId,
            viewerSecret: creds.viewerSecret,
          })
          return
        }
        cb({ role: 'viewer' })
      },
      transports: ['polling', 'websocket'],
      reconnection: true,
      reconnectionDelay: 600,
      reconnectionDelayMax: 3000,
      timeout: 5000,
    })

    socketRef.current = socket

    socket.on('connect', () => {
      setErrorMessage(null)

      // Si no hay sesión creada aún, crear una nueva
      if (!credentialsRef.current) {
        socket.emit(
          'viewer:create-session',
          latestStateRef.current,
          (res: {
            ok: boolean
            sessionId?: string
            viewerSecret?: string
            controllerToken?: string
          }) => {
            if (
              res?.ok &&
              res.sessionId &&
              res.viewerSecret &&
              res.controllerToken
            ) {
              const nextCreds: SessionCredentials = {
                sessionId: res.sessionId,
                viewerSecret: res.viewerSecret,
                controllerToken: res.controllerToken,
              }
              credentialsRef.current = nextCreds
              writeStoredSession(nextCreds)
              setCredentials(nextCreds)
              setServerStatus('ready')
              socket.emit('viewer:state', latestStateRef.current)
            } else {
              setServerStatus('error')
              setErrorMessage('No se pudo crear la sesión temporal.')
            }
          },
        )
      } else {
        setServerStatus('ready')
        socket.emit('viewer:state', latestStateRef.current)
      }
    })

    socket.on('viewer:session-expired', () => {
      credentialsRef.current = null
      writeStoredSession(null)
      setCredentials(null)
      setControllerConnected(false)
      // Crear una nueva sesión limpia si la anterior expiró (ej. reinicio del servidor)
      socket.emit(
        'viewer:create-session',
        latestStateRef.current,
        (res: {
          ok: boolean
          sessionId?: string
          viewerSecret?: string
          controllerToken?: string
        }) => {
          if (
            res?.ok &&
            res.sessionId &&
            res.viewerSecret &&
            res.controllerToken
          ) {
            const nextCreds: SessionCredentials = {
              sessionId: res.sessionId,
              viewerSecret: res.viewerSecret,
              controllerToken: res.controllerToken,
            }
            credentialsRef.current = nextCreds
            writeStoredSession(nextCreds)
            setCredentials(nextCreds)
            setServerStatus('ready')
            socket.emit('viewer:state', latestStateRef.current)
          }
        },
      )
    })

    socket.on(
      'viewer:session-ready',
      (payload: {
        sessionId: string
        viewerSecret: string
        controllerToken: string
        controllerConnected: boolean
      }) => {
        const restored: SessionCredentials = {
          sessionId: payload.sessionId,
          viewerSecret: payload.viewerSecret,
          controllerToken: payload.controllerToken,
        }
        credentialsRef.current = restored
        writeStoredSession(restored)
        setCredentials(restored)
        setControllerConnected(Boolean(payload.controllerConnected))
        setServerStatus('ready')
        socket.emit('viewer:state', latestStateRef.current)
      },
    )

    socket.on(
      'viewer:controller-presence',
      (payload: { connected: boolean }) => {
        setControllerConnected(Boolean(payload.connected))
        if (payload.connected) {
          socket.emit('viewer:state', latestStateRef.current)
        }
      },
    )

    socket.on('viewer:command', (payload: RemoteCommandPayload) => {
      if (!payload || typeof payload.commandId !== 'string') return
      if (processedCommandsRef.current.has(payload.commandId)) return

      processedCommandsRef.current.add(payload.commandId)
      if (processedCommandsRef.current.size > 200) {
        const first = processedCommandsRef.current.values().next().value
        if (first) processedCommandsRef.current.delete(first)
      }

      const prevIndex = latestStateRef.current.currentIndex
      const prevBlackout = latestStateRef.current.blackout

      pendingAckCommandIdRef.current = payload.commandId
      onCommandRef.current(payload)

      // Si el comando pegó en un límite (ej. prev en 0 o next en última) y el estado no cambiará,
      // confirmar igualmente el estado actual al controlador tras el tick.
      const isAtStartBoundary = payload.type === 'prev' && prevIndex === 0
      const isAtEndBoundary =
        payload.type === 'next' &&
        prevIndex >= latestStateRef.current.totalSlides - 1

      if (
        (isAtStartBoundary || isAtEndBoundary) &&
        prevBlackout === latestStateRef.current.blackout
      ) {
        pendingAckCommandIdRef.current = undefined
        emitDeckState(payload.commandId)
      }
    })

    socket.on('viewer:viewport', (payload: RemoteViewportPayload) => {
      if (!payload || typeof payload !== 'object') return
      onViewportUpdateRef.current(payload)
    })

    socket.on('disconnect', () => {
      if (credentialsRef.current) {
        setServerStatus('reconnecting')
      }
    })

    socket.on('connect_error', () => {
      setServerStatus('error')
      setErrorMessage(
        'Sin conexión con el servidor local de control remoto. La presentación sigue funcionando normalmente.',
      )
    })
  }, [emitDeckState, refreshNetwork])

  // Sincronizar automáticamente cualquier cambio de diapositiva, efecto, zoom, interactivos o imagen ampliada
  useEffect(() => {
    if (!credentials) return
    const ackId = pendingAckCommandIdRef.current
    pendingAckCommandIdRef.current = undefined
    emitDeckState(ackId)
  }, [
    activeZoomImageId,
    credentials,
    currentIndex,
    emitDeckState,
    screenEffect,
    slideImages,
    slideInteractives,
    slides.length,
    viewportZoom,
  ])

  const disconnectController = useCallback(() => {
    const socket = socketRef.current
    if (!socket?.connected) return
    socket.emit('viewer:disconnect-controller', () => {
      setControllerConnected(false)
    })
  }, [])

  const endSession = useCallback(() => {
    const socket = socketRef.current
    credentialsRef.current = null
    writeStoredSession(null)
    setCredentials(null)
    setControllerConnected(false)
    setServerStatus('idle')
    setErrorMessage(null)
    processedCommandsRef.current.clear()

    if (socket) {
      if (socket.connected) {
        socket.emit('viewer:end-session', () => {
          socket.disconnect()
        })
      } else {
        socket.disconnect()
      }
      socketRef.current = null
    }
  }, [])

  // Reanudar automáticamente la sesión activa si el usuario vuelve desde el editor u otra ruta
  useEffect(() => {
    const stored = readStoredSession()
    if (!stored) return
    credentialsRef.current = stored
    const timer = window.setTimeout(() => {
      startSession()
    }, 0)
    return () => window.clearTimeout(timer)
  }, [startSession])

  // Al desmontar (p. ej. al ir al editor), desconectar el socket sin destruir la sesión
  // para que se reanude automáticamente al volver al visor.
  useEffect(() => {
    return () => {
      const socket = socketRef.current
      if (socket) {
        socket.disconnect()
        socketRef.current = null
      }
    }
  }, [])

  const remoteUrl = credentials
    ? isPublicOrigin
      ? `${window.location.origin}/control?token=${encodeURIComponent(credentials.controllerToken)}`
      : buildRemoteUrl(selectedIp, credentials.controllerToken)
    : null

  return {
    serverStatus,
    errorMessage,
    hasActiveSession: credentials !== null,
    controllerConnected,
    isPublicOrigin,
    interfaces,
    selectedIp,
    remoteUrl,
    setSelectedIp,
    refreshNetwork,
    startSession,
    disconnectController,
    endSession,
  }
}
