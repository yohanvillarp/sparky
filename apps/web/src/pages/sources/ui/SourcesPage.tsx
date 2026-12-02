import { ArrowUpRight, FileUp, Maximize2, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import {
  SOURCE_ASSETS,
  type SourceAsset,
  type SourceOrigin,
} from '@/entities/exposicion'
import { BRAND, getEditorRoute } from '@/shared/config'
import { StudioShell } from '@/widgets/studio-shell'

const ORIGIN_FILTERS: { id: 'todos' | SourceOrigin; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'original', label: 'Originales' },
  { id: 'generated', label: 'Generados' },
  { id: 'modified', label: 'Modificados' },
]

const ORIGIN_LABEL: Record<SourceOrigin, string> = {
  original: 'Original del documento',
  generated: 'Recurso generado',
  modified: 'Recurso modificado',
}

export function SourcesPage() {
  const [originFilter, setOriginFilter] = useState<'todos' | SourceOrigin>(
    'todos',
  )
  const [selectedAsset, setSelectedAsset] = useState<SourceAsset | null>(null)
  const [intakeNotice, setIntakeNotice] = useState(false)

  useEffect(() => {
    document.title = `Fuentes — ${BRAND.name}`
  }, [])

  const filtered = SOURCE_ASSETS.filter(
    (asset) => originFilter === 'todos' || asset.origin === originFilter,
  )

  return (
    <StudioShell>
      <div className="space-y-8">
        <header className="flex flex-col justify-between gap-4 border-b border-outline pb-5 sm:flex-row sm:items-end">
          <div>
            <h1 className="studio-heading text-2xl font-semibold tracking-[-0.03em] text-paper sm:text-3xl">
              Fuentes y recursos
            </h1>
            <p className="mt-1 text-sm text-stone">
              Diagramas, imágenes e identidad trazables hacia los documentos de
              origen.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex rounded-xs border border-outline bg-graphite p-0.5">
              {ORIGIN_FILTERS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setOriginFilter(tab.id)}
                  className={`cursor-pointer rounded-xs px-3 py-1.5 text-xs font-medium transition-colors ${
                    originFilter === tab.id
                      ? 'bg-lime text-carbon'
                      : 'text-stone hover:text-paper'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setIntakeNotice((prev) => !prev)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xs border border-outline bg-graphite px-3 py-2 text-xs font-medium text-paper transition-colors hover:border-stone"
            >
              <FileUp className="h-3.5 w-3.5 text-lime" />
              <span>Incorporar documento</span>
            </button>
          </div>
        </header>

        {intakeNotice && (
          <div className="flex items-start justify-between gap-4 rounded-xs border border-outline bg-graphite px-5 py-4 text-sm text-paper">
            <div>
              <p className="font-medium text-lime">
                Extracción automática de documentos pendiente de integración
              </p>
              <p className="mt-1 text-xs leading-relaxed text-stone">
                Próximamente podrás subir archivos PDF o DOCX para extraer
                automáticamente tablas, figuras, diagramas y citas preservando
                su referencia exacta.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIntakeNotice(false)}
              aria-label="Cerrar aviso"
              className="cursor-pointer p-1 text-stone hover:text-paper"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {filtered.map((asset) => (
              <article
                key={asset.id}
                className="group flex flex-col overflow-hidden rounded-xs border border-outline bg-graphite transition-colors hover:border-stone/70"
              >
                <button
                  type="button"
                  onClick={() => setSelectedAsset(asset)}
                  className="relative flex aspect-[4/3] w-full cursor-pointer items-center justify-center overflow-hidden border-b border-outline bg-pure-paper p-3"
                >
                  {asset.src && (
                    <img
                      src={asset.src}
                      alt={asset.title}
                      className="max-h-full max-w-full object-contain transition-transform duration-250 group-hover:scale-[1.02]"
                    />
                  )}
                  <span className="pointer-events-none absolute right-2 bottom-2 inline-flex items-center gap-1 rounded-xs bg-carbon/90 px-2 py-1 text-[11px] text-paper opacity-0 transition-opacity group-hover:opacity-100">
                    <Maximize2 className="h-3 w-3" />
                    Inspeccionar
                  </span>
                </button>

                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span
                        className={
                          asset.origin === 'original'
                            ? 'font-medium text-lime'
                            : 'font-medium text-stone'
                        }
                      >
                        {ORIGIN_LABEL[asset.origin]}
                      </span>
                      <span className="font-mono text-stone">
                        Lám. {asset.usedInSlides.join(', ')}
                      </span>
                    </div>
                    <h2 className="studio-heading mt-1.5 text-sm font-semibold text-paper">
                      {asset.title}
                    </h2>
                    <p className="mt-1 text-xs text-stone">{asset.reference}</p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-outline pt-3 text-xs">
                    <span className="capitalize text-stone">{asset.kind}</span>
                    <Link
                      to={`${getEditorRoute(asset.presentationId)}#s${asset.usedInSlides[0] ?? 1}`}
                      className="inline-flex items-center gap-1 font-medium text-paper transition-colors hover:text-lime"
                    >
                      <span>Ver en editor</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-xs border border-outline bg-graphite p-10 text-center text-sm text-stone">
            Todavía no hay recursos registrados en esta categoría.
          </div>
        )}
      </div>

      {selectedAsset && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedAsset.title}
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedAsset(null)
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-carbon/92 p-6"
        >
          <div className="relative grid max-h-[90vh] w-[min(960px,94vw)] grid-cols-1 overflow-auto rounded-xs border border-outline bg-carbon text-paper shadow-2xl md:grid-cols-[1.4fr_0.9fr]">
            <div className="flex items-center justify-center bg-pure-paper p-6">
              {selectedAsset.src && (
                <img
                  src={selectedAsset.src}
                  alt={selectedAsset.title}
                  className="max-h-[70vh] max-w-full object-contain"
                />
              )}
            </div>
            <div className="flex flex-col justify-between border-t border-outline p-6 md:border-t-0 md:border-l">
              <div>
                <div className="flex items-start justify-between gap-3">
                  <span className="text-xs font-medium text-lime">
                    {ORIGIN_LABEL[selectedAsset.origin]}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedAsset(null)}
                    aria-label="Cerrar vista"
                    className="cursor-pointer rounded-xs border border-outline bg-graphite p-1.5 text-paper hover:border-stone"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <h3 className="studio-heading mt-3 text-lg font-semibold text-paper">
                  {selectedAsset.title}
                </h3>
                <p className="mt-1 text-xs text-stone">
                  {selectedAsset.reference}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-paper/90">
                  {selectedAsset.notes}
                </p>
              </div>

              <div className="mt-6 border-t border-outline pt-4">
                <p className="font-mono text-xs text-stone">
                  Utilizado en diapositiva {selectedAsset.usedInSlides.join(', ')}
                </p>
                <Link
                  to={`${getEditorRoute(selectedAsset.presentationId)}#s${selectedAsset.usedInSlides[0] ?? 1}`}
                  className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-xs bg-lime px-4 py-2 text-xs font-semibold text-carbon transition-colors hover:bg-paper"
                >
                  <span>Abrir diapositiva en editor</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </StudioShell>
  )
}
