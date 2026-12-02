import crypto from 'node:crypto'
import type { DeckRemoteState, SessionCredentials } from './types.ts'

const MAX_PROCESSED_COMMANDS = 200
const SESSION_IDLE_TTL_MS = 4 * 60 * 60 * 1000 // 4 horas
const MAX_ACTIVE_SESSIONS = 30

export interface RemoteSession {
  sessionId: string
  viewerSecret: string
  controllerToken: string
  viewerSocketId: string | null
  controllerSocketId: string | null
  controllerConnectedAt: number | null
  state: DeckRemoteState | null
  createdAt: number
  lastActivityAt: number
  processedCommandIds: string[]
  processedCommandSet: Set<string>
}

function timingSafeEqualString(a: string, b: string): boolean {
  const bufA = Buffer.from(a)
  const bufB = Buffer.from(b)
  if (bufA.length !== bufB.length) return false
  return crypto.timingSafeEqual(bufA, bufB)
}

export class SessionStore {
  private readonly sessionsById = new Map<string, RemoteSession>()
  private readonly sessionIdByControllerToken = new Map<string, string>()

  createSession(
    viewerSocketId: string,
    initialState: DeckRemoteState | null,
  ): { session: RemoteSession; credentials: SessionCredentials } {
    this.pruneExpiredSessions()

    if (this.sessionsById.size >= MAX_ACTIVE_SESSIONS) {
      let oldestSession: RemoteSession | null = null
      for (const existing of this.sessionsById.values()) {
        if (
          !oldestSession ||
          existing.lastActivityAt < oldestSession.lastActivityAt
        ) {
          oldestSession = existing
        }
      }
      if (oldestSession) {
        this.deleteSession(oldestSession.sessionId)
      }
    }

    const sessionId = crypto.randomBytes(12).toString('base64url')
    const viewerSecret = crypto.randomBytes(32).toString('hex')
    const controllerToken = crypto.randomBytes(24).toString('base64url')
    const now = Date.now()

    const session: RemoteSession = {
      sessionId,
      viewerSecret,
      controllerToken,
      viewerSocketId,
      controllerSocketId: null,
      controllerConnectedAt: null,
      state: initialState,
      createdAt: now,
      lastActivityAt: now,
      processedCommandIds: [],
      processedCommandSet: new Set<string>(),
    }

    this.sessionsById.set(sessionId, session)
    this.sessionIdByControllerToken.set(controllerToken, sessionId)

    return {
      session,
      credentials: { sessionId, viewerSecret, controllerToken },
    }
  }

  getById(sessionId: string): RemoteSession | null {
    return this.sessionsById.get(sessionId) ?? null
  }

  authenticateViewer(sessionId: string, viewerSecret: string): RemoteSession | null {
    const session = this.sessionsById.get(sessionId)
    if (!session) return null
    if (!timingSafeEqualString(session.viewerSecret, viewerSecret)) {
      return null
    }
    session.lastActivityAt = Date.now()
    return session
  }

  authenticateController(controllerToken: string): RemoteSession | null {
    if (!controllerToken || controllerToken.length > 128) return null
    const sessionId = this.sessionIdByControllerToken.get(controllerToken)
    if (!sessionId) return null
    const session = this.sessionsById.get(sessionId)
    if (!session) return null
    if (!timingSafeEqualString(session.controllerToken, controllerToken)) {
      return null
    }
    session.lastActivityAt = Date.now()
    return session
  }

  recordCommandIfNew(session: RemoteSession, commandId: string): boolean {
    if (session.processedCommandSet.has(commandId)) {
      return false
    }

    session.processedCommandSet.add(commandId)
    session.processedCommandIds.push(commandId)
    session.lastActivityAt = Date.now()

    if (session.processedCommandIds.length > MAX_PROCESSED_COMMANDS) {
      const oldest = session.processedCommandIds.shift()
      if (oldest) {
        session.processedCommandSet.delete(oldest)
      }
    }

    return true
  }

  deleteSession(sessionId: string): RemoteSession | null {
    const session = this.sessionsById.get(sessionId)
    if (!session) return null
    this.sessionsById.delete(sessionId)
    this.sessionIdByControllerToken.delete(session.controllerToken)
    return session
  }

  pruneExpiredSessions(): void {
    const cutoff = Date.now() - SESSION_IDLE_TTL_MS
    for (const [sessionId, session] of this.sessionsById.entries()) {
      const hasActiveSockets =
        session.viewerSocketId !== null || session.controllerSocketId !== null
      if (!hasActiveSockets && session.lastActivityAt < cutoff) {
        this.deleteSession(sessionId)
      }
    }
  }
}
