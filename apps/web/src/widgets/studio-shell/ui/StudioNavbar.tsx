import { LogOut, PenLine } from 'lucide-react'
import { Link, NavLink } from 'react-router'
import { PRESENTATIONS } from '@/entities/exposicion'
import { BRAND, getEditorRoute, ROUTES } from '@/shared/config'
import { useAuthSession } from '@/shared/lib/useAuthSession'
import { SparkyMark } from '@/shared/ui'

const NAV_ITEMS = [
  { to: ROUTES.HOME, label: 'Inicio', end: true },
  { to: ROUTES.PRESENTATIONS, label: 'Presentaciones', end: false },
  { to: ROUTES.SOURCES, label: 'Fuentes', end: false },
  { to: ROUTES.STYLES, label: 'Estilos', end: false },
] as const

export function StudioNavbar() {
  const defaultProject = PRESENTATIONS[0]
  const { authEnabled, role, logout } = useAuthSession()
  const canOpenEditor = !authEnabled || role === 'admin'

  return (
    <header className="sticky top-0 z-30 border-b border-outline bg-carbon">
      <div className="mx-auto flex h-15 max-w-[1360px] items-center justify-between gap-4 px-5 sm:px-8">
        <Link
          to={ROUTES.HOME}
          className="group inline-flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime"
        >
          <SparkyMark className="h-6 w-6" />
          <span className="studio-heading text-[18px] font-semibold tracking-[-0.03em] text-paper">
            {BRAND.name}
          </span>
        </Link>

        <nav
          aria-label="Navegación principal"
          className="flex h-full items-stretch gap-1 sm:gap-2"
        >
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `relative inline-flex items-center px-3 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-lime sm:px-3.5 ${
                  isActive ? 'text-paper' : 'text-stone hover:text-paper'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute right-2 bottom-0 left-2 h-[2px] bg-lime"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {defaultProject && canOpenEditor && (
            <Link
              to={getEditorRoute(defaultProject.id)}
              className="inline-flex items-center gap-1.5 rounded-xs border border-outline bg-graphite px-3 py-1.5 text-xs font-medium text-paper transition-colors hover:border-stone hover:bg-graphite-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
            >
              <PenLine className="h-3.5 w-3.5 text-lime" />
              <span className="hidden sm:inline">Abrir editor</span>
            </Link>
          )}
          {authEnabled && role && (
            <button
              type="button"
              onClick={() => void logout()}
              title={`Sesión: ${role === 'admin' ? 'Administrador' : 'Grupo'} (clic para salir)`}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xs border border-outline bg-carbon px-2.5 py-1.5 text-xs font-medium text-stone transition-colors hover:border-stone hover:text-paper"
            >
              <span className="hidden font-mono text-[11px] text-lime md:inline">
                {role === 'admin' ? 'Admin' : 'Grupo'}
              </span>
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Salir</span>
            </button>
          )}
        </div>
      </div>
    </header>
  )
}
