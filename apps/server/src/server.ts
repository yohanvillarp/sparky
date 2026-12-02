import fs from 'node:fs'
import http from 'node:http'
import path from 'node:path'
import { Server, type Socket } from 'socket.io'
import {
  type AuthConfig,
  clearSessionCookieHeader,
  createControllerCookieHeader,
  createSessionCookieHeader,
  createShareToken,
  extractPresentationIdFromPath,
  getClientIp,
  isRequestSecure,
  loadAuthConfig,
  LoginRateLimiter,
  renderLoginPageHtml,
  verifyControllerCookie,
  verifyPasswordForRole,
  verifySessionCookie,
  verifyShareToken,
} from './auth.ts'
import { getLocalNetworkCandidates } from './network.ts'
import {
  buildSeoMetaTags,
  getRequestOrigin,
  isSocialPreviewBot,
  renderSocialPreviewHtml,
  resolveSeoMetadata,
} from './seo.ts'
import { SessionStore } from './sessions.ts'
import { resolveSafeDistFile, serveFile } from './static.ts'
import {
  type ControllerPresencePayload,
  type DeckRemoteState,
  isValidRemoteCommand,
  isValidViewportPayload,
  sanitizeDeckState,
} from './types.ts'

export interface RemoteServerOptions {
  port?: number
  host?: string
  webDistDir?: string | null
  authConfig?: AuthConfig
  allowedOrigin?: string
}

export interface RemoteServerInstance {
  httpServer: http.Server
  io: Server
  store: SessionStore
  start: () => Promise<{ host: string; port: number }>
  stop: () => Promise<void>
}

interface SocketRoleData {
  role: 'viewer' | 'controller'
  sessionId?: string
}

const MAX_JSON_BODY_BYTES = 4096

function applySecurityHeaders(res: http.ServerResponse): void {
  res.setHeader('X-Content-Type-Options', 'nosniff')
  res.setHeader('X-Frame-Options', 'DENY')
  res.setHeader('Referrer-Policy', 'no-referrer')
}

function writeJson(
  res: http.ServerResponse,
  statusCode: number,
  body: unknown,
  extraHeaders?: Record<string, string | string[]>,
): void {
  applySecurityHeaders(res)
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    ...extraHeaders,
  })
  res.end(JSON.stringify(body))
}

function writeHtml(
  res: http.ServerResponse,
  statusCode: number,
  html: string,
  extraHeaders?: Record<string, string | string[]>,
): void {
  applySecurityHeaders(res)
  res.writeHead(statusCode, {
    'Content-Type': 'text/html; charset=utf-8',
    'Cache-Control': 'no-store',
    ...extraHeaders,
  })
  res.end(html)
}

function readJsonBody(req: http.IncomingMessage): Promise<Record<string, unknown> | null> {
  return new Promise((resolve) => {
    let raw = ''
    let bytes = 0

    req.on('data', (chunk: Buffer) => {
      bytes += chunk.length
      if (bytes > MAX_JSON_BODY_BYTES) {
        req.destroy()
        resolve(null)
        return
      }
      raw += chunk.toString('utf8')
    })

    req.on('end', () => {
      try {
        const parsed = JSON.parse(raw || '{}')
        resolve(parsed && typeof parsed === 'object' ? (parsed as Record<string, unknown>) : null)
      } catch {
        resolve(null)
      }
    })

    req.on('error', () => resolve(null))
  })
}

