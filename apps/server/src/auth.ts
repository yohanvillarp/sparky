import crypto from 'node:crypto'
import type http from 'node:http'

export type AuthRole = 'admin' | 'group'

export interface AuthSession {
  role: AuthRole
  exp: number
  allowedPresentationId?: string
}

const VIEWER_PATH_REGEX = /^\/ver\/([a-zA-Z0-9_-]{1,80})(?:\/)?$/

export function extractPresentationIdFromPath(nextPath: string): string | null {
  try {
    const parsed = new URL(nextPath, 'http://localhost')
    const match = parsed.pathname.match(VIEWER_PATH_REGEX)
    return match ? match[1] : null
  } catch {
    return null
  }
}

export function createShareToken(presentationId: string, secret: string): string {
  return crypto
    .createHmac('sha256', secret)
    .update(`share:${presentationId}`)
    .digest('base64url')
    .slice(0, 24)
}

export function verifyShareToken(
  presentationId: string,
  token: string,
  secret: string,
): boolean {
  if (!presentationId || !token || token.length > 64) return false
  const expected = createShareToken(presentationId, secret)
  return timingSafeEqualsText(token, expected)
}

export interface AuthConfig {
  adminPassword: string
  groupPassword: string
  sessionSecret: string
  enabled: boolean
}

const COOKIE_NAME = 'sparky_session'
const CONTROLLER_COOKIE_NAME = 'sparky_ctrl'
const SESSION_TTL_SECONDS = 7 * 24 * 60 * 60 // 7 días
const CONTROLLER_COOKIE_TTL_SECONDS = 4 * 60 * 60 // 4 horas
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000 // 15 minutos
const RATE_LIMIT_MAX_ATTEMPTS = 8

interface RateLimitEntry {
  attempts: number
  resetAt: number
}

function hashValue(value: string): Buffer {
  return crypto.createHash('sha256').update(value, 'utf8').digest()
}

function timingSafeEqualsText(a: string, b: string): boolean {
  if (!a || !b) return false
  return crypto.timingSafeEqual(hashValue(a), hashValue(b))
}

export function loadAuthConfig(): AuthConfig {
  const adminPassword = (process.env.ADMIN_PASSWORD ?? '').trim()
  const groupPassword = (process.env.GROUP_PASSWORD ?? '').trim()
  const enabled = Boolean(adminPassword || groupPassword)

  let sessionSecret = (process.env.SESSION_SECRET ?? '').trim()
  if (!sessionSecret) {
    sessionSecret = crypto.randomBytes(32).toString('hex')
    if (enabled && process.env.NODE_ENV === 'production') {
      console.warn(
        '[sparky/server] SESSION_SECRET no definido; usando secreto efímero en memoria.',
      )
    }
  }

  return {
    adminPassword,
    groupPassword,
    sessionSecret,
    enabled,
  }
}

export function parseCookies(cookieHeader: string | undefined): Record<string, string> {
  const result: Record<string, string> = {}
  if (!cookieHeader) return result
  for (const part of cookieHeader.split(';')) {
    const idx = part.indexOf('=')
    if (idx === -1) continue
    const key = part.slice(0, idx).trim()
    const value = part.slice(idx + 1).trim()
    if (key) {
      result[key] = decodeURIComponent(value)
    }
  }
  return result
}

function signPayload(payloadB64: string, secret: string): string {
  return crypto
    .createHmac('sha256', secret)
    .update(payloadB64)
    .digest('base64url')
}

export function createSessionCookieValue(
  role: AuthRole,
  secret: string,
  allowedPresentationId?: string,
): string {
  const payload: AuthSession = {
    role,
    exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS,
    ...(role === 'group' && allowedPresentationId
      ? { allowedPresentationId }
      : {}),
  }
  const payloadB64 = Buffer.from(JSON.stringify(payload), 'utf8').toString(
    'base64url',
  )
  const sig = signPayload(payloadB64, secret)
  return `${payloadB64}.${sig}`
}

export function verifySessionCookie(
  cookieHeader: string | undefined,
  secret: string,
): AuthSession | null {
  const cookies = parseCookies(cookieHeader)
  const raw = cookies[COOKIE_NAME]
  if (!raw) return null
  const [payloadB64, sig] = raw.split('.')
  if (!payloadB64 || !sig) return null

  const expectedSig = signPayload(payloadB64, secret)
  if (!timingSafeEqualsText(sig, expectedSig)) return null

  try {
    const parsed = JSON.parse(
      Buffer.from(payloadB64, 'base64url').toString('utf8'),
    ) as Partial<AuthSession>
    if (parsed.role !== 'admin' && parsed.role !== 'group') return null
    if (typeof parsed.exp !== 'number' || parsed.exp < Math.floor(Date.now() / 1000)) {
      return null
    }
    if (parsed.role === 'group') {
      if (
        typeof parsed.allowedPresentationId !== 'string' ||
        !/^[a-zA-Z0-9_-]{1,80}$/.test(parsed.allowedPresentationId)
      ) {
        return null
      }
      return {
        role: 'group',
        exp: parsed.exp,
        allowedPresentationId: parsed.allowedPresentationId,
      }
    }
    return { role: 'admin', exp: parsed.exp }
  } catch {
    return null
  }
}

