import { useEffect, useState } from 'react'
import {
  CREATIVE_DIRECTIONS,
  type CreativeDirection,
} from '@/entities/exposicion'
import { BRAND } from '@/shared/config'
import { StudioShell } from '@/widgets/studio-shell'

function DirectionSpecimen({ direction }: { direction: CreativeDirection }) {
  const { palettePreview, layoutScheme } = direction

  return (
    <div
      style={{
        backgroundColor: palettePreview.canvas,
        color: palettePreview.ink,
      }}
      className="relative aspect-[16/9] w-full overflow-hidden border-b border-outline p-4 select-none"
    >
      {layoutScheme === 'academic-split' && (
        <div className="grid h-full grid-cols-[1.08fr_0.92fr] gap-3">
          <div className="flex flex-col justify-between">
            <div>
              <div
                style={{ backgroundColor: palettePreview.accent }}
                className="h-1 w-10"
              />
              <div
                style={{ backgroundColor: palettePreview.ink }}
                className="mt-2 h-2.5 w-4/5"
              />
              <div
                style={{ backgroundColor: palettePreview.ink }}
                className="mt-1.5 h-1.5 w-3/5 opacity-35"
              />
            </div>
            <div className="space-y-1.5">
              <div
                style={{ borderColor: palettePreview.accent }}
                className="h-5 border-l-2 bg-black/5"
              />
              <div className="grid grid-cols-2 gap-1.5">
                <div className="h-5 bg-black/5" />
                <div className="h-5 bg-black/5" />
              </div>
            </div>
          </div>
          <div className="flex items-center justify-center border border-black/15 bg-white p-2">
            <div
              style={{ borderColor: palettePreview.accent }}
              className="h-full w-full border border-dashed opacity-70"
            />
          </div>
        </div>
      )}

      {layoutScheme === 'asymmetric-editorial' && (
        <div className="grid h-full grid-cols-[1.3fr_0.7fr] gap-3">
          <div className="flex flex-col justify-between">
            <div
              style={{ backgroundColor: palettePreview.ink }}
              className="h-3.5 w-3/4"
            />
            <div className="space-y-1.5">
              <div
                style={{ backgroundColor: palettePreview.surface }}
                className="h-12 w-full p-2"
              >
                <div
                  style={{ backgroundColor: palettePreview.accent }}
                  className="h-2 w-12"
                />
              </div>
            </div>
          </div>
          <div className="flex flex-col justify-end">
            <div
              style={{ backgroundColor: palettePreview.accent }}
              className="h-2/3 w-full"
            />
          </div>
        </div>
      )}

      {layoutScheme === 'technical-modular' && (
        <div className="flex h-full flex-col justify-between">
          <div className="flex items-center justify-between border-b border-black/15 pb-1.5">
            <div
              style={{ backgroundColor: palettePreview.ink }}
              className="h-2 w-24"
            />
            <div
              style={{ backgroundColor: palettePreview.accent }}
              className="h-2 w-8"
            />
          </div>
          <div className="grid flex-1 grid-cols-3 gap-2 pt-2">
            <div className="border border-black/15 bg-black/4" />
            <div
              style={{ backgroundColor: palettePreview.surface }}
              className="border border-black/15"
            />
            <div className="border border-black/15 bg-black/4" />
          </div>
        </div>
      )}
    </div>
  )
}

