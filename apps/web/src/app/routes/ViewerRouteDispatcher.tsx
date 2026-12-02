import { Navigate, useParams } from 'react-router'
import { ExposicionEmapatPage } from '@/pages/exposicion-emapat'
import { ExposicionSigaHaPage } from '@/pages/exposicion-siga-ha'
import { ROUTES } from '@/shared/config'

export function ViewerRouteDispatcher() {
  const { id } = useParams<{ id: string }>()
  if (id === '02-emapat-paper') {
    return <ExposicionEmapatPage />
  }
  if (id === 'auditoria-siga-ha') {
    return <ExposicionSigaHaPage />
  }
  return <Navigate to={ROUTES.PRESENTATIONS} replace />
}