export function verifyControllerCookie(
  cookieHeader: string | undefined,
  secret: string,
): string | null {
  const cookies = parseCookies(cookieHeader)
  const raw = cookies[CONTROLLER_COOKIE_NAME]
  if (!raw) return null
  const [tokenB64, sig] = raw.split('.')
  if (!tokenB64 || !sig) return null

  const expectedSig = signPayload(tokenB64, secret)
  if (!timingSafeEqualsText(sig, expectedSig)) return null

  try {
    return Buffer.from(tokenB64, 'base64url').toString('utf8')
  } catch {
    return null
  }
}

export function createControllerCookieHeader(
  controllerToken: string,
  secret: string,
  isSecure: boolean,
): string {
  const tokenB64 = Buffer.from(controllerToken, 'utf8').toString('base64url')
  const sig = signPayload(tokenB64, secret)
  return `${CONTROLLER_COOKIE_NAME}=${encodeURIComponent(`${tokenB64}.${sig}`)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${CONTROLLER_COOKIE_TTL_SECONDS}${isSecure ? '; Secure' : ''}`
}

export function createSessionCookieHeader(
  role: AuthRole,
  secret: string,
  isSecure: boolean,
  allowedPresentationId?: string,
): string {
  const value = createSessionCookieValue(role, secret, allowedPresentationId)
  return `${COOKIE_NAME}=${encodeURIComponent(value)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${SESSION_TTL_SECONDS}${isSecure ? '; Secure' : ''}`
}

export function clearSessionCookieHeader(isSecure: boolean): string {
  return `${COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0${isSecure ? '; Secure' : ''}`
}

export function isRequestSecure(req: http.IncomingMessage): boolean {
  const proto = req.headers['x-forwarded-proto']
  if (typeof proto === 'string' && proto.split(',')[0]?.trim() === 'https') {
    return true
  }
  return Boolean((req.socket as { encrypted?: boolean }).encrypted)
}

export function getClientIp(req: http.IncomingMessage): string {
  const forwarded = req.headers['x-forwarded-for']
  if (typeof forwarded === 'string' && forwarded.trim()) {
    return forwarded.split(',')[0].trim()
  }
  return req.socket.remoteAddress ?? 'unknown'
}

export function verifyPasswordForRole(
  password: string,
  config: AuthConfig,
): AuthRole | null {
  if (!password) return null
  if (
    config.adminPassword &&
    timingSafeEqualsText(password, config.adminPassword)
  ) {
    return 'admin'
  }
  if (
    config.groupPassword &&
    timingSafeEqualsText(password, config.groupPassword)
  ) {
    return 'group'
  }
  return null
}

export class LoginRateLimiter {
  private readonly entries = new Map<string, RateLimitEntry>()

  isBlocked(ip: string): { blocked: boolean; retryAfterSec: number } {
    const now = Date.now()
    const entry = this.entries.get(ip)
    if (!entry) return { blocked: false, retryAfterSec: 0 }
    if (now >= entry.resetAt) {
      this.entries.delete(ip)
      return { blocked: false, retryAfterSec: 0 }
    }
    if (entry.attempts >= RATE_LIMIT_MAX_ATTEMPTS) {
      return {
        blocked: true,
        retryAfterSec: Math.max(1, Math.ceil((entry.resetAt - now) / 1000)),
      }
    }
    return { blocked: false, retryAfterSec: 0 }
  }

  recordFailure(ip: string): void {
    const now = Date.now()
    const entry = this.entries.get(ip)
    if (!entry || now >= entry.resetAt) {
      this.entries.set(ip, {
        attempts: 1,
        resetAt: now + RATE_LIMIT_WINDOW_MS,
      })
      return
    }
    entry.attempts += 1
  }

  reset(ip: string): void {
    this.entries.delete(ip)
  }
}

