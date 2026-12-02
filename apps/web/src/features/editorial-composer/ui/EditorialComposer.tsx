import {
  ArrowRight,
  Check,
  FileText,
  Paperclip,
  SlidersHorizontal,
  X,
} from 'lucide-react'
import { useRef, useState } from 'react'
import { CREATIVE_DIRECTIONS } from '@/entities/exposicion'
import {
  AI_ENGINE_STATUS,
  type AudienceProfile,
  CREATIVE_INSTRUCTION_PRESETS,
  type GenerationBrief,
  type PresentationLength,
} from '@/shared/config'

const AUDIENCE_OPTIONS: { id: AudienceProfile; label: string }[] = [
  { id: 'academica', label: 'Académica' },
  { id: 'tecnica', label: 'Técnica' },
  { id: 'directiva', label: 'Directiva' },
  { id: 'divulgacion', label: 'Divulgación' },
]

const LENGTH_OPTIONS: { id: PresentationLength; label: string; hint: string }[] =
  [
    { id: 'breve', label: 'Breve', hint: '6–10 láminas' },
    { id: 'estandar', label: 'Estándar', hint: '12–18 láminas' },
    { id: 'extensa', label: 'Extensa', hint: '20+ láminas' },
  ]

export function EditorialComposer() {
  const [prompt, setPrompt] = useState('')
  const [audience, setAudience] = useState<AudienceProfile>('academica')
  const [length, setLength] = useState<PresentationLength>('estandar')
  const [styleId, setStyleId] = useState<string>(
    CREATIVE_DIRECTIONS[0]?.id ?? 'editorial-academico',
  )
  const [selectedConstraintIds, setSelectedConstraintIds] = useState<string[]>(
    [],
  )
  const [attachedFiles, setAttachedFiles] = useState<string[]>([])
  const [preparedBrief, setPreparedBrief] = useState<GenerationBrief | null>(
    null,
  )

  const fileInputRef = useRef<HTMLInputElement>(null)
  const activeDirection = CREATIVE_DIRECTIONS.find((d) => d.id === styleId)

  const toggleConstraint = (id: string) => {
    setSelectedConstraintIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    )
  }

  const handleFilePick = (files: FileList | null) => {
    if (!files || files.length === 0) return
    const nextNames = Array.from(files).map((f) => f.name)
    setAttachedFiles((prev) => Array.from(new Set([...prev, ...nextNames])))
  }

  const handlePrepare = () => {
    const constraintTexts = CREATIVE_INSTRUCTION_PRESETS.filter((c) =>
      selectedConstraintIds.includes(c.id),
    ).map((c) => c.instruction)

    setPreparedBrief({
      prompt: prompt.trim(),
      audience,
      length,
      styleId,
      sourceIds: attachedFiles,
      constraints: constraintTexts,
    })
  }

  const canPrepare =
    prompt.trim().length > 0 ||
    selectedConstraintIds.length > 0 ||
    attachedFiles.length > 0

  return (
    <section
      aria-label="Compositor de nueva presentación"
      className="overflow-hidden rounded-xs border border-outline bg-pure-paper text-carbon"
    >
      <div className="grid grid-cols-1 lg:grid-cols-[1.55fr_0.95fr]">
        {/* Lienzo de composición editorial */}
        <div className="flex flex-col justify-between p-6 sm:p-8">
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h1 className="studio-heading text-2xl font-semibold tracking-[-0.03em] text-carbon sm:text-[28px]">
                Nueva presentación
              </h1>
              <span className="text-xs font-medium text-paper-muted">
                Borrador estructurado · IA en preparación
              </span>
            </div>

            <label htmlFor="sparky-editorial-prompt" className="sr-only">
              Instrucción de la presentación
            </label>
            <textarea
              id="sparky-editorial-prompt"
              rows={4}
              value={prompt}
              onChange={(e) => {
                setPrompt(e.target.value)
                if (preparedBrief) setPreparedBrief(null)
              }}
              placeholder="Describe qué quieres presentar, qué argumentos o evidencia son esenciales y qué tratamiento visual buscas..."
              className="mt-4 w-full resize-none border-b border-paper-line bg-transparent pb-3 text-[16px] leading-relaxed text-carbon placeholder-paper-muted/75 focus:border-carbon focus:outline-none"
            />

            <div className="mt-4">
              <p className="text-xs font-medium text-paper-muted">
                Directrices creativas opcionales
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {CREATIVE_INSTRUCTION_PRESETS.map((preset) => {
                  const selected = selectedConstraintIds.includes(preset.id)
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => toggleConstraint(preset.id)}
                      title={preset.instruction}
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xs border px-2.5 py-1.5 text-xs font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-carbon ${
                        selected
                          ? 'border-carbon bg-carbon text-lime'
                          : 'border-paper-line bg-paper text-carbon hover:border-carbon/50'
                      }`}
                    >
                      {selected && <Check className="h-3 w-3" />}
                      <span>{preset.label}</span>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Barra inferior de fuentes adjuntas */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-paper-line pt-4">
            <div className="flex flex-wrap items-center gap-2">
              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept=".pdf,.docx,.doc,.png,.jpg,.jpeg,.svg,.md,.txt"
                onChange={(e) => handleFilePick(e.target.files)}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xs border border-paper-line bg-paper px-3 py-1.5 text-xs font-medium text-carbon transition-colors hover:border-carbon"
              >
                <Paperclip className="h-3.5 w-3.5" />
                <span>Adjuntar fuentes</span>
              </button>

              {attachedFiles.map((fileName) => (
                <span
                  key={fileName}
                  className="inline-flex items-center gap-1.5 rounded-xs border border-paper-line bg-pure-paper px-2.5 py-1 text-xs text-carbon"
                >
                  <FileText className="h-3 w-3 text-paper-muted" />
                  <span className="max-w-[160px] truncate">{fileName}</span>
                  <button
                    type="button"
                    onClick={() =>
                      setAttachedFiles((prev) =>
                        prev.filter((item) => item !== fileName),
                      )
                    }
                    aria-label={`Quitar ${fileName}`}
                    className="cursor-pointer text-paper-muted hover:text-carbon"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              ))}

              {attachedFiles.length === 0 && (
                <span className="text-xs text-paper-muted">
                  PDF, DOCX, imágenes o texto
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={handlePrepare}
              disabled={!canPrepare}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xs bg-carbon px-4 py-2 text-xs font-semibold text-lime transition-colors hover:bg-graphite disabled:cursor-not-allowed disabled:opacity-40"
            >
              <span>Revisar estructura del encargo</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Panel de dirección y parámetros creativos */}
        <div className="flex flex-col justify-between border-t border-paper-line bg-paper p-6 lg:border-t-0 lg:border-l">
          <div className="space-y-5">
            <div className="flex items-center gap-2 text-xs font-semibold text-carbon">
              <SlidersHorizontal className="h-3.5 w-3.5 text-paper-muted" />
              <span>Dirección y parámetros</span>
            </div>

            <div>
              <span className="block text-xs font-medium text-paper-muted">
                Audiencia
              </span>
              <div className="mt-1.5 grid grid-cols-2 gap-1.5">
                {AUDIENCE_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setAudience(opt.id)}
                    className={`cursor-pointer rounded-xs border px-2.5 py-1.5 text-left text-xs font-medium transition-colors ${
                      audience === opt.id
                        ? 'border-carbon bg-carbon text-paper'
                        : 'border-paper-line bg-pure-paper text-carbon hover:border-carbon/50'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="block text-xs font-medium text-paper-muted">
                Extensión
              </span>
              <div className="mt-1.5 grid grid-cols-3 gap-1.5">
                {LENGTH_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setLength(opt.id)}
                    className={`cursor-pointer rounded-xs border px-2 py-1.5 text-left transition-colors ${
                      length === opt.id
                        ? 'border-carbon bg-carbon text-paper'
                        : 'border-paper-line bg-pure-paper text-carbon hover:border-carbon/50'
                    }`}
                  >
                    <span className="block text-xs font-medium">
                      {opt.label}
                    </span>
                    <span
                      className={`block font-mono text-[10px] ${
                        length === opt.id ? 'text-stone' : 'text-paper-muted'
                      }`}
                    >
                      {opt.hint}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label
                htmlFor="sparky-style-select"
                className="block text-xs font-medium text-paper-muted"
              >
                Dirección creativa
              </label>
              <select
                id="sparky-style-select"
                value={styleId}
                onChange={(e) => setStyleId(e.target.value)}
                className="mt-1.5 w-full cursor-pointer rounded-xs border border-paper-line bg-pure-paper px-3 py-2 text-xs font-medium text-carbon focus:border-carbon focus:outline-none"
              >
                {CREATIVE_DIRECTIONS.map((dir) => (
                  <option key={dir.id} value={dir.id}>
                    {dir.name}
                  </option>
                ))}
              </select>
              {activeDirection && (
                <p className="mt-2 text-xs leading-relaxed text-paper-muted">
                  {activeDirection.summary}
                </p>
              )}
            </div>
          </div>

          <p className="mt-6 border-t border-paper-line pt-3 text-[11px] leading-relaxed text-paper-muted">
            {AI_ENGINE_STATUS.statusMessage}
          </p>
        </div>
      </div>

      {preparedBrief && (
        <div className="border-t border-outline bg-graphite px-6 py-4 text-paper sm:px-8">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1.5 text-xs">
              <p className="font-semibold text-lime">
                Encargo preparado (generación automática aún no conectada)
              </p>
              <p className="text-paper">
                <span className="text-stone">Dirección:</span>{' '}
                {activeDirection?.name} ·{' '}
                <span className="text-stone">Audiencia:</span>{' '}
                {preparedBrief.audience} ·{' '}
                <span className="text-stone">Extensión:</span>{' '}
                {preparedBrief.length}
                {preparedBrief.sourceIds.length > 0 && (
                  <>
                    {' '}
                    · <span className="text-stone">Fuentes:</span>{' '}
                    {preparedBrief.sourceIds.length} archivo(s)
                  </>
                )}
              </p>
              {preparedBrief.constraints.length > 0 && (
                <p className="text-stone">
                  Directrices: {preparedBrief.constraints.join(' ')}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={() => setPreparedBrief(null)}
              aria-label="Cerrar resumen"
              className="cursor-pointer p-1 text-stone hover:text-paper"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </section>
  )
}
