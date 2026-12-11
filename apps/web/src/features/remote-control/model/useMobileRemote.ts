import { useCallback, useEffect, useRef, useState } from 'react'
import { io, type Socket } from 'socket.io-client'
import {
  createCommandId,
  type DeckRemoteState,
  type MobileConnectionStatus,
  type RemoteCommandType,
  type RemoteViewportPayload,
  type ScreenEffectType,
} from './types'

const MIN_COMMAND_INTERVAL_MS = 120

export interface UseMobileRemoteReturn {
  status: MobileConnectionStatus
  deckState: DeckRemoteState | null
  lastCommandType: RemoteCommandType | null
  canSendCommands: boolean
  sendCommand: (
    type: RemoteCommandType,
    options?: {
      imageId?: string
      effect?: ScreenEffectType
      targetId?: string
    },
  ) => boolean
  sendViewport: (payload: RemoteViewportPayload) => boolean
  reconnectNow: () => void
}

export function useMobileRemote(token: string | null): UseMobileRemoteReturn {
  const normalizedToken = token?.trim() ?? ''
  const [status, setStatus] = useState<MobileConnectionStatus>(() =>
    normalizedToken ? 'connecting' : 'missing-token',
  )
  const [deckState, setDeckState] = useState<DeckRemoteState | null>(null)
  const [lastCommandType, setLastCommandType] =
    useState<RemoteCommandType | null>(null)

  const socketRef = useRef<Socket | null>(null)
  const terminalRef = useRef(false)
  const statusRef = useRef<MobileConnectionStatus>(status)
  const lastSentRef = useRef<{ type: RemoteCommandType; at: number } | null>(
    null,
  )

  useEffect(() => {
    statusRef.current = status
  }, [status])

  useEffect(() => {
    if (!normalizedToken) {
      return
    }

    terminalRef.current = false

    const socket = io(window.location.origin, {
      auth: {
        role: 'controller',
        token: normalizedToken,
      },
      transports: ['polling', 'websocket'],
      reconnection: true,
      reconnectionAttempts: Infinity,
      reconnectionDelay: 500,
      reconnectionDelayMax: 3000,
      timeout: 5000,
    })

    socketRef.current = socket

    socket.on('connect', () => {
      if (terminalRef.current) return
      // Pedir estado actualizado tras reconexión
      socket.emit(
        'remote:request-state',
        (res: { state: DeckRemoteState | null; viewerOnline: boolean }) => {
          if (terminalRef.current) return
          if (res?.state) {
            setDeckState(res.state)
          }
          setStatus(res?.viewerOnline ? 'connected' : 'viewer-offline')
        },
      )
    })

    socket.on(
      'remote:connected',
      (payload: { viewerOnline: boolean; state: DeckRemoteState | null }) => {
        if (terminalRef.current) return
        if (payload.state) {
          setDeckState(payload.state)
        }
        setStatus(payload.viewerOnline ? 'connected' : 'viewer-offline')
      },
    )

    socket.on('remote:state', (nextState: DeckRemoteState) => {
      if (terminalRef.current) return
      setDeckState((prev) => {
        if (prev && nextState.revision < prev.revision) {
          return prev
        }
        return nextState
      })
      setStatus('connected')
    })

    socket.on('remote:viewer-status', (payload: { online: boolean }) => {
      if (terminalRef.current) return
      setStatus(payload.online ? 'connected' : 'viewer-offline')
    })

    socket.on('remote:error', (payload: { code?: string }) => {
      if (payload?.code === 'INVALID_TOKEN' || payload?.code === 'INVALID_ROLE') {
        terminalRef.current = true
        setDeckState(null)
        setStatus('invalid-token')
        socket.disconnect()
      }
    })

    socket.on('remote:kicked', () => {
      terminalRef.current = true
      setDeckState(null)
      setStatus('kicked')
      socket.disconnect()
    })

    socket.on('remote:session-ended', () => {
      terminalRef.current = true
      setDeckState(null)
      setStatus('session-ended')
      socket.disconnect()
    })

    socket.on('disconnect', () => {
      if (terminalRef.current) return
      setStatus('reconnecting')
    })

    socket.io.on('reconnect_attempt', () => {
      if (terminalRef.current) return
      setStatus('reconnecting')
    })

    socket.on('connect_error', () => {
      if (terminalRef.current) return
      setStatus('reconnecting')
    })

    const handleResume = () => {
      if (terminalRef.current) return
      if (document.visibilityState !== 'visible') return
      if (!socket.connected) {
        setStatus('reconnecting')
        socket.connect()
      } else {
        socket.emit(
          'remote:request-state',
          (res: { state: DeckRemoteState | null; viewerOnline: boolean }) => {
            if (terminalRef.current) return
            if (res?.state) {
              setDeckState(res.state)
            }
            setStatus(res?.viewerOnline ? 'connected' : 'viewer-offline')
          },
        )
      }
    }

    const handleOnline = () => {
      if (terminalRef.current) return
      if (!socket.connected) {
        setStatus('reconnecting')
        socket.connect()
      }
    }

    const handleOffline = () => {
      if (terminalRef.current) return
      setStatus('disconnected')
    }

    document.addEventListener('visibilitychange', handleResume)
    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)

    return () => {
      document.removeEventListener('visibilitychange', handleResume)
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
      socket.disconnect()
      socketRef.current = null
    }
  }, [normalizedToken])

  const sendCommand = useCallback(
    (
      type: RemoteCommandType,
      options?: {
        imageId?: string
        effect?: ScreenEffectType
        targetId?: string
      },
    ): boolean => {
      const socket = socketRef.current
      if (!socket?.connected || statusRef.current !== 'connected') {
        // No acumular comandos mientras está desconectado
        return false
      }

      const now = Date.now()
      const last = lastSentRef.current
      if (
        last &&
        last.type === type &&
        !options?.imageId &&
        !options?.effect &&
        !options?.targetId &&
        now - last.at < MIN_COMMAND_INTERVAL_MS
      ) {
        return false
      }
      lastSentRef.current = { type, at: now }

      const commandId = createCommandId()
      setLastCommandType(type)

      // Uso de volatile para garantizar que nunca quede encolado si el enlace cae en el instante del envío
      socket.volatile.emit(
        'remote:command',
        {
          commandId,
          type,
          ...(options?.imageId ? { imageId: options.imageId } : {}),
          ...(options?.effect ? { effect: options.effect } : {}),
          ...(options?.targetId ? { targetId: options.targetId } : {}),
        },
        (ack?: { ok: boolean; error?: string }) => {
          if (ack && !ack.ok && ack.error === 'VIEWER_OFFLINE') {
            setStatus('viewer-offline')
          }
        },
      )

      return true
    },
    [],
  )

  const sendViewport = useCallback((payload: RemoteViewportPayload): boolean => {
    const socket = socketRef.current
    if (!socket?.connected || statusRef.current !== 'connected') {
      return false
    }
    socket.volatile.emit('remote:viewport', payload)
    return true
  }, [])

  const reconnectNow = useCallback(() => {
    if (terminalRef.current) return
    const socket = socketRef.current
    if (!socket) return
    setStatus('reconnecting')
    if (socket.connected) {
      socket.emit(
        'remote:request-state',
        (res: { state: DeckRemoteState | null; viewerOnline: boolean }) => {
          if (res?.state) setDeckState(res.state)
          setStatus(res?.viewerOnline ? 'connected' : 'viewer-offline')
        },
      )
    } else {
      socket.connect()
    }
  }, [])

  return {
    status: normalizedToken ? status : 'missing-token',
    deckState,
    lastCommandType,
    canSendCommands: status === 'connected' && deckState !== null,
    sendCommand,
    sendViewport,
    reconnectNow,
  }
}
