import { ArrowUpRight, PenLine, Play } from 'lucide-react'
import { Link } from 'react-router'
import { getEditorRoute, getViewerRoute } from '@/shared/config'
import type { PresentationProject } from '../model/types'

interface PresentationThumbnailProps {
  project: PresentationProject
  layout?: 'card' | 'row'
}

/**
 * Miniatura visual real (16:9) construida a partir de la portada auténtica
 * de cada presentación, preservando su propia identidad cromática separada
 * de la interfaz de Sparky.
 */
function RealCoverStage({ project }: { project: PresentationProject }) {
  const { cover } = project

  return (
    <div
      style={{
        backgroundColor: cover.canvasBg,
        color: cover.inkColor,
      }}
      className="relative aspect-video w-full overflow-hidden border-b border-outline p-5 select-none"
    >
      <div
        style={{ borderColor: cover.dividerColor }}
        className="flex items-center justify-between border-b pb-1.5 text-[9px] font-semibold tracking-[0.12em] uppercase opacity-80"
      >
        <span>Apertura</span>
        <span>{cover.organization}</span>
      </div>

      <div className="mt-3 grid h-[calc(100%-34px)] grid-cols-[1.55fr_0.55fr] items-center gap-3">
        <div className="min-w-0">
          <p
            style={{ color: cover.accentColor }}
            className="text-[9px] font-bold tracking-[0.08em] uppercase"
          >
            {cover.eyebrow}
          </p>
          <p className="mt-1 line-clamp-3 text-[13px] leading-[1.16] font-bold tracking-tight">
            {cover.title}
          </p>
          <p className="mt-1.5 truncate text-[10px] opacity-80">
            {cover.subtitle}
          </p>
        </div>

        <div
          style={{ borderColor: cover.dividerColor }}
          className="flex h-full flex-col items-start justify-center border-l pl-3"
        >
          {cover.crestSrc && (
            <img
              src={cover.crestSrc}
              alt=""
              className="mb-1.5 h-8 w-7 bg-[#f8f7f2] object-contain p-0.5"
            />
          )}
          <span className="text-[10px] font-bold tracking-[0.14em]">
            {cover.organization}
          </span>
          <span className="mt-0.5 text-[8px] opacity-75">{project.date}</span>
        </div>
      </div>
    </div>
  )
}

export function PresentationThumbnail({
  project,
  layout = 'card',
}: PresentationThumbnailProps) {
  const viewerUrl = getViewerRoute(project.id)
  const editorUrl = getEditorRoute(project.id)

  if (layout === 'row') {
    return (
      <article className="group grid grid-cols-1 overflow-hidden rounded-xs border border-outline bg-graphite transition-colors duration-200 hover:border-stone/70 md:grid-cols-[280px_1fr_auto]">
        <Link to={viewerUrl} className="block border-outline md:border-r">
          <div className="h-full [&>div]:h-full [&>div]:border-b-0">
            <RealCoverStage project={project} />
          </div>
        </Link>

        <div className="flex flex-col justify-between p-5">
          <div>
            <Link
              to={viewerUrl}
              className="studio-heading text-lg leading-snug font-semibold text-paper transition-colors group-hover:text-lime"
            >
              {project.title}
            </Link>
            <p className="mt-1 text-sm text-stone">{project.subtitle}</p>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-stone">
            <span className="font-mono text-paper">
              {project.slidesCount} diapositivas
            </span>
            <span>{project.author}</span>
            <span>{project.date}</span>
          </div>
        </div>

        <div className="flex items-center gap-2 border-t border-outline p-4 md:flex-col md:justify-center md:border-t-0 md:border-l">
          <Link
            to={viewerUrl}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xs bg-lime px-4 py-2 text-xs font-semibold text-carbon transition-colors hover:bg-paper md:w-32 md:flex-none"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            <span>Presentar</span>
          </Link>
          <Link
            to={editorUrl}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xs border border-outline bg-carbon px-4 py-2 text-xs font-medium text-paper transition-colors hover:border-stone md:w-32 md:flex-none"
          >
            <PenLine className="h-3.5 w-3.5" />
            <span>Editor</span>
          </Link>
        </div>
      </article>
    )
  }

  return (
    <article className="group flex flex-col overflow-hidden rounded-xs border border-outline bg-graphite transition-colors duration-200 hover:border-stone/70">
      <Link to={viewerUrl} className="relative block overflow-hidden">
        <RealCoverStage project={project} />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-lime transition-transform duration-300 group-hover:scale-x-100" />
      </Link>

      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <Link
            to={viewerUrl}
            className="studio-heading block text-base leading-snug font-semibold text-paper transition-colors group-hover:text-lime"
          >
            {project.title}
          </Link>
          <p className="mt-1 text-sm text-stone">{project.subtitle}</p>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-outline pt-3 text-xs text-stone">
          <span className="font-mono text-paper">
            {project.slidesCount} diapositivas
          </span>
          <div className="flex items-center gap-3">
            <Link
              to={editorUrl}
              className="inline-flex items-center gap-1 text-stone transition-colors hover:text-paper"
            >
              <PenLine className="h-3.5 w-3.5" />
              <span>Editor</span>
            </Link>
            <Link
              to={viewerUrl}
              className="inline-flex items-center gap-1 font-semibold text-lime transition-colors hover:text-paper"
            >
              <span>Presentar</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  )
}
