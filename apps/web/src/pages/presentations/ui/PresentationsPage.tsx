import { LayoutGrid, List, Search } from 'lucide-react'
import { useEffect, useState } from 'react'
import { PRESENTATIONS, PresentationThumbnail } from '@/entities/exposicion'
import { BRAND } from '@/shared/config'
import { StudioShell } from '@/widgets/studio-shell'

export function PresentationsPage() {
  const [query, setQuery] = useState('')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')

  useEffect(() => {
    document.title = `Presentaciones — ${BRAND.name}`
  }, [])

  const normalized = query.trim().toLowerCase()
  const filtered = PRESENTATIONS.filter((item) => {
    if (!normalized) return true
    return (
      item.title.toLowerCase().includes(normalized) ||
      item.subtitle.toLowerCase().includes(normalized) ||
      item.author.toLowerCase().includes(normalized)
    )
  })

  return (
    <StudioShell>
      <div className="space-y-8">
        <header className="flex flex-col justify-between gap-4 border-b border-outline pb-5 sm:flex-row sm:items-end">
          <div>
            <h1 className="studio-heading text-2xl font-semibold tracking-[-0.03em] text-paper sm:text-3xl">
              Presentaciones
            </h1>
            <p className="mt-1 text-sm text-stone">
              Biblioteca visual de proyectos listos para presentar o editar.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <label className="relative block w-full sm:w-72">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-stone" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar por título o autor..."
                className="w-full rounded-xs border border-outline bg-graphite py-2 pr-3 pl-9 text-sm text-paper placeholder-stone focus:border-lime focus:outline-none"
              />
            </label>

            <div className="flex rounded-xs border border-outline bg-graphite p-0.5">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-label="Vista en cuadrícula"
                className={`cursor-pointer rounded-xs p-1.5 transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-lime text-carbon'
                    : 'text-stone hover:text-paper'
                }`}
              >
                <LayoutGrid className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                aria-label="Vista en lista"
                className={`cursor-pointer rounded-xs p-1.5 transition-colors ${
                  viewMode === 'list'
                    ? 'bg-lime text-carbon'
                    : 'text-stone hover:text-paper'
                }`}
              >
                <List className="h-4 w-4" />
              </button>
            </div>
          </div>
        </header>

        {filtered.length > 0 ? (
          viewMode === 'grid' ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((project) => (
                <PresentationThumbnail key={project.id} project={project} />
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {filtered.map((project) => (
                <PresentationThumbnail
                  key={project.id}
                  project={project}
                  layout="row"
                />
              ))}
            </div>
          )
        ) : (
          <div className="rounded-xs border border-outline bg-graphite p-10 text-center">
            <p className="text-sm text-stone">
              No hay presentaciones que coincidan con "{query}".
            </p>
            <button
              type="button"
              onClick={() => setQuery('')}
              className="mt-3 cursor-pointer text-xs font-semibold text-lime hover:underline"
            >
              Limpiar búsqueda
            </button>
          </div>
        )}
      </div>
    </StudioShell>
  )
}