export function StylesPage() {
  const [selectedId, setSelectedId] = useState<string>(
    CREATIVE_DIRECTIONS[0]?.id ?? 'editorial-academico',
  )

  useEffect(() => {
    document.title = `Estilos — ${BRAND.name}`
  }, [])

  const active =
    CREATIVE_DIRECTIONS.find((d) => d.id === selectedId) ??
    CREATIVE_DIRECTIONS[0]

  return (
    <StudioShell>
      <div className="space-y-8">
        <header className="border-b border-outline pb-5">
          <h1 className="studio-heading text-2xl font-semibold tracking-[-0.03em] text-paper sm:text-3xl">
            Direcciones creativas
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-stone">
            Cada dirección define composición, densidad, ritmo, tratamiento
            gráfico, movimiento y jerarquía narrativa, más allá de una paleta de
            colores.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="space-y-4">
            {CREATIVE_DIRECTIONS.map((direction) => {
              const isSelected = direction.id === active?.id
              return (
                <button
                  key={direction.id}
                  type="button"
                  onClick={() => setSelectedId(direction.id)}
                  className={`block w-full cursor-pointer overflow-hidden rounded-xs border text-left transition-colors ${
                    isSelected
                      ? 'border-lime bg-graphite'
                      : 'border-outline bg-graphite/60 hover:border-stone/70'
                  }`}
                >
                  <div className="grid grid-cols-1 sm:grid-cols-[200px_1fr]">
                    <div className="border-outline sm:border-r [&>div]:h-full [&>div]:border-b-0">
                      <DirectionSpecimen direction={direction} />
                    </div>
                    <div className="flex flex-col justify-between p-4">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <h2 className="studio-heading text-base font-semibold text-paper">
                            {direction.name}
                          </h2>
                          {direction.appliedToProjectIds.length > 0 && (
                            <span className="text-[11px] font-medium text-lime">
                              En uso
                            </span>
                          )}
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-stone">
                          {direction.summary}
                        </p>
                      </div>

                      <div className="mt-3 flex items-center gap-1.5">
                        {Object.values(direction.palettePreview).map(
                          (hex, idx) => (
                            <span
                              key={`${direction.id}-${idx}`}
                              style={{ backgroundColor: hex }}
                              className="h-3.5 w-6 border border-outline"
                            />
                          ),
                        )}
                      </div>
                    </div>
                  </div>
                </button>
              )
            })}
          </div>

          {active && (
            <section
              aria-label={`Especificación de ${active.name}`}
              className="rounded-xs border border-outline bg-paper p-6 text-carbon sm:p-8"
            >
              <div className="flex items-baseline justify-between border-b border-paper-line pb-4">
                <h2 className="studio-heading text-xl font-semibold text-carbon">
                  {active.name}
                </h2>
                <span className="font-mono text-xs text-paper-muted">
                  Sistema reutilizable
                </span>
              </div>

              <dl className="mt-6 space-y-5 text-sm">
                <div>
                  <dt className="text-xs font-semibold text-paper-muted">
                    Composición
                  </dt>
                  <dd className="mt-1 leading-relaxed text-carbon">
                    {active.composition}
                  </dd>
                </div>
                <div className="border-t border-paper-line pt-4">
                  <dt className="text-xs font-semibold text-paper-muted">
                    Densidad informativa
                  </dt>
                  <dd className="mt-1 leading-relaxed text-carbon">
                    {active.density}
                  </dd>
                </div>
                <div className="border-t border-paper-line pt-4">
                  <dt className="text-xs font-semibold text-paper-muted">
                    Ritmo
                  </dt>
                  <dd className="mt-1 leading-relaxed text-carbon">
                    {active.rhythm}
                  </dd>
                </div>
                <div className="border-t border-paper-line pt-4">
                  <dt className="text-xs font-semibold text-paper-muted">
                    Tratamiento gráfico
                  </dt>
                  <dd className="mt-1 leading-relaxed text-carbon">
                    {active.graphicTreatment}
                  </dd>
                </div>
                <div className="border-t border-paper-line pt-4">
                  <dt className="text-xs font-semibold text-paper-muted">
                    Movimiento
                  </dt>
                  <dd className="mt-1 leading-relaxed text-carbon">
                    {active.motion}
                  </dd>
                </div>
                <div className="border-t border-paper-line pt-4">
                  <dt className="text-xs font-semibold text-paper-muted">
                    Jerarquía narrativa
                  </dt>
                  <dd className="mt-1 leading-relaxed text-carbon">
                    {active.narrativeHierarchy}
                  </dd>
                </div>
              </dl>
            </section>
          )}
        </div>
      </div>
    </StudioShell>
  )
}
