import {
  ChevronLeft,
  ChevronRight,
  FolderOpen,
  MessageSquareText,
  PanelLeft,
  PanelRight,
  Play,
  RotateCcw,
  Sliders,
} from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router'
import {
  CREATIVE_DIRECTIONS,
  getPresentationById,
  SOURCE_ASSETS,
  type ZoomImagePayload,
} from '@/entities/exposicion'
import {
  CAUCE_SLIDES_META,
  renderCauceSlide,
} from '@/pages/exposicion-cauce'
import {
  EMAPAT_SLIDES_META,
  renderEmapatSlide,
} from '@/pages/exposicion-emapat'
import {
  renderSigaHaSlide,
  SIGA_HA_SLIDES_META,
} from '@/pages/exposicion-siga-ha'
import {
  AI_ENGINE_STATUS,
  BRAND,
  getViewerRoute,
  ROUTES,
  SLIDE_REVISION_PRESETS,
} from '@/shared/config'
import { SparkyMark } from '@/shared/ui'
import { ImageZoomModal } from '@/widgets/presentation-viewer'

type InspectorTab = 'slide' | 'sources' | 'ai'

function getInitialSlideFromHash(total: number): number {
  const match = window.location.hash.match(/^#s(\d+)$/)
  if (!match) return 0
  const parsed = Number(match[1]) - 1
  return Math.max(0, Math.min(total - 1, parsed))
}

export function PresentationEditorPage() {
  const { id } = useParams<{ id: string }>()
  const project = getPresentationById(id)

  const isCauce = project?.id === '03-cauce-typo3'
  const isEmapat = project?.id === '02-emapat-paper'
  const slides = isCauce
    ? CAUCE_SLIDES_META
    : isEmapat
      ? EMAPAT_SLIDES_META
      : SIGA_HA_SLIDES_META
  const renderDeckSlide = isCauce
    ? renderCauceSlide
    : isEmapat
      ? renderEmapatSlide
      : renderSigaHaSlide
  const [currentIndex, setCurrentIndex] = useState(() =>
    getInitialSlideFromHash(slides.length),
  )
  const [showLeftPanel, setShowLeftPanel] = useState(true)
  const [showRightPanel, setShowRightPanel] = useState(true)
  const [activeTab, setActiveTab] = useState<InspectorTab>('slide')
  const [scale, setScale] = useState(0.6)
  const [zoomImage, setZoomImage] = useState<ZoomImagePayload | null>(null)

  const [notesBySlide, setNotesBySlide] = useState<Record<number, string>>(() =>
    Object.fromEntries(slides.map((s) => [s.id, s.notes])),
  )
  const [revisionPrompt, setRevisionPrompt] = useState('')
  const [preserveContent, setPreserveContent] = useState(true)
  const [preserveStyle, setPreserveStyle] = useState(true)
  const [stagedNotice, setStagedNotice] = useState(false)

  const stageRef = useRef<HTMLDivElement>(null)

  const goToSlide = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(slides.length - 1, index))
      setCurrentIndex(clamped)
      setStagedNotice(false)
      const targetHash = `#s${clamped + 1}`
      if (window.location.hash !== targetHash) {
        window.history.replaceState(null, '', targetHash)
      }
    },
    [slides.length],
  )

  useEffect(() => {
    if (project) {
      document.title = `Editor: ${project.title} — ${BRAND.name}`
    }
  }, [project])

  useEffect(() => {
    const container = stageRef.current
    if (!container) return

    const updateScale = () => {
      const padX = 48
      const padY = 48
      const availW = Math.max(240, container.clientWidth - padX)
      const availH = Math.max(160, container.clientHeight - padY)
      const next = Math.min(availW / 1440, availH / 810)
      setScale(next > 0 ? next : 0.5)
    }

    updateScale()
    const observer = new ResizeObserver(updateScale)
    observer.observe(container)
    return () => observer.disconnect()
  }, [showLeftPanel, showRightPanel])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setZoomImage(null)
        return
      }
      const tag = (document.activeElement as HTMLElement | null)?.tagName ?? ''
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(tag)) return

      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault()
        goToSlide(currentIndex + 1)
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault()
        goToSlide(currentIndex - 1)
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [currentIndex, goToSlide])

  if (!project) {
    return <Navigate to={ROUTES.PRESENTATIONS} replace />
  }

  const activeSlide = slides[currentIndex]
  const activeDirection = CREATIVE_DIRECTIONS.find(
    (d) => d.id === project.directionId,
  )
  const projectAssets = SOURCE_ASSETS.filter(
    (asset) => asset.presentationId === project.id,
  )
  const slideAssets = projectAssets.filter((asset) =>
    asset.usedInSlides.includes(activeSlide.id),
  )

  const currentNote = notesBySlide[activeSlide.id] ?? activeSlide.notes
  const noteModified = currentNote !== activeSlide.notes

  return (
    <div className="studio-root flex h-screen flex-col overflow-hidden bg-carbon text-paper">
      {/* Barra superior del editor */}
      <header className="flex h-13 shrink-0 items-center justify-between gap-3 border-b border-outline bg-carbon px-4">
        <div className="flex min-w-0 items-center gap-3">
          <Link
            to={ROUTES.PRESENTATIONS}
            title="Volver a presentaciones"
            className="group inline-flex shrink-0 items-center gap-2 rounded-xs px-2 py-1.5 text-xs font-medium text-paper transition-colors hover:bg-graphite"
          >
            <SparkyMark className="h-5 w-5" />
            <span className="studio-heading hidden sm:inline">
              {BRAND.name}
            </span>
          </Link>

          <span aria-hidden="true" className="h-4 w-px bg-outline" />

          <div className="min-w-0">
            <h1 className="studio-heading truncate text-sm font-semibold text-paper">
              {project.title}
            </h1>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={() => setShowLeftPanel((prev) => !prev)}
            title={
              showLeftPanel ? 'Ocultar miniaturas' : 'Mostrar miniaturas'
            }
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xs border px-2.5 py-1.5 text-xs font-medium transition-colors ${
              showLeftPanel
                ? 'border-stone/60 bg-graphite text-paper'
                : 'border-outline bg-carbon text-stone hover:text-paper'
            }`}
          >
            <PanelLeft className="h-3.5 w-3.5" />
            <span className="hidden lg:inline">Láminas</span>
          </button>

          <button
            type="button"
            onClick={() => setShowRightPanel((prev) => !prev)}
            title={
              showRightPanel
                ? 'Ocultar panel contextual'
                : 'Mostrar panel contextual'
            }
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xs border px-2.5 py-1.5 text-xs font-medium transition-colors ${
              showRightPanel
                ? 'border-stone/60 bg-graphite text-paper'
                : 'border-outline bg-carbon text-stone hover:text-paper'
            }`}
          >
            <PanelRight className="h-3.5 w-3.5" />
            <span className="hidden lg:inline">Panel</span>
          </button>

          <span aria-hidden="true" className="mx-1 h-4 w-px bg-outline" />

          <div className="hidden items-center gap-1 sm:flex">
            <button
              type="button"
              onClick={() => goToSlide(currentIndex - 1)}
              disabled={currentIndex === 0}
              aria-label="Diapositiva anterior"
              className="cursor-pointer rounded-xs border border-outline bg-graphite p-1.5 text-paper transition-colors hover:border-stone disabled:cursor-default disabled:opacity-35"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>
            <span className="min-w-[54px] text-center font-mono text-xs text-paper tabular-nums">
              {currentIndex + 1} / {slides.length}
            </span>
            <button
              type="button"
              onClick={() => goToSlide(currentIndex + 1)}
              disabled={currentIndex === slides.length - 1}
              aria-label="Diapositiva siguiente"
              className="cursor-pointer rounded-xs border border-outline bg-graphite p-1.5 text-paper transition-colors hover:border-stone disabled:cursor-default disabled:opacity-35"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <Link
            to={getViewerRoute(project.id, currentIndex + 1)}
            className="ml-1 inline-flex items-center gap-1.5 rounded-xs bg-lime px-3.5 py-1.5 text-xs font-semibold text-carbon transition-colors hover:bg-paper"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            <span>Presentar</span>
          </Link>
        </div>
      </header>

      {/* Área de trabajo principal centrada en el lienzo */}
      <div className="flex min-h-0 flex-1 overflow-hidden">
        {/* Panel izquierdo: navegación de diapositivas */}
        {showLeftPanel && (
          <aside
            aria-label="Navegación de diapositivas"
            className="flex w-[240px] shrink-0 flex-col border-r border-outline bg-carbon"
          >
            <div className="flex items-center justify-between border-b border-outline px-4 py-2.5 text-xs text-stone">
              <span className="font-medium text-paper">Diapositivas</span>
              <span className="font-mono">{slides.length}</span>
            </div>

            <div className="flex-1 space-y-2 overflow-y-auto p-3">
              {slides.map((slide, idx) => {
                const isSelected = idx === currentIndex
                const isCover = idx === 0 || idx === slides.length - 1
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => goToSlide(idx)}
                    className={`group flex w-full cursor-pointer items-start gap-2.5 rounded-xs border p-2 text-left transition-colors ${
                      isSelected
                        ? 'border-lime bg-graphite'
                        : 'border-outline bg-graphite/40 hover:border-stone/70 hover:bg-graphite'
                    }`}
                  >
                    <span
                      className={`mt-0.5 w-5 shrink-0 font-mono text-[11px] tabular-nums ${
                        isSelected ? 'font-semibold text-lime' : 'text-stone'
                      }`}
                    >
                      {slide.id}
                    </span>

                    <div className="min-w-0 flex-1">
                      <div
                        className={`mb-1.5 aspect-video w-full overflow-hidden border p-1.5 ${
                          isCover
                            ? 'border-[#3a6354] bg-[#143d32] text-[#f9f8f1]'
                            : 'border-[#d6ddd6] bg-[#f8f7f2] text-[#163a30]'
                        }`}
                      >
                        <span className="block truncate text-[7px] font-semibold tracking-wider uppercase opacity-70">
                          {slide.section}
                        </span>
                        <span className="mt-0.5 line-clamp-2 block text-[8px] leading-tight font-bold">
                          {slide.title}
                        </span>
                      </div>
                      <span
                        className={`block truncate text-xs font-medium ${
                          isSelected ? 'text-paper' : 'text-stone group-hover:text-paper'
                        }`}
                      >
                        {slide.title}
                      </span>
                    </div>
                  </button>
                )
              })}
            </div>
          </aside>
        )}

        {/* Lienzo central 16:9 */}
        <main
          ref={stageRef}
          className="relative flex min-w-0 flex-1 items-center justify-center overflow-hidden bg-carbon p-6"
        >
          <div
            style={{
              width: 1440 * scale,
              height: 810 * scale,
            }}
            className="relative shrink-0 overflow-hidden ring-1 ring-outline shadow-[0_20px_50px_rgba(0,0,0,0.45)]"
          >
            <div
              style={{
                width: 1440,
                height: 810,
                transform: `scale(${scale})`,
              }}
              className="origin-top-left bg-[#f8f7f2] text-[#17312a]"
            >
              <div key={currentIndex} className="h-full w-full">
                {renderDeckSlide(currentIndex, {
                  goToSlide,
                  onZoom: setZoomImage,
                })}
              </div>
            </div>
          </div>

          <div className="pointer-events-none absolute bottom-3 left-4 font-mono text-[11px] text-stone">
            {project.aspectRatio} · {Math.round(scale * 100)}%
          </div>
        </main>

        {/* Panel derecho contextual */}
        {showRightPanel && (
          <aside
            aria-label="Inspector contextual"
            className="flex w-[320px] shrink-0 flex-col border-l border-outline bg-graphite"
          >
            <div className="grid grid-cols-3 border-b border-outline text-xs font-medium">
              {(
                [
                  { id: 'slide', label: 'Propiedades', icon: Sliders },
                  { id: 'sources', label: 'Fuentes', icon: FolderOpen },
                  { id: 'ai', label: 'Asistente', icon: MessageSquareText },
                ] as const
              ).map((tab) => {
                const Icon = tab.icon
                const isActive = activeTab === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative flex cursor-pointer items-center justify-center gap-1.5 py-3 transition-colors ${
                      isActive ? 'text-paper' : 'text-stone hover:text-paper'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{tab.label}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute right-2 bottom-0 left-2 h-[2px] bg-lime"
                      />
                    )}
                  </button>
                )
              })}
            </div>

            <div className="flex-1 overflow-y-auto p-4 text-sm">
              {activeTab === 'slide' && (
                <div className="space-y-5">
                  <div>
                    <span className="font-mono text-[11px] text-lime">
                      Diapositiva {activeSlide.id} · {activeSlide.section}
                    </span>
                    <h2 className="studio-heading mt-1 text-base font-semibold text-paper">
                      {activeSlide.title}
                    </h2>
                  </div>

                  <div className="border-t border-outline pt-4">
                    <div className="flex items-center justify-between">
                      <label
                        htmlFor="editor-slide-notes"
                        className="text-xs font-medium text-stone"
                      >
                        Notas del expositor
                      </label>
                      {noteModified && (
                        <button
                          type="button"
                          onClick={() =>
                            setNotesBySlide((prev) => ({
                              ...prev,
                              [activeSlide.id]: activeSlide.notes,
                            }))
                          }
                          className="inline-flex cursor-pointer items-center gap-1 text-[11px] text-stone hover:text-paper"
                        >
                          <RotateCcw className="h-3 w-3" />
                          Restaurar
                        </button>
                      )}
                    </div>
                    <textarea
                      id="editor-slide-notes"
                      rows={5}
                      value={currentNote}
                      onChange={(e) =>
                        setNotesBySlide((prev) => ({
                          ...prev,
                          [activeSlide.id]: e.target.value,
                        }))
                      }
                      className="mt-2 w-full resize-none rounded-xs border border-outline bg-carbon p-3 text-xs leading-relaxed text-paper focus:border-lime focus:outline-none"
                    />
                  </div>

                  <div className="space-y-2 border-t border-outline pt-4 text-xs">
                    <div className="flex justify-between">
                      <span className="text-stone">Dirección activa</span>
                      <span className="font-medium text-paper">
                        {activeDirection?.name ?? 'Personalizada'}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-stone">Formato</span>
                      <span className="font-mono text-paper">
                        {project.aspectRatio}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-stone">Implementación</span>
                      <span className="text-paper">Interactiva en código</span>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'sources' && (
                <div className="space-y-4">
                  <p className="text-xs leading-relaxed text-stone">
                    {slideAssets.length > 0
                      ? `Recursos vinculados a la diapositiva ${activeSlide.id}:`
                      : `Esta diapositiva no incluye imágenes adjuntas. Se muestran los recursos del proyecto:`}
                  </p>

                  <div className="space-y-3">
                    {(slideAssets.length > 0 ? slideAssets : projectAssets).map(
                      (asset) => (
                        <div
                          key={asset.id}
                          className="overflow-hidden rounded-xs border border-outline bg-carbon"
                        >
                          {asset.src && (
                            <button
                              type="button"
                              onClick={() =>
                                setZoomImage({
                                  src: asset.src!,
                                  alt: asset.title,
                                  caption: asset.reference,
                                })
                              }
                              className="flex aspect-[16/10] w-full cursor-pointer items-center justify-center bg-pure-paper p-2"
                            >
                              <img
                                src={asset.src}
                                alt={asset.title}
                                className="max-h-full max-w-full object-contain"
                              />
                            </button>
                          )}
                          <div className="p-3">
                            <span
                              className={`block text-[11px] font-medium ${
                                asset.origin === 'original'
                                  ? 'text-lime'
                                  : 'text-stone'
                              }`}
                            >
                              {asset.origin === 'original'
                                ? 'Original del documento'
                                : 'Recurso generado'}
                            </span>
                            <p className="mt-0.5 text-xs font-medium text-paper">
                              {asset.title}
                            </p>
                            <p className="mt-0.5 text-[11px] text-stone">
                              {asset.reference}
                            </p>
                          </div>
                        </div>
                      ),
                    )}
                  </div>
                </div>
              )}

              {activeTab === 'ai' && (
                <div className="space-y-4">
                  <div>
                    <span className="font-mono text-[11px] text-lime">
                      Edición localizada · Diapositiva {activeSlide.id}
                    </span>
                    <p className="mt-1 text-xs leading-relaxed text-stone">
                      Formula cambios específicos sobre esta lámina sin afectar
                      el resto de la presentación.
                    </p>
                  </div>

                  <textarea
                    rows={4}
                    value={revisionPrompt}
                    onChange={(e) => {
                      setRevisionPrompt(e.target.value)
                      setStagedNotice(false)
                    }}
                    placeholder="Ej.: Cambia la composición a dos columnas manteniendo intactas las citas legales..."
                    className="w-full resize-none rounded-xs border border-outline bg-carbon p-3 text-xs leading-relaxed text-paper placeholder-stone focus:border-lime focus:outline-none"
                  />

                  <div className="space-y-1.5">
                    <span className="block text-[11px] font-medium text-stone">
                      Instrucciones frecuentes
                    </span>
                    {SLIDE_REVISION_PRESETS.map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => {
                          setRevisionPrompt(preset)
                          setStagedNotice(false)
                        }}
                        className="block w-full cursor-pointer rounded-xs border border-outline bg-carbon px-2.5 py-2 text-left text-xs text-paper transition-colors hover:border-stone"
                      >
                        {preset}
                      </button>
                    ))}
                  </div>

                  <div className="space-y-2 border-t border-outline pt-3 text-xs text-paper">
                    <label className="flex cursor-pointer items-center gap-2">
                      <input
                        type="checkbox"
                        checked={preserveContent}
                        onChange={(e) => setPreserveContent(e.target.checked)}
                        className="accent-lime"
                      />
                      <span>Conservar contenido textual</span>
                    </label>
                    <label className="flex cursor-pointer items-center gap-2">
                      <input
                        type="checkbox"
                        checked={preserveStyle}
                        onChange={(e) => setPreserveStyle(e.target.checked)}
                        className="accent-lime"
                      />
                      <span>Mantener estilo de la presentación</span>
                    </label>
                  </div>

                  <button
                    type="button"
                    disabled={revisionPrompt.trim().length === 0}
                    onClick={() => setStagedNotice(true)}
                    className="w-full cursor-pointer rounded-xs bg-lime px-3 py-2 text-xs font-semibold text-carbon transition-colors hover:bg-paper disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Registrar instrucción
                  </button>

                  {stagedNotice && (
                    <p className="rounded-xs border border-outline bg-carbon p-3 text-[11px] leading-relaxed text-stone">
                      {AI_ENGINE_STATUS.statusMessage}
                    </p>
                  )}
                </div>
              )}
            </div>
          </aside>
        )}
      </div>

      {zoomImage && (
        <ImageZoomModal image={zoomImage} onClose={() => setZoomImage(null)} />
      )}
    </div>
  )
}
