import { Navigate, useParams } from 'react-router'
import { ExposicionCaucePage } from '@/pages/exposicion-cauce'
import { ExposicionEmapatPage } from '@/pages/exposicion-emapat'
import { ExposicionSigaHaPage } from '@/pages/exposicion-siga-ha'
import { getViewerRoute, ROUTES } from '@/shared/config'
import { useAuthSession } from '@/shared/lib/useAuthSession'

export function ViewerRouteDispatcher() {
  const { id } = useParams<{ id: string }>()
  const { authEnabled, role, allowedPresentationId } = useAuthSession()

  if (
    authEnabled &&
    role === 'group' &&
    allowedPresentationId &&
    id !== allowedPresentationId
  ) {
    return <Navigate to={getViewerRoute(allowedPresentationId)} replace />
  }

  if (id === '03-cauce-typo3') {
    return <ExposicionCaucePage />
  }
  if (id === '02-emapat-paper') {
    return <ExposicionEmapatPage />
  }
  if (id === 'auditoria-siga-ha') {
    return <ExposicionSigaHaPage />
  }
  return <Navigate to={ROUTES.PRESENTATIONS} replace />
}
