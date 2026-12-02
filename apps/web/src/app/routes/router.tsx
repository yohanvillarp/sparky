import { createBrowserRouter, Navigate } from 'react-router'
import { PresentationEditorPage } from '@/pages/editor'
import { HomePage } from '@/pages/home'
import { PresentationsPage } from '@/pages/presentations'
import { RemoteControlPage } from '@/pages/remote-control'
import { SourcesPage } from '@/pages/sources'
import { StylesPage } from '@/pages/styles'
import { getViewerRoute, ROUTES } from '@/shared/config'
import { ViewerRouteDispatcher } from './ViewerRouteDispatcher'

export const router = createBrowserRouter([
  {
    path: ROUTES.HOME,
    element: <HomePage />,
  },
  {
    path: ROUTES.PRESENTATIONS,
    element: <PresentationsPage />,
  },
  {
    path: ROUTES.SOURCES,
    element: <SourcesPage />,
  },
  {
    path: ROUTES.STYLES,
    element: <StylesPage />,
  },
  {
    path: ROUTES.EDITOR,
    element: <PresentationEditorPage />,
  },
  {
    path: ROUTES.VIEWER,
    element: <ViewerRouteDispatcher />,
  },
  {
    path: ROUTES.REMOTE_CONTROL,
    element: <RemoteControlPage />,
  },
  {
    path: ROUTES.EXPOSICION_01_LEGACY,
    element: <Navigate to={getViewerRoute('auditoria-siga-ha')} replace />,
  },
  {
    path: '*',
    element: <Navigate to={ROUTES.HOME} replace />,
  },
])
