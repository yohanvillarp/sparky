import { useCallback, useEffect, useState } from 'react'

export type AuthRole = 'admin' | 'group'

interface AuthSessionState {
  authEnabled: boolean
  role: AuthRole | null
  allowedPresentationId: string | null
  logout: () => Promise<void>
}

export function useAuthSession(): AuthSessionState {
  const [authEnabled, setAuthEnabled] = useState(false)
  const [role, setRole] = useState<AuthRole | null>(null)
  const [allowedPresentationId, setAllowedPresentationId] = useState<
    string | null
  >(null)

  useEffect(() => {
    let cancelled = false
    fetch('/api/auth/me', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then(
        (
          data: {
            authEnabled?: boolean
            authenticated?: boolean
            role?: AuthRole | null
            allowedPresentationId?: string | null
          } | null,
        ) => {
          if (cancelled || !data) return
          setAuthEnabled(Boolean(data.authEnabled))
          setRole(data.authenticated ? (data.role ?? null) : null)
          setAllowedPresentationId(
            data.authenticated ? (data.allowedPresentationId ?? null) : null,
          )
        },
      )
      .catch(() => {
        // Sin servidor auth disponible en modo puramente estático
      })

    return () => {
      cancelled = true
    }
  }, [])

  const logout = useCallback(async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' })
    } finally {
      window.location.reload()
    }
  }, [])

  return { authEnabled, role, allowedPresentationId, logout }
}