export function createRemoteServer(
  options: RemoteServerOptions = {},
): RemoteServerInstance {
  const host = options.host ?? '0.0.0.0'
  const port =
    options.port ?? Number(process.env.PORT ?? process.env.REMOTE_PORT ?? 4174)
  const authConfig = options.authConfig ?? loadAuthConfig()
  const rateLimiter = new LoginRateLimiter()
  const store = new SessionStore()

  const webDistDir =
    options.webDistDir && fs.existsSync(path.join(options.webDistDir, 'index.html'))
      ? options.webDistDir
      : null

  const allowedOriginEnv = (
    options.allowedOrigin ??
    process.env.ALLOWED_ORIGIN ??
    ''
  ).trim()

  const corsOrigin: boolean | string[] = allowedOriginEnv
    ? allowedOriginEnv
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean)
    : true

  const httpServer = http.createServer((req, res) => {
    void handleHttpRequest(req, res)
  })

  async function handleHttpRequest(
    req: http.IncomingMessage,
    res: http.ServerResponse,
  ): Promise<void> {
    const method = req.method ?? 'GET'
    const url = new URL(req.url ?? '/', 'http://localhost')
    const pathname = url.pathname
    const isSecure = isRequestSecure(req)
    const session = authConfig.enabled
      ? verifySessionCookie(req.headers.cookie, authConfig.sessionSecret)
      : { role: 'admin' as const, exp: Number.MAX_SAFE_INTEGER }

    // 1. Healthcheck público (para Render / Railway / Fly)
    if (method === 'GET' && pathname === '/api/remote/health') {
      writeJson(res, 200, { ok: true })
      return
    }

    // 2. Endpoints de autenticación
    if (method === 'GET' && pathname === '/api/auth/me') {
      writeJson(res, 200, {
        authEnabled: authConfig.enabled,
        authenticated: Boolean(session),
        role: session?.role ?? null,
        allowedPresentationId: session?.allowedPresentationId ?? null,
      })
      return
    }

    if (method === 'POST' && pathname === '/api/auth/login') {
      if (!authConfig.enabled) {
        writeJson(res, 200, { ok: true, role: 'admin' })
        return
      }

      const ip = getClientIp(req)
      const limit = rateLimiter.isBlocked(ip)
      if (limit.blocked) {
        writeJson(
          res,
          429,
          {
            ok: false,
            error: `Demasiados intentos fallidos. Espera ${Math.ceil(limit.retryAfterSec / 60)} min e intenta de nuevo.`,
          },
          { 'Retry-After': String(limit.retryAfterSec) },
        )
        return
      }

      const body = await readJsonBody(req)
      const password =
        typeof body?.password === 'string' ? body.password : ''
      const nextPath =
        typeof body?.nextPath === 'string' ? body.nextPath : '/'
      const role = verifyPasswordForRole(password, authConfig)

      if (!role) {
        rateLimiter.recordFailure(ip)
        writeJson(res, 401, {
          ok: false,
          error: 'Clave incorrecta. Verifica con el administrador o tu grupo.',
        })
        return
      }

      let allowedPresentationId: string | undefined
      if (role === 'group') {
        const targetId = extractPresentationIdFromPath(nextPath)
        if (!targetId) {
          writeJson(res, 403, {
            ok: false,
            error:
              'La clave de grupo solo permite acceder desde el enlace directo de una presentación compartida (ej. /ver/...).',
          })
          return
        }
        allowedPresentationId = targetId
      }

      rateLimiter.reset(ip)
      writeJson(
        res,
        200,
        { ok: true, role, allowedPresentationId: allowedPresentationId ?? null },
        {
          'Set-Cookie': createSessionCookieHeader(
            role,
            authConfig.sessionSecret,
            isSecure,
            allowedPresentationId,
          ),
        },
      )
      return
    }

    if (method === 'POST' && pathname === '/api/auth/logout') {
      writeJson(
        res,
        200,
        { ok: true },
        { 'Set-Cookie': clearSessionCookieHeader(isSecure) },
      )
      return
    }

    // Generar enlace firmado de acceso directo (sin contraseña) para una presentación específica
    if (method === 'GET' && pathname === '/api/auth/share-link') {
      if (authConfig.enabled && session?.role !== 'admin') {
        writeJson(res, 403, { error: 'Forbidden' })
        return
      }
      const presentationId = url.searchParams.get('presentationId')?.trim() ?? ''
      if (!/^[a-zA-Z0-9_-]{1,80}$/.test(presentationId)) {
        writeJson(res, 400, { error: 'Invalid presentationId' })
        return
      }
      const shareToken = createShareToken(
        presentationId,
        authConfig.sessionSecret,
      )
      writeJson(res, 200, {
        presentationId,
        shareToken,
        path: `/ver/${presentationId}?share=${encodeURIComponent(shareToken)}`,
      })
      return
    }

    // 3. Red local (requiere sesión si auth está activo)
    if (method === 'GET' && pathname === '/api/remote/network') {
      if (authConfig.enabled && !session) {
        writeJson(res, 401, { error: 'Unauthorized' })
        return
      }
      const network = getLocalNetworkCandidates()
      writeJson(res, 200, network)
      return
    }

    // 4. Modo producción: servir apps/web/dist detrás de la puerta de acceso
    if (webDistDir && (method === 'GET' || method === 'HEAD')) {
      const indexHtmlPath = path.join(webDistDir, 'index.html')
      const origin = getRequestOrigin(req)

      // Recursos públicos de SEO, PWA e identidad
      if (
        pathname === '/favicon.svg' ||
        pathname === '/og-sparky.png' ||
        pathname === '/robots.txt' ||
        pathname === '/manifest.webmanifest'
      ) {
        const publicFile = resolveSafeDistFile(webDistDir, pathname)
        if (publicFile) {
          applySecurityHeaders(res)
          serveFile(res, publicFile, {
            cacheControl: 'public, max-age=86400',
          })
          return
        }
      }

      // Ruta /control?token=... permitida sin contraseña si el token pertenece a una sesión activa
      if (pathname === '/control') {
        const token = url.searchParams.get('token')?.trim() ?? ''
        const validRemoteSession = token
          ? store.authenticateController(token)
          : null

        if (validRemoteSession || session || !authConfig.enabled) {
          applySecurityHeaders(res)
          if (validRemoteSession && authConfig.enabled && !session) {
            res.setHeader(
              'Set-Cookie',
              createControllerCookieHeader(
                token,
                authConfig.sessionSecret,
                isSecure,
              ),
            )
          }
          serveFile(res, indexHtmlPath, { cacheControl: 'no-store' })
          return
        }

        const defaultMeta = resolveSeoMetadata('/')
        writeHtml(
          res,
          401,
          renderLoginPageHtml(
            '/',
            buildSeoMetaTags(origin, defaultMeta),
            defaultMeta.title,
          ),
        )
        return
      }

      // Enlace compartido firmado (/ver/<id>?share=<token>): acceso directo sin contraseña solo a esa presentación
      const sharePresentationId = extractPresentationIdFromPath(pathname)
      const shareParam = url.searchParams.get('share')?.trim() ?? ''
      if (
        authConfig.enabled &&
        sharePresentationId &&
        shareParam &&
        verifyShareToken(sharePresentationId, shareParam, authConfig.sessionSecret)
      ) {
        // Bots de vista previa (WhatsApp, Telegram, Discord, etc.) reciben metadatos Open Graph directos en HTTP 200
        if (isSocialPreviewBot(req)) {
          const shareMeta = resolveSeoMetadata(pathname, sharePresentationId)
          writeHtml(res, 200, renderSocialPreviewHtml(origin, shareMeta))
          return
        }

        applySecurityHeaders(res)
        // Solo asignar sesión 'group' si no es ya 'admin'
        if (session?.role !== 'admin') {
          res.setHeader(
            'Set-Cookie',
            createSessionCookieHeader(
              'group',
              authConfig.sessionSecret,
              isSecure,
              sharePresentationId,
            ),
          )
        }
        res.writeHead(302, { Location: `/ver/${sharePresentationId}` })
        res.end()
        return
      }

      // Verificar si la petición de assets viene de un celular con cookie de control válida
      const isStaticAsset = pathname.startsWith('/assets/')
      const ctrlToken =
        isStaticAsset && authConfig.enabled && !session
          ? verifyControllerCookie(req.headers.cookie, authConfig.sessionSecret)
          : null
      const hasValidCtrlAccess = Boolean(
        ctrlToken && store.authenticateController(ctrlToken),
      )

      if (authConfig.enabled && !session && !hasValidCtrlAccess) {
        if (isStaticAsset) {
          writeJson(res, 401, { error: 'Unauthorized' })
          return
        }
        const defaultMeta = resolveSeoMetadata(pathname)
        writeHtml(
          res,
          200,
          renderLoginPageHtml(
            `${pathname}${url.search}`,
            buildSeoMetaTags(origin, defaultMeta),
            defaultMeta.title,
          ),
        )
        return
      }

      // El rol 'group' SOLO puede ver la presentación de su enlace compartido (y sus assets)
      if (
        authConfig.enabled &&
        session?.role === 'group' &&
        !isStaticAsset
      ) {
        const allowedPath = `/ver/${session.allowedPresentationId}`
        const requestedPresentationId = extractPresentationIdFromPath(pathname)
        if (requestedPresentationId !== session.allowedPresentationId) {
          applySecurityHeaders(res)
          res.writeHead(302, { Location: allowedPath })
          res.end()
          return
        }
      }

      const staticFile = resolveSafeDistFile(webDistDir, pathname)
      if (staticFile) {
        applySecurityHeaders(res)
        serveFile(res, staticFile)
        return
      }

      // SPA fallback
      applySecurityHeaders(res)
      serveFile(res, indexHtmlPath, { cacheControl: 'no-store' })
      return
    }

    writeJson(res, 404, { error: 'Not found' })
  }

  const io = new Server(httpServer, {
    cors: {
      origin: corsOrigin,
      methods: ['GET', 'POST'],
      credentials: true,
    },
    transports: ['polling', 'websocket'],
    pingInterval: 5000,
    pingTimeout: 6000,
  })

  function emitControllerPresence(
    viewerSocketId: string | null,
    payload: ControllerPresencePayload,
  ): void {
    if (!viewerSocketId) return
    io.to(viewerSocketId).emit('viewer:controller-presence', payload)
  }

  function handleViewerSocket(socket: Socket): void {
    // Si la autenticación está activa, exigir cookie de sesión válida (admin o group) para crear/operar visor
    if (authConfig.enabled) {
      const viewerSession = verifySessionCookie(
        socket.handshake.headers.cookie,
        authConfig.sessionSecret,
      )
      if (!viewerSession) {
        socket.emit('remote:error', { code: 'UNAUTHORIZED_VIEWER' })
        socket.disconnect(true)
        return
      }
    }

    const data = socket.data as SocketRoleData
    const auth = (socket.handshake.auth ?? {}) as Record<string, unknown>

    // Re-vincular si el visor reconecta a una sesión existente con su viewerSecret
    if (
      typeof auth.sessionId === 'string' &&
      typeof auth.viewerSecret === 'string'
    ) {
      const existing = store.authenticateViewer(
        auth.sessionId,
        auth.viewerSecret,
      )
      if (existing) {
        existing.viewerSocketId = socket.id
        data.sessionId = existing.sessionId
        socket.emit('viewer:session-ready', {
          sessionId: existing.sessionId,
          viewerSecret: existing.viewerSecret,
          controllerToken: existing.controllerToken,
          controllerConnected: existing.controllerSocketId !== null,
        })
        if (existing.controllerSocketId) {
          io.to(existing.controllerSocketId).emit('remote:viewer-status', {
            online: true,
          })
          if (existing.state) {
            io.to(existing.controllerSocketId).emit(
              'remote:state',
              existing.state,
            )
          }
        }
      } else {
        socket.emit('viewer:session-expired')
      }
    }

    socket.on(
      'viewer:create-session',
      (
        initialStatePayload: unknown,
        ack?: (res: {
          ok: boolean
          sessionId?: string
          viewerSecret?: string
          controllerToken?: string
          error?: string
        }) => void,
      ) => {
        if (data.sessionId) {
          const prev = store.deleteSession(data.sessionId)
          if (prev?.controllerSocketId) {
            const ctrlSocket = io.sockets.sockets.get(prev.controllerSocketId)
            ctrlSocket?.emit('remote:session-ended', { reason: 'session-ended' })
            ctrlSocket?.disconnect(true)
          }
        }

        const sanitized = sanitizeDeckState(initialStatePayload, 0)
        const { session, credentials } = store.createSession(
          socket.id,
          sanitized,
        )
        data.sessionId = session.sessionId

        ack?.({
          ok: true,
          sessionId: credentials.sessionId,
          viewerSecret: credentials.viewerSecret,
          controllerToken: credentials.controllerToken,
        })
      },
    )

    socket.on('viewer:state', (payload: unknown) => {
      if (!data.sessionId) return
      const session = store.getById(data.sessionId)
      if (!session || session.viewerSocketId !== socket.id) return

      const nextState = sanitizeDeckState(
        payload,
        session.state?.revision ?? 0,
      )
      if (!nextState) return

      session.state = nextState
      session.lastActivityAt = Date.now()

      if (session.controllerSocketId) {
        io.to(session.controllerSocketId).emit('remote:state', nextState)
      }
    })

    socket.on(
      'viewer:disconnect-controller',
      (ack?: (res: { ok: boolean }) => void) => {
        if (!data.sessionId) {
          ack?.({ ok: false })
          return
        }
        const session = store.getById(data.sessionId)
        if (!session || session.viewerSocketId !== socket.id) {
          ack?.({ ok: false })
          return
        }

        if (session.controllerSocketId) {
          const ctrlSocket = io.sockets.sockets.get(session.controllerSocketId)
          session.controllerSocketId = null
          session.controllerConnectedAt = null
          ctrlSocket?.emit('remote:kicked', { reason: 'disconnected-by-viewer' })
          ctrlSocket?.disconnect(true)
        }

        emitControllerPresence(session.viewerSocketId, {
          connected: false,
          connectedAt: null,
        })
        ack?.({ ok: true })
      },
    )

    socket.on('viewer:end-session', (ack?: (res: { ok: boolean }) => void) => {
      if (!data.sessionId) {
        ack?.({ ok: true })
        return
      }
      const session = store.getById(data.sessionId)
      if (!session || session.viewerSocketId !== socket.id) {
        ack?.({ ok: false })
        return
      }

      store.deleteSession(session.sessionId)
      data.sessionId = undefined

      if (session.controllerSocketId) {
        const ctrlSocket = io.sockets.sockets.get(session.controllerSocketId)
        ctrlSocket?.emit('remote:session-ended', { reason: 'session-ended' })
        ctrlSocket?.disconnect(true)
      }

      ack?.({ ok: true })
    })

    socket.on('disconnect', () => {
      if (!data.sessionId) return
      const session = store.getById(data.sessionId)
      if (!session || session.viewerSocketId !== socket.id) return

      session.viewerSocketId = null
      session.lastActivityAt = Date.now()

      if (session.controllerSocketId) {
        io.to(session.controllerSocketId).emit('remote:viewer-status', {
          online: false,
        })
      }
    })
  }

  function handleControllerSocket(socket: Socket): void {
    const data = socket.data as SocketRoleData
    const auth = (socket.handshake.auth ?? {}) as Record<string, unknown>
    const token = typeof auth.token === 'string' ? auth.token : ''

    const session = store.authenticateController(token)
    if (!session) {
      socket.emit('remote:error', { code: 'INVALID_TOKEN' })
      socket.disconnect(true)
      return
    }

    if (
      session.controllerSocketId &&
      session.controllerSocketId !== socket.id
    ) {
      const previousCtrl = io.sockets.sockets.get(session.controllerSocketId)
      previousCtrl?.emit('remote:kicked', { reason: 'replaced-by-new-device' })
      previousCtrl?.disconnect(true)
    }

    data.sessionId = session.sessionId
    session.controllerSocketId = socket.id
    session.controllerConnectedAt = Date.now()

    socket.emit('remote:connected', {
      viewerOnline: session.viewerSocketId !== null,
      state: session.state,
    })

    if (session.state) {
      socket.emit('remote:state', session.state)
    }

    emitControllerPresence(session.viewerSocketId, {
      connected: true,
      connectedAt: session.controllerConnectedAt,
    })

    socket.on(
      'remote:command',
      (
        payload: unknown,
        ack?: (res: {
          ok: boolean
          duplicate?: boolean
          error?: string
        }) => void,
      ) => {
        const currentSession = data.sessionId
          ? store.getById(data.sessionId)
          : null

        if (!currentSession || currentSession.controllerSocketId !== socket.id) {
          ack?.({ ok: false, error: 'SESSION_INVALID' })
          return
        }

        if (!isValidRemoteCommand(payload)) {
          ack?.({ ok: false, error: 'INVALID_COMMAND' })
          return
        }

        if (!currentSession.viewerSocketId) {
          ack?.({ ok: false, error: 'VIEWER_OFFLINE' })
          return
        }

        const isNew = store.recordCommandIfNew(
          currentSession,
          payload.commandId,
        )
        if (!isNew) {
          ack?.({ ok: true, duplicate: true })
          return
        }

        io.to(currentSession.viewerSocketId).emit('viewer:command', payload)
        ack?.({ ok: true })
      },
    )

    socket.on('remote:viewport', (payload: unknown) => {
      const currentSession = data.sessionId
        ? store.getById(data.sessionId)
        : null
      if (
        !currentSession ||
        currentSession.controllerSocketId !== socket.id ||
        !currentSession.viewerSocketId
      ) {
        return
      }
      if (!isValidViewportPayload(payload)) return

      currentSession.lastActivityAt = Date.now()
      io.to(currentSession.viewerSocketId).emit('viewer:viewport', payload)
    })

    socket.on(
      'remote:request-state',
      (
        ack?: (res: {
          state: DeckRemoteState | null
          viewerOnline: boolean
        }) => void,
      ) => {
        const currentSession = data.sessionId
          ? store.getById(data.sessionId)
          : null
        if (!currentSession || currentSession.controllerSocketId !== socket.id) {
          ack?.({ state: null, viewerOnline: false })
          return
        }
        ack?.({
          state: currentSession.state,
          viewerOnline: currentSession.viewerSocketId !== null,
        })
      },
    )

    socket.on('disconnect', () => {
      if (!data.sessionId) return
      const currentSession = store.getById(data.sessionId)
      if (!currentSession || currentSession.controllerSocketId !== socket.id) {
        return
      }

      currentSession.controllerSocketId = null
      currentSession.controllerConnectedAt = null
      currentSession.lastActivityAt = Date.now()

      emitControllerPresence(currentSession.viewerSocketId, {
        connected: false,
        connectedAt: null,
      })
    })
  }

  io.on('connection', (socket) => {
    const auth = (socket.handshake.auth ?? {}) as Record<string, unknown>
    const role = auth.role

    if (role === 'viewer') {
      ;(socket.data as SocketRoleData).role = 'viewer'
      handleViewerSocket(socket)
      return
    }

    if (role === 'controller') {
      ;(socket.data as SocketRoleData).role = 'controller'
      handleControllerSocket(socket)
      return
    }

    socket.emit('remote:error', { code: 'INVALID_ROLE' })
    socket.disconnect(true)
  })

  return {
    httpServer,
    io,
    store,
    start: () =>
      new Promise((resolve, reject) => {
        httpServer.once('error', reject)
        httpServer.listen(port, host, () => {
          httpServer.off('error', reject)
          const address = httpServer.address()
          const boundPort =
            address && typeof address === 'object' ? address.port : port
          resolve({ host, port: boundPort })
        })
      }),
    stop: async () => {
      await new Promise<void>((resolve) => {
        io.close(() => resolve())
      })
    },
  }
}