export function renderLoginPageHtml(
  nextPath = '/',
  extraHeadTags = '',
  pageTitle = 'Sparky — Acceso privado',
): string {
  const safeNext = nextPath.startsWith('/') && !nextPath.startsWith('//') ? nextPath : '/'

  return `<!doctype html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="theme-color" content="#171916" />
    <title>${pageTitle}</title>${extraHeadTags}
    <style>
      *, *::before, *::after { box-sizing: border-box; }
      body {
        margin: 0;
        min-height: 100dvh;
        display: grid;
        place-items: center;
        padding: 20px;
        background: #171916;
        color: #f3f2ec;
        font-family: system-ui, -apple-system, "Segoe UI", sans-serif;
        -webkit-font-smoothing: antialiased;
      }
      .card {
        width: min(420px, 100%);
        border: 1px solid #393d35;
        border-radius: 2px;
        background: #252822;
        padding: 28px;
      }
      .brand {
        display: flex;
        align-items: center;
        gap: 10px;
        margin-bottom: 20px;
      }
      .mark {
        width: 22px;
        height: 22px;
        border: 2px solid #c8fa54;
        display: inline-block;
        position: relative;
      }
      .mark::after {
        content: "";
        position: absolute;
        inset: 4px;
        background: #c8fa54;
      }
      h1 {
        margin: 0;
        font-size: 20px;
        font-weight: 600;
        letter-spacing: -0.02em;
      }
      p {
        margin: 0 0 20px;
        font-size: 13px;
        line-height: 1.5;
        color: #a2a69b;
      }
      label {
        display: block;
        margin-bottom: 8px;
        font-size: 12px;
        font-weight: 500;
        color: #f3f2ec;
      }
      input[type="password"] {
        width: 100%;
        padding: 11px 12px;
        border: 1px solid #393d35;
        border-radius: 2px;
        background: #171916;
        color: #f3f2ec;
        font-size: 14px;
        outline: none;
      }
      input[type="password"]:focus {
        border-color: #c8fa54;
      }
      button {
        margin-top: 14px;
        width: 100%;
        padding: 11px 16px;
        border: 0;
        border-radius: 2px;
        background: #c8fa54;
        color: #171916;
        font-size: 14px;
        font-weight: 700;
        cursor: pointer;
      }
      button:disabled {
        opacity: 0.5;
        cursor: default;
      }
      .error {
        margin-top: 12px;
        padding: 10px 12px;
        border-left: 3px solid #c8fa54;
        background: #171916;
        font-size: 12px;
        color: #f3f2ec;
        display: none;
      }
      .foot {
        margin-top: 18px;
        padding-top: 14px;
        border-top: 1px solid #393d35;
        font-size: 11px;
        color: #a2a69b;
      }
    </style>
  </head>
  <body>
    <main class="card">
      <div class="brand">
        <svg width="40" height="40" viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <line x1="34" y1="15" x2="34" y2="9" stroke="#393d35" stroke-width="2" />
          <rect x="31" y="4" width="6" height="6" fill="#c8fa54" />
          <rect x="8" y="21" width="22" height="32" fill="#f3f2ec" />
          <path d="M18 15H54V43L44 53H18V15Z" fill="#252822" stroke="#393d35" stroke-width="2" />
          <path d="M54 43L44 53H49L54 48V43Z" fill="#c8fa54" />
          <rect x="23" y="22" width="26" height="16" rx="1" fill="#171916" />
          <rect x="29" y="27" width="4.5" height="6" fill="#c8fa54" />
          <rect x="38.5" y="27" width="4.5" height="6" fill="#c8fa54" />
          <rect x="24" y="44" width="14" height="2.5" fill="#f3f2ec" fill-opacity="0.75" />
          <rect x="24" y="55" width="7" height="3" fill="#393d35" />
          <rect x="37" y="55" width="7" height="3" fill="#393d35" />
        </svg>
        <h1>Sparky</h1>
      </div>
      <p>
        Acceso privado para exposiciones del equipo. Ingresa la clave de administrador o la clave compartida del grupo.
      </p>
      <form id="login-form">
        <label for="password">Clave de acceso</label>
        <input id="password" name="password" type="password" autocomplete="current-password" required autofocus />
        <button id="submit-btn" type="submit">Ingresar</button>
        <div id="error-box" class="error" role="alert"></div>
      </form>
      <div class="foot">
        Si estás intentando usar el control remoto móvil, escanea el código QR desde el visor de Sparky.
      </div>
    </main>
    <script>
      const form = document.getElementById('login-form');
      const input = document.getElementById('password');
      const btn = document.getElementById('submit-btn');
      const errBox = document.getElementById('error-box');
      const nextPath = ${JSON.stringify(safeNext)};

      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        errBox.style.display = 'none';
        btn.disabled = true;
        btn.textContent = 'Verificando...';
        try {
          const res = await fetch('/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ password: input.value, nextPath }),
          });
          const data = await res.json().catch(() => ({}));
          if (!res.ok || !data.ok) {
            errBox.textContent = data.error || 'Clave incorrecta.';
            errBox.style.display = 'block';
            btn.disabled = false;
            btn.textContent = 'Ingresar';
            input.select();
            return;
          }
          window.location.assign(nextPath);
        } catch {
          errBox.textContent = 'No se pudo conectar con el servidor.';
          errBox.style.display = 'block';
          btn.disabled = false;
          btn.textContent = 'Ingresar';
        }
      });
    </script>
  </body>
</html>`
}
