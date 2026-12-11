import {
  Check,
  ChevronLeft,
  ChevronRight,
  FileDown,
  LayoutGrid,
  Link2,
  LogOut,
  Maximize,
  Minimize,
  PenLine,
  Smartphone,
  StickyNote,
} from 'lucide-react'
import { Link } from 'react-router'
import { BRAND, ROUTES } from '@/shared/config'
import { SparkyMark } from '@/shared/ui'

interface DeckControlsProps {
  currentIndex: number
  totalSlides: number
  hasPrev: boolean
  hasNext: boolean
  blockedCount?: number
  notesOpen: boolean
  remoteModalOpen: boolean
  remoteConnected: boolean
  remoteSessionActive: boolean
  isFullscreen: boolean
  visible: boolean
  canNavigateToStudio?: boolean
  editorUrl?: string
  shareCopied?: boolean
  onShareLink?: () => void
  onExportPdf: () => void
  onLogout?: () => void
  onPrev: () => void
  onNext: () => void
  onToggleOverview: () => void
  onToggleNotes: () => void
  onToggleRemote: () => void
  onToggleFullscreen: () => void
  onReveal: () => void
}

export function DeckControls({
  currentIndex,
  totalSlides,
  hasPrev,
  hasNext,
  blockedCount = 0,
  notesOpen,
  remoteModalOpen,
  remoteConnected,
  remoteSessionActive,
  isFullscreen,
  visible,
  canNavigateToStudio = true,
  editorUrl,
  shareCopied = false,
  onShareLink,
  onExportPdf,
  onLogout,
  onPrev,
  onNext,
  onToggleOverview,
  onToggleNotes,
  onToggleRemote,
  onToggleFullscreen,
  onReveal,
}: DeckControlsProps) {
  const progressPct = ((currentIndex + 1) / totalSlides) * 100

  return (
    <>
      {/* Línea sutil de progreso siempre visible incluso con controles ocultos */}
      <div
        onMouseEnter={onReveal}
        className="fixed right-0 bottom-0 left-0 z-20 h-[3px] bg-outline/60 print:hidden"
      >
        <div
          className="h-full bg-lime transition-[width] duration-250 ease-out"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* Zona sensible inferior para revelar controles */}
      <div
        onMouseEnter={onReveal}
        className="fixed right-0 bottom-0 left-0 z-15 h-8 print:hidden"
      />

      <nav
        aria-label="Controles de presentación"
        onMouseEnter={onReveal}
        className={`fixed right-0 bottom-3 left-0 z-25 mx-auto flex w-fit max-w-[calc(100vw-1rem)] items-center gap-1 overflow-x-auto rounded-xs border border-outline bg-carbon px-2 py-1.5 text-paper shadow-2xl transition-all duration-250 sm:bottom-4 sm:gap-1.5 sm:px-2.5 sm:py-2 print:hidden ${
          visible
            ? 'translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-4 opacity-0'
        }`}
      >
        {canNavigateToStudio ? (
          <Link
            to={ROUTES.PRESENTATIONS}
            title={`Volver a ${BRAND.name}`}
            className="group inline-flex items-center gap-2 rounded-xs px-2.5 py-1.5 text-xs font-medium text-paper transition-colors hover:bg-graphite"
          >
            <SparkyMark className="h-4 w-4" />
            <span className="studio-heading hidden sm:inline">{BRAND.name}</span>
          </Link>
        ) : (
          <span className="inline-flex items-center gap-2 px-2.5 py-1.5 text-xs font-medium text-paper">
            <SparkyMark className="h-4 w-4" />
            <span className="studio-heading hidden sm:inline">{BRAND.name}</span>
          </span>
        )}

        <span aria-hidden="true" className="h-4 w-px bg-outline" />

        <button
          type="button"
          onClick={onPrev}
          disabled={!hasPrev}
          title="Diapositiva anterior (←)"
          className="inline-flex cursor-pointer items-center gap-1 rounded-xs px-2.5 py-1.5 text-xs font-medium text-paper transition-colors hover:bg-graphite disabled:cursor-default disabled:opacity-35"
        >
          <ChevronLeft className="h-4 w-4" />
          <span className="hidden sm:inline">Anterior</span>
        </button>

        <span className="min-w-[58px] text-center font-mono text-xs text-paper tabular-nums">
          {currentIndex + 1} / {totalSlides}
        </span>

        <button
          type="button"
          onClick={onNext}
          disabled={!hasNext}
          title="Diapositiva siguiente (→)"
          className="inline-flex cursor-pointer items-center gap-1 rounded-xs px-2.5 py-1.5 text-xs font-medium text-paper transition-colors hover:bg-graphite disabled:cursor-default disabled:opacity-35"
        >
          <span className="hidden sm:inline">Siguiente</span>
          <ChevronRight className="h-4 w-4" />
        </button>

        <span aria-hidden="true" className="h-4 w-px bg-outline" />

        <button
          type="button"
          onClick={onToggleOverview}
          title={
            blockedCount > 0
              ? `Índice de diapositivas (I) · ${blockedCount} bloqueada${blockedCount === 1 ? '' : 's'}`
              : 'Índice de diapositivas (I)'
          }
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-xs px-2.5 py-1.5 text-xs font-medium text-stone transition-colors hover:bg-graphite hover:text-paper"
        >
          <LayoutGrid className="h-3.5 w-3.5" />
          <span className="hidden md:inline">Índice</span>
          {blockedCount > 0 && (
            <span className="rounded-xs bg-graphite px-1 py-0.5 font-mono text-[10px] leading-none text-lime">
              -{blockedCount}
            </span>
          )}
        </button>

        <button
          type="button"
          onClick={onToggleNotes}
          title="Notas del expositor (N)"
          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xs px-2.5 py-1.5 text-xs font-medium transition-colors ${
            notesOpen
              ? 'bg-lime text-carbon'
              : 'text-stone hover:bg-graphite hover:text-paper'
          }`}
        >
          <StickyNote className="h-3.5 w-3.5" />
          <span className="hidden md:inline">Notas</span>
        </button>

        <button
          type="button"
          onClick={onToggleRemote}
          title={
            remoteConnected
              ? 'Control remoto vinculado (clic para gestionar)'
              : 'Control remoto móvil por QR'
          }
          className={`relative inline-flex cursor-pointer items-center gap-1.5 rounded-xs px-2.5 py-1.5 text-xs font-medium transition-colors ${
            remoteModalOpen
              ? 'bg-lime text-carbon'
              : remoteConnected
                ? 'bg-graphite text-lime hover:bg-graphite-hover'
                : remoteSessionActive
                  ? 'text-paper hover:bg-graphite'
                  : 'text-stone hover:bg-graphite hover:text-paper'
          }`}
        >
          <Smartphone className="h-3.5 w-3.5" />
          <span className="hidden md:inline">Remoto</span>
          {remoteConnected && !remoteModalOpen && (
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-lime"
            />
          )}
        </button>

        {onShareLink && (
          <button
            type="button"
            onClick={onShareLink}
            title="Copiar enlace directo sin contraseña (solo esta presentación)"
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xs px-2.5 py-1.5 text-xs font-medium transition-colors ${
              shareCopied
                ? 'bg-lime text-carbon'
                : 'text-stone hover:bg-graphite hover:text-paper'
            }`}
          >
            {shareCopied ? (
              <Check className="h-3.5 w-3.5" />
            ) : (
              <Link2 className="h-3.5 w-3.5" />
            )}
            <span className="hidden lg:inline">
              {shareCopied ? 'Copiado' : 'Compartir'}
            </span>
          </button>
        )}

        <button
          type="button"
          onClick={onExportPdf}
          title="Exportar todas las diapositivas a PDF"
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-xs px-2.5 py-1.5 text-xs font-medium text-stone transition-colors hover:bg-graphite hover:text-paper"
        >
          <FileDown className="h-3.5 w-3.5" />
          <span className="hidden lg:inline">PDF</span>
        </button>

        {editorUrl && (
          <Link
            to={editorUrl}
            title="Abrir en el editor"
            className="inline-flex items-center gap-1.5 rounded-xs px-2.5 py-1.5 text-xs font-medium text-stone transition-colors hover:bg-graphite hover:text-paper"
          >
            <PenLine className="h-3.5 w-3.5" />
            <span className="hidden md:inline">Editor</span>
          </Link>
        )}

        <button
          type="button"
          onClick={onToggleFullscreen}
          title="Pantalla completa (F)"
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-xs px-2.5 py-1.5 text-xs font-medium text-stone transition-colors hover:bg-graphite hover:text-paper"
        >
          {isFullscreen ? (
            <Minimize className="h-3.5 w-3.5" />
          ) : (
            <Maximize className="h-3.5 w-3.5" />
          )}
        </button>

        {onLogout && (
          <button
            type="button"
            onClick={onLogout}
            title="Cerrar sesión"
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xs px-2.5 py-1.5 text-xs font-medium text-stone transition-colors hover:bg-graphite hover:text-paper"
          >
            <LogOut className="h-3.5 w-3.5" />
          </button>
        )}
      </nav>
    </>
  )
}
