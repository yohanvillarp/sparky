export const ROUTES = {
  HOME: '/',
  PRESENTATIONS: '/presentaciones',
  SOURCES: '/fuentes',
  STYLES: '/estilos',
  EDITOR: '/editor/:id',
  VIEWER: '/ver/:id',
  REMOTE_CONTROL: '/control',
  EXPOSICION_01_LEGACY: '/exposiciones/01-auditoria-siga-ha',
} as const

export function getEditorRoute(id: string) {
  return `/editor/${id}`
}

export function getViewerRoute(id: string, slideNumber?: number) {
  const base = `/ver/${id}`
  return slideNumber ? `${base}#s${slideNumber}` : base
}
