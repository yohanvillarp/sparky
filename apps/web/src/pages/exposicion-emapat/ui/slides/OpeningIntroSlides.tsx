import { useState } from 'react'
import {
  SlideFrame,
  type SlideRenderContext,
} from '@/widgets/presentation-viewer'
import {
  EMAPAT_BRAND,
  EMAPAT_FOOTER_PREFIX,
  EMAPAT_TOTAL_SLIDES,
  HYDRO_SIGNAL_FRAME_THEME,
  HYDRO_SIGNAL_TOKENS,
} from '../../model/theme'

/* ==========================================================================
   SLIDE 01 — PORTADA EDITORIAL ASIMÉTRICA (60% TEXTO / 40% SVG AGUA-IoT)
   ========================================================================== */
export function Slide01Cover() {
  return (
    <SlideFrame
      slideNumber={1}
      totalSlides={EMAPAT_TOTAL_SLIDES}
      section="Artículo científico"
      brand={EMAPAT_BRAND}
      title="Sistema de medición inteligente del consumo de agua con LoRaWAN y monitoreo web: desarrollo y evaluación descriptiva"
      footerLeft="Estudio base: Bonifacio Fernández y Quispe Alvaro (2025)."
      footerRightPrefix={EMAPAT_FOOTER_PREFIX}
      variant="cover"
      theme={HYDRO_SIGNAL_FRAME_THEME}
    >
      <div className="grid grid-cols-[1.4fr_0.9fr] items-center gap-[40px]">
        <div className="min-w-0">
          <div className="mb-[16px] inline-flex items-center gap-3 border border-[#42616A] bg-[#143744] px-[14px] py-[6px] font-mono text-[13px] tracking-[1.4px] text-[#74B8BC] uppercase">
            <span>1. INTRODUCCIÓN · 2. MATERIALES Y MÉTODOS</span>
          </div>

          <h1
            style={{ fontFamily: HYDRO_SIGNAL_FRAME_THEME.fontDisplay }}
            className="mt-0 mb-[18px] text-[44px] leading-[1.12] font-semibold tracking-[-1.2px] text-[#F5F4EF]"
          >
            Sistema de medición inteligente del consumo de agua con LoRaWAN y
            monitoreo web: desarrollo y evaluación descriptiva
          </h1>

          <p className="mb-[14px] text-[18px] leading-[1.38] text-[#B9D4D5] italic">
            Smart water metering system with LoRaWAN and web-based monitoring:
            development and descriptive evaluation
          </p>

          <p className="mb-[26px] border-l-2 border-[#74B8BC] pl-3.5 text-[19px] leading-[1.35] font-medium text-[#F5F4EF]">
            Caso de estudio: EPS EMAPAT S.A. · Puerto Maldonado, Perú
          </p>

          <div className="border-t border-[#42616A] pt-[22px]">
            <div className="grid grid-cols-[1.15fr_0.85fr] gap-[28px]">
              <div>
                <span className="mb-[6px] block font-mono text-[12px] tracking-[1.5px] text-[#74B8BC] uppercase">
                  Integrantes
                </span>
                <p className="m-0 text-[18px] leading-[1.42] font-medium text-[#F5F4EF]">
                  Yohan Nikel Villar Presentación
                  <br />
                  Gian Franco Andree Yupanqui Zapana
                </p>
              </div>
              <div>
                <span className="mb-[6px] block font-mono text-[12px] tracking-[1.5px] text-[#74B8BC] uppercase">
                  Institución
                </span>
                <p className="m-0 text-[17px] leading-[1.42] text-[#B9D4D5]">
                  Universidad Nacional Amazónica de Madre de Dios
                  <br />
                  <span className="font-mono text-[13px] text-[#74B8BC]">
                    Puerto Maldonado · Diciembre 2026
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Ilustración vectorial agua-IoT (nativa SVG) */}
        <div className="flex items-center justify-center">
          <svg
            viewBox="0 0 460 460"
            className="h-[430px] w-[430px]"
            role="img"
            aria-label="Ilustración vectorial agua conectada a señal IoT"
          >
            {/* Anillos concéntricos de señal */}
            <circle
              cx="220"
              cy="228"
              r="182"
              fill="none"
              stroke="#42616A"
              strokeWidth="1"
              strokeDasharray="4 6"
            />
            <circle
              cx="220"
              cy="228"
              r="134"
              fill="none"
              stroke="#42616A"
              strokeWidth="1.2"
            />
            <circle
              cx="220"
              cy="228"
              r="88"
              fill="none"
              stroke="#74B8BC"
              strokeOpacity="0.45"
              strokeWidth="1.5"
            />

            {/* Tres líneas de circuito saliendo de la gota */}
            <g
              fill="none"
              stroke="#74B8BC"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="donut-appear"
            >
              <path d="M 272 190 L 336 132 L 404 132" />
              <path d="M 284 236 L 354 236 L 414 236" />
              <path d="M 270 282 L 332 338 L 398 338" />
              <path d="M 164 236 L 96 236 L 56 196" stroke="#42616A" />
              <path d="M 176 286 L 116 346 L 68 346" stroke="#42616A" />
            </g>

            {/* Nodos de circuito */}
            <circle cx="404" cy="132" r="7" fill="#74B8BC" />
            <circle cx="414" cy="236" r="8" fill="#007D83" stroke="#F5F4EF" strokeWidth="2" />
            <circle cx="398" cy="338" r="7" fill="#C58A48" />
            <circle cx="56" cy="196" r="5" fill="#42616A" />
            <circle cx="68" cy="346" r="5" fill="#42616A" />

            {/* Etiquetas técnicas en los nodos */}
            <text
              x="352"
              y="118"
              fill="#B9D4D5"
              fontSize="12"
              fontFamily="IBM Plex Mono, monospace"
            >
              LoRaWAN
            </text>
            <text
              x="362"
              y="220"
              fill="#F5F4EF"
              fontSize="12"
              fontFamily="IBM Plex Mono, monospace"
            >
              DATOS
            </text>
            <text
              x="342"
              y="324"
              fill="#C58A48"
              fontSize="12"
              fontFamily="IBM Plex Mono, monospace"
            >
              APA 7
            </text>

            {/* Gota de agua central */}
            <path
              d="M 220 116 C 220 116 146 202 146 254 C 146 296 179 330 220 330 C 261 330 294 296 294 254 C 294 202 220 116 220 116 Z"
              fill="#007D83"
              fillOpacity="0.22"
              stroke="#74B8BC"
              strokeWidth="2.8"
            />
            <path
              d="M 220 154 C 220 154 172 215 172 252 C 172 280 193 302 220 302 C 247 302 268 280 268 252 C 268 215 220 154 220 154 Z"
              fill="#007D83"
              fillOpacity="0.45"
              stroke="#F5F4EF"
              strokeOpacity="0.7"
              strokeWidth="1.4"
            />
            {/* Pulso de señal dentro de la gota */}
            <path
              d="M 186 256 L 204 256 L 213 232 L 225 274 L 236 248 L 254 248"
              fill="none"
              stroke="#F5F4EF"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </SlideFrame>
  )
}

/* ==========================================================================
   SLIDE 02 — DOS SECCIONES, UN PROCESO CIENTÍFICO (17 ETAPAS)
   ========================================================================== */
const INTRO_STAGES = [
  '1. Análisis de artículos.',
  '2. Reconstrucción de flujos.',
  '3. Comparación.',
  '4. Análisis de la tesis.',
  '5. Diseño del flujo propio.',
  '6. Búsqueda de evidencia.',
  '7. Planificación de párrafos.',
  '8. Redacción.',
  '9. Revisión crítica.',
  '10. Versión definitiva.',
]

const METHOD_STAGES = [
  'M1. Análisis estructural.',
  'M2. Comparación de flujos.',
  'M3. Auditoría de la tesis.',
  'M4. Diseño metodológico.',
  'M5. Respaldo técnico.',
  'M6. Redacción.',
  'M7. Revisión y versión consolidada.',
  'M8. Adaptación a plantilla RAD y pipeline.',
  'D1–D5. Depuración editorial (separar sustentación y texto científico).',
]

export function Slide02Process() {
  const [selectedTrack, setSelectedTrack] = useState<'intro' | 'method' | null>(
    null,
  )

  return (
    <SlideFrame
      slideNumber={2}
      totalSlides={EMAPAT_TOTAL_SLIDES}
      section="Estructura del manuscrito"
      brand={EMAPAT_BRAND}
      title="Organización y fases de elaboración del manuscrito"
      footerLeft="Elaboración propia. Fases originales I1–I10 y M1–M7; adaptación editorial M8 y depuración D1–D5."
      footerRightPrefix={EMAPAT_FOOTER_PREFIX}
      theme={HYDRO_SIGNAL_FRAME_THEME}
    >
      <div className="mb-[14px] flex items-baseline justify-between gap-6">
        <p className="m-0 max-w-[880px] text-[21px] leading-[1.35] text-[#52656A]">
          Aplicamos fases diferenciadas de elaboración por sección y un tramo
          final de adaptación editorial a Amazonía Digital.
        </p>
        <div className="shrink-0 border-l-2 border-[#007D83] pl-4 text-right font-mono">
          <span className="block text-[22px] leading-tight font-semibold text-[#102D38]">
            I1–I10 · M1–M7
          </span>
          <span className="text-[12px] tracking-[0.8px] text-[#007D83] uppercase">
            + M8 (RAD) · D1–D5
          </span>
        </div>
      </div>

      <div
        className={`grid min-h-0 flex-1 items-center gap-[24px] ${
          selectedTrack ? 'grid-cols-[1.45fr_0.85fr]' : 'grid-cols-[1fr_256px]'
        }`}
      >
        {/* Dos recorridos horizontales paralelos + tramo final de adaptación editorial */}
        <div className="flex flex-col gap-[16px]">
          {/* Recorrido 1: Introducción */}
          <button
            type="button"
            onClick={() =>
              setSelectedTrack(selectedTrack === 'intro' ? null : 'intro')
            }
            className={`group w-full cursor-pointer rounded-[6px] border p-[18px_22px] text-left transition-all ${
              selectedTrack === 'intro'
                ? 'border-[#007D83] bg-[#DDE9E7]'
                : 'border-[#BDC9C5] bg-white hover:border-[#007D83]'
            }`}
          >
            <div className="mb-[12px] flex items-baseline justify-between gap-4">
              <div className="flex items-baseline gap-4">
                <span className="font-mono text-[38px] leading-none font-semibold text-[#007D83] tabular-nums">
                  10
                </span>
                <div>
                  <span className="block font-mono text-[13px] font-semibold tracking-[1.2px] text-[#007D83] uppercase">
                    Introducción · 10 etapas originales (I1–I10)
                  </span>
                </div>
              </div>
              <span className="font-mono text-[12px] text-[#52656A] group-hover:text-[#007D83]">
                {selectedTrack === 'intro' ? 'Ocultar etapas' : 'Ver etapas →'}
              </span>
            </div>

            <div className="grid grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] items-center gap-2">
              {['Análisis', 'Síntesis', 'Redacción', 'Revisión'].map(
                (step, idx) => (
                  <div key={step} className="contents">
                    <div className="rounded-[4px] border border-[#BDC9C5] bg-[#F5F4EF] px-3 py-2.5 text-center text-[19px] font-medium text-[#26333D]">
                      {step}
                    </div>
                    {idx < 3 && (
                      <span className="font-mono text-[19px] text-[#007D83]">
                        →
                      </span>
                    )}
                  </div>
                ),
              )}
            </div>
          </button>

          {/* Recorrido 2: Materiales y métodos */}
          <button
            type="button"
            onClick={() =>
              setSelectedTrack(selectedTrack === 'method' ? null : 'method')
            }
            className={`group w-full cursor-pointer rounded-[6px] border p-[18px_22px] text-left transition-all ${
              selectedTrack === 'method'
                ? 'border-[#102D38] bg-[#DDE9E7]'
                : 'border-[#BDC9C5] bg-white hover:border-[#102D38]'
            }`}
          >
            <div className="mb-[12px] flex items-baseline justify-between gap-4">
              <div className="flex items-baseline gap-4">
                <span className="font-mono text-[38px] leading-none font-semibold text-[#102D38] tabular-nums">
                  07
                </span>
                <div>
                  <span className="block font-mono text-[13px] font-semibold tracking-[1.2px] text-[#102D38] uppercase">
                    Materiales y métodos · 7 etapas originales (M1–M7)
                  </span>
                </div>
              </div>
              <span className="font-mono text-[12px] text-[#52656A] group-hover:text-[#102D38]">
                {selectedTrack === 'method' ? 'Ocultar etapas' : 'Ver etapas →'}
              </span>
            </div>

            <div className="grid grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] items-center gap-2">
              {['Análisis', 'Auditoría', 'Diseño', 'Redacción'].map(
                (step, idx) => (
                  <div key={step} className="contents">
                    <div className="rounded-[4px] border border-[#BDC9C5] bg-[#F5F4EF] px-3 py-2.5 text-center text-[19px] font-medium text-[#26333D]">
                      {step}
                    </div>
                    {idx < 3 && (
                      <span className="font-mono text-[19px] text-[#74B8BC]">
                        →
                      </span>
                    )}
                  </div>
                ),
              )}
            </div>
          </button>

          {/* Tramo editorial posterior (separado del flujo de investigación) */}
          <div className="flex items-center justify-between gap-4 rounded-[4px] border border-dashed border-[#007D83] bg-[#DDE9E7]/65 px-5 py-2.5">
            <span className="font-mono text-[12px] font-bold tracking-[1.1px] text-[#007D83] uppercase">
              Tramo editorial posterior
            </span>
            <div className="flex items-center gap-3 text-[16px] font-semibold text-[#102D38]">
              <span>Adaptación RAD (M8)</span>
              <span className="font-mono text-[#007D83]">→</span>
              <span>Depuración (D1–D5)</span>
            </div>
          </div>
        </div>

        {/* Columna derecha: convergencia o panel lateral de etapas */}
        {selectedTrack ? (
          <aside className="flex h-full flex-col justify-between rounded-[6px] border border-[#102D38] bg-[#102D38] p-[20px] text-[#F5F4EF]">
            <div>
              <div className="mb-[12px] flex items-center justify-between border-b border-[#42616A] pb-[8px]">
                <span className="font-mono text-[12px] font-semibold tracking-[1.2px] text-[#74B8BC] uppercase">
                  {selectedTrack === 'intro'
                    ? 'Etapas I1–I10 · Introducción'
                    : 'Etapas M1–M8 y D1–D5 · Metodología'}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedTrack(null)}
                  className="cursor-pointer font-mono text-[12px] text-[#B9D4D5] hover:text-white"
                >
                  Cerrar ×
                </button>
              </div>
              <ul className="m-0 list-none space-y-[6px] p-0 text-[15px] leading-[1.35] text-[#F5F4EF]">
                {(selectedTrack === 'intro' ? INTRO_STAGES : METHOD_STAGES).map(
                  (item) => (
                    <li
                      key={item}
                      className="border-l-2 border-[#74B8BC] pl-3"
                    >
                      {item}
                    </li>
                  ),
                )}
              </ul>
            </div>
            <p className="m-0 border-t border-[#42616A] pt-[8px] font-mono text-[11px] text-[#74B8BC]">
              Elaboración del artículo ≠ pipeline de investigación
            </p>
          </aside>
        ) : (
          <div className="flex h-full flex-col items-center justify-center rounded-[6px] border-2 border-[#007D83] bg-[#102D38] px-6 py-8 text-center text-[#F5F4EF]">
            <span className="mb-3 font-mono text-[13px] tracking-[1.4px] text-[#74B8BC] uppercase">
              Producto convergente
            </span>
            <b
              style={{ fontFamily: HYDRO_SIGNAL_FRAME_THEME.fontDisplay }}
              className="text-[25px] leading-[1.2] font-semibold"
            >
              Dos secciones preparadas en APA 7
            </b>
            <div className="my-5 h-[2px] w-12 bg-[#74B8BC]" />
            <span className="text-[15px] leading-[1.4] text-[#B9D4D5]">
              Haz clic en cualquiera de los dos recorridos para revisar sus
              etapas.
            </span>
          </div>
        )}
      </div>
    </SlideFrame>
  )
}

/* ==========================================================================
   SLIDE 03 — CÓMO SE CONSTRUYE UNA INTRODUCCIÓN CIENTÍFICA (A1–A4)
   ========================================================================== */
interface IntroReferenceRow {
  id: 'A1' | 'A2' | 'A3' | 'A4'
  authors: string
  nodes: string[]
  paragraphs: number
  words: number
  citationGroups: number
  mentions: number
  detail: string
  color: string
  recommended?: boolean
}

const INTRO_REFERENCES: IntroReferenceRow[] = [
  {
    id: 'A1',
    authors: 'Axiotidis et al.',
    nodes: [
      'Tecnología',
      'Agua',
      'Problema',
      'Brecha',
      'Propósito',
      'Organización',
    ],
    paragraphs: 8,
    words: 710,
    citationGroups: 7,
    mentions: 7,
    detail:
      'P1 Contexto tecnológico; P2 Comunicación inalámbrica; P3 Contextualización ambiental; P4 Marco normativo; P5 Problema convencional; P6 Antecedentes y brecha; P7 Propósito; P8 Organización.',
    color: HYDRO_SIGNAL_TOKENS.articles.A1,
  },
  {
    id: 'A2',
    authors: 'Torres-Gutierrez et al.',
    nodes: [
      'Contexto hídrico',
      'Problema doméstico',
      'IoT',
      'Vacío y propósito',
      'Organización',
    ],
    paragraphs: 6,
    words: 899,
    citationGroups: 25,
    mentions: 41,
    detail:
      'P1 Contextualización hídrica; P2 Problema doméstico; P3 Contexto tecnológico; P4 Justificación IoT; P5 Vacío, brecha y propósito; P6 Organización.',
    color: HYDRO_SIGNAL_TOKENS.articles.A2,
  },
  {
    id: 'A3',
    authors: 'Mamede et al.',
    nodes: [
      'Problema',
      'Justificación',
      'Tecnología',
      'Metodología y propósito',
      'Organización',
    ],
    paragraphs: 6,
    words: 693,
    citationGroups: 4,
    mentions: 4,
    detail:
      'P1 Problematización; P2 Justificación; P3 Antecedentes tecnológicos; P4 Problema y enfoque metodológico; P5 Propósito; P6 Organización.',
    color: HYDRO_SIGNAL_TOKENS.articles.A3,
  },
  {
    id: 'A4',
    authors: 'Jamadarkhani et al.',
    nodes: [
      'Contexto',
      'Problema',
      'Estado del arte',
      'Brecha',
      'Propósito',
    ],
    paragraphs: 6,
    words: 1324,
    citationGroups: 20,
    mentions: 22,
    detail:
      'P1 Contextualización hídrica; P2 Problema y antecedentes; P3 Contextualización técnica; P4 Estado del arte y limitaciones; P5 Vacío y brecha; P6 Propósito y validación.',
    color: HYDRO_SIGNAL_TOKENS.articles.A4,
    recommended: true,
  },
]

export function Slide03IntroReferences() {
  const [selectedId, setSelectedId] = useState<'A1' | 'A2' | 'A3' | 'A4' | null>(
    null,
  )
  const active = selectedId
    ? INTRO_REFERENCES.find((r) => r.id === selectedId) ?? null
    : null

  return (
    <SlideFrame
      slideNumber={3}
      totalSlides={EMAPAT_TOTAL_SLIDES}
      section="1. Introducción"
      brand={EMAPAT_BRAND}
      title="Antecedentes y estructura de estudios previos (A1–A4)"
      footerLeft="Axiotidis et al. (2025); Torres-Gutierrez et al. (2026); Mamede et al. (2023); Jamadarkhani et al. (2025)."
      footerRightPrefix={EMAPAT_FOOTER_PREFIX}
      dense
      theme={HYDRO_SIGNAL_FRAME_THEME}
    >
      <div className="mb-[14px] flex items-center justify-between gap-4">
        <p className="m-0 text-[20px] leading-[1.3] text-[#52656A]">
          Los artículos presentan diferentes secuencias argumentativas, pero
          comparten la progresión hacia el propósito.
        </p>
        <span className="shrink-0 rounded-[4px] border border-[#BDC9C5] bg-white px-3.5 py-1.5 font-mono text-[15px] font-semibold text-[#102D38]">
          4 artículos · 26 párrafos analizados
        </span>
      </div>

      <div className="flex flex-col gap-[10px]">
        {INTRO_REFERENCES.map((row) => {
          const isSelected = selectedId === row.id
          return (
            <button
              key={row.id}
              type="button"
              onClick={() => setSelectedId(isSelected ? null : row.id)}
              style={{
                borderLeftColor: row.recommended
                  ? '#007D83'
                  : isSelected
                    ? row.color
                    : '#BDC9C5',
              }}
              className={`grid w-full cursor-pointer grid-cols-[230px_1fr_82px] items-center gap-4 rounded-[4px] border border-l-[5px] px-[18px] py-[13px] text-left transition-colors ${
                isSelected
                  ? 'border-[#007D83] bg-[#DDE9E7]'
                  : row.recommended
                    ? 'border-[#BDC9C5] bg-white'
                    : 'border-[#BDC9C5] bg-white/85 hover:bg-white'
              }`}
            >
              <div className="min-w-0">
                <span
                  style={{ color: row.color }}
                  className="font-mono text-[16px] font-bold"
                >
                  {row.id}
                </span>
                <span className="ml-2 text-[17px] font-semibold text-[#26333D]">
                  {row.authors}
                </span>
                {row.recommended && (
                  <span className="mt-0.5 block font-mono text-[11px] font-semibold tracking-[0.8px] text-[#007D83] uppercase">
                    Referente principal
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5">
                {row.nodes.map((node, idx) => (
                  <div key={node} className="inline-flex items-center gap-2">
                    <span
                      className={`rounded-[4px] px-2.5 py-1 text-[16px] font-medium ${
                        node.toLowerCase().includes('brecha') ||
                        node.toLowerCase().includes('vacío')
                          ? 'bg-[#F1E4D4] text-[#8A4C1D]'
                          : node.toLowerCase().includes('propósito')
                            ? 'bg-[#102D38] text-[#F5F4EF]'
                            : 'bg-[#F5F4EF] text-[#26333D]'
                      }`}
                    >
                      {node}
                    </span>
                    {idx < row.nodes.length - 1 && (
                      <span className="font-mono text-[15px] text-[#74B8BC]">
                        →
                      </span>
                    )}
                  </div>
                ))}
              </div>

              <div className="text-right font-mono">
                <b className="block text-[22px] leading-none text-[#102D38] tabular-nums">
                  {row.paragraphs}
                </b>
                <span className="text-[11px] text-[#52656A]">párr.</span>
              </div>
            </button>
          )
        })}
      </div>

      {/* Panel dinámico o anotación inferior fija */}
      <div className="mt-[14px] rounded-[4px] border-l-[4px] border-[#007D83] bg-[#DDE9E7] px-[20px] py-[13px]">
        {active ? (
          <div className="grid grid-cols-[270px_1fr] items-center gap-5">
            <div className="flex items-center gap-4 border-r border-[#BDC9C5] pr-4 font-mono">
              <div>
                <b className="block text-[22px] text-[#102D38] tabular-nums">
                  {active.words}
                </b>
                <span className="text-[11px] text-[#52656A]">palabras</span>
              </div>
              <div>
                <b className="block text-[22px] text-[#102D38] tabular-nums">
                  {active.citationGroups}
                </b>
                <span className="text-[11px] text-[#52656A]">grupos citas</span>
              </div>
              <div>
                <b className="block text-[22px] text-[#102D38] tabular-nums">
                  {active.mentions}
                </b>
                <span className="text-[11px] text-[#52656A]">menciones</span>
              </div>
            </div>
            <p className="m-0 text-[16px] leading-[1.35] text-[#26333D]">
              <b className="font-mono text-[#007D83]">{active.id}:</b>{' '}
              {active.detail}
            </p>
          </div>
        ) : (
          <p className="m-0 text-[18px] font-medium text-[#102D38]">
            <b className="font-mono text-[#007D83]">A4</b> aporta el modelo más
            útil para vincular estado del arte, brecha y propósito.{' '}
            <span className="text-[15px] font-normal text-[#52656A]">
              (Haz clic en cualquier fila para ver sus cifras y bloques.)
            </span>
          </p>
        )}
      </div>
    </SlideFrame>
  )
}

/* ==========================================================================
   SLIDE 04 — NUESTRO FLUJO ARGUMENTATIVO (P1–P7)
   ========================================================================== */
interface IntroParagraphNode {
  id: 'P1' | 'P2' | 'P3' | 'P4' | 'P5' | 'P6' | 'P7'
  role: string
  subRole?: string
  words: number
  citationGroups: number
  summary: string
  tone?: 'default' | 'split' | 'warning' | 'accent'
}

const OWN_INTRO_FLOW: IntroParagraphNode[] = [
  {
    id: 'P1',
    role: 'Contexto tecnológico e hídrico',
    words: 117,
    citationGroups: 2,
    summary:
      'Digitalización, IoT y disponibilidad de información sobre consumo.',
  },
  {
    id: 'P2',
    role: 'Problema de la medición convencional',
    words: 135,
    citationGroups: 3,
    summary:
      'Restricciones de las lecturas periódicas y necesidad de registros oportunos.',
  },
  {
    id: 'P3',
    role: 'Contextualización en EPS EMAPAT S.A.',
    words: 119,
    citationGroups: 2,
    summary:
      'Contextualización de EMAPAT y problemática local identificada en la tesis.',
  },
  {
    id: 'P4',
    role: 'Fundamento tecnológico IoT y LoRaWAN',
    words: 113,
    citationGroups: 3,
    summary:
      'Sensores de flujo, redes LoRaWAN y plataformas de consulta.',
  },
  {
    id: 'P5',
    role: 'Estado del arte',
    subRole: 'Limitaciones de transferencia',
    words: 234,
    citationGroups: 7,
    summary:
      'Comparación de estudios especializados y límites de transferencia a otros escenarios.',
    tone: 'split',
  },
  {
    id: 'P6',
    role: 'Brecha de investigación contextualizada',
    words: 91,
    citationGroups: 1,
    summary:
      'Necesidad de evaluar la configuración propuesta en el escenario de EMAPAT.',
    tone: 'warning',
  },
  {
    id: 'P7',
    role: 'Propósito y alcance del estudio',
    words: 129,
    citationGroups: 0,
    summary:
      'Desarrollo, implementación y comparación descriptiva de mediciones.',
    tone: 'accent',
  },
]

export function Slide04OwnIntroFlow() {
  const [selectedId, setSelectedId] = useState<IntroParagraphNode['id']>('P7')
  const active =
    OWN_INTRO_FLOW.find((item) => item.id === selectedId) ?? OWN_INTRO_FLOW[6]

  return (
    <SlideFrame
      slideNumber={4}
      totalSlides={EMAPAT_TOTAL_SLIDES}
      section="1. Introducción"
      brand={EMAPAT_BRAND}
      title="Estructura argumentativa de la Introducción"
      footerLeft="Introducción definitiva, paso 10. Elaboración propia en APA 7."
      footerRightPrefix={EMAPAT_FOOTER_PREFIX}
      dense
      theme={HYDRO_SIGNAL_FRAME_THEME}
    >
      <div className="grid min-h-0 flex-1 grid-cols-[1.35fr_0.85fr] items-stretch gap-[34px]">
        {/* Diagrama convergente de 7 niveles (8 bloques) */}
        <div className="flex flex-col justify-between gap-[7px]">
          {OWN_INTRO_FLOW.map((node, idx) => {
            const isSelected = selectedId === node.id
            const insetPx = idx * 14
            return (
              <div
                key={node.id}
                style={{ paddingLeft: `${insetPx}px`, paddingRight: `${insetPx}px` }}
              >
                <button
                  type="button"
                  onClick={() => setSelectedId(node.id)}
                  className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-[4px] border px-4 py-[10px] text-left transition-all ${
                    isSelected
                      ? node.tone === 'warning'
                        ? 'border-[#C58A48] bg-[#F1E4D4] text-[#8A4C1D]'
                        : 'border-[#007D83] bg-[#102D38] text-[#F5F4EF]'
                      : node.tone === 'accent'
                        ? 'border-[#007D83] bg-[#DDE9E7] text-[#102D38] hover:bg-[#cde0dd]'
                        : node.tone === 'warning'
                          ? 'border-[#C58A48] bg-[#F1E4D4]/75 text-[#8A4C1D] hover:bg-[#F1E4D4]'
                          : 'border-[#BDC9C5] bg-white text-[#26333D] hover:border-[#007D83]'
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      className={`shrink-0 font-mono text-[15px] font-bold ${
                        isSelected && node.tone !== 'warning'
                          ? 'text-[#74B8BC]'
                          : node.tone === 'warning'
                            ? 'text-[#8A4C1D]'
                            : 'text-[#007D83]'
                      }`}
                    >
                      {node.id}
                    </span>
                    {node.subRole ? (
                      <div className="flex min-w-0 items-center gap-2 text-[17px] font-medium">
                        <span className="truncate">{node.role}</span>
                        <span
                          className={`rounded-[3px] px-2 py-0.5 text-[13px] font-semibold ${
                            isSelected
                              ? 'bg-[#42616A] text-[#F5F4EF]'
                              : 'bg-[#DDE9E7] text-[#007D83]'
                          }`}
                        >
                          + {node.subRole}
                        </span>
                      </div>
                    ) : (
                      <span className="truncate text-[18px] font-medium">
                        {node.role}
                      </span>
                    )}
                  </div>
                  <span
                    className={`shrink-0 font-mono text-[13px] tabular-nums ${
                      isSelected && node.tone !== 'warning'
                        ? 'text-[#B9D4D5]'
                        : 'text-[#52656A]'
                    }`}
                  >
                    {node.words} pal.
                  </span>
                </button>
              </div>
            )
          })}
        </div>

        {/* Panel lateral dinámico */}
        <aside className="flex flex-col justify-between rounded-[6px] border border-[#BDC9C5] bg-white p-[26px]">
          <div>
            <p className="mt-0 mb-[20px] text-[18px] leading-[1.4] text-[#52656A]">
              La introducción progresa desde la digitalización del agua hasta la
              evaluación de una solución en EMAPAT.
            </p>

            <div className="border-t border-[#BDC9C5] pt-[20px]">
              <div className="mb-[10px] flex items-center justify-between">
                <span className="font-mono text-[14px] font-bold tracking-[1.2px] text-[#007D83] uppercase">
                  Bloque seleccionado · {active.id}
                </span>
                <span className="rounded-[4px] bg-[#DDE9E7] px-2.5 py-0.5 font-mono text-[12px] font-semibold text-[#102D38]">
                  8 bloques / 7 párrafos
                </span>
              </div>

              <h3
                style={{ fontFamily: HYDRO_SIGNAL_FRAME_THEME.fontDisplay }}
                className="mt-0 mb-[14px] text-[25px] leading-[1.2] font-semibold text-[#102D38]"
              >
                {active.role}
                {active.subRole ? ` · ${active.subRole}` : ''}
              </h3>

              <p className="m-0 text-[20px] leading-[1.45] text-[#26333D]">
                {active.summary}
              </p>

              <div className="mt-[22px] grid grid-cols-2 gap-4 border-t border-[#BDC9C5] pt-[18px] font-mono">
                <div>
                  <b className="block text-[36px] leading-none text-[#102D38] tabular-nums">
                    {active.words}
                  </b>
                  <span className="mt-1 block text-[13px] text-[#52656A]">
                    palabras en {active.id}
                  </span>
                </div>
                <div>
                  <b className="block text-[36px] leading-none text-[#007D83] tabular-nums">
                    {active.citationGroups}
                  </b>
                  <span className="mt-1 block text-[13px] text-[#52656A]">
                    grupos de citas
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between rounded-[4px] bg-[#102D38] px-4 py-3 font-mono text-[15px] text-[#F5F4EF]">
            <span>Total introducción</span>
            <b className="text-[#74B8BC]">938 palabras · 14 referencias</b>
          </div>
        </aside>
      </div>
    </SlideFrame>
  )
}

/* ==========================================================================
   SLIDE 05 — DEL PROBLEMA A LA CONTRIBUCIÓN CIENTÍFICA
   ========================================================================== */
interface CoherenceStation {
  num: string
  label: string
  text: string
  quote: string
  source: string
  tone: 'default' | 'warning' | 'accent'
}

const COHERENCE_STATIONS: CoherenceStation[] = [
  {
    num: '01',
    label: 'Problema',
    text: 'Lecturas periódicas y disponibilidad limitada de información oportuna.',
    quote:
      '«La necesidad local se orientó así a automatizar la adquisición de datos y facilitar su consulta remota»',
    source: 'Introducción, P3',
    tone: 'default',
  },
  {
    num: '02',
    label: 'Brecha',
    text: 'Necesidad de automatizar y evaluar las mediciones en el escenario estudiado de EMAPAT.',
    quote:
      '«Los resultados de los estudios revisados no permiten anticipar por sí solos el comportamiento de la configuración tecnológica propuesta para EMAPAT»',
    source: 'Introducción, P6',
    tone: 'warning',
  },
  {
    num: '03',
    label: 'Propósito',
    text: 'Desarrollar la aplicación IoT, implementar LoRaWAN y comparar lecturas.',
    quote:
      '«Desarrollar una aplicación web basada en IoT [...] implementar la comunicación LoRaWAN hacia un servidor de red y comparar las lecturas obtenidas con las de un medidor convencional»',
    source: 'Introducción, P7',
    tone: 'accent',
  },
  {
    num: '04',
    label: 'Contribución',
    text: 'Documentar la integración y evaluación descriptiva de la solución.',
    quote:
      '«El aporte consiste en documentar la integración y evaluación de esta solución en el escenario investigado»',
    source: 'Introducción, P7',
    tone: 'default',
  },
]

export function Slide05Coherence(_ctx: SlideRenderContext) {
  const [selectedNum, setSelectedNum] = useState<string | null>(null)
  const active = selectedNum
    ? COHERENCE_STATIONS.find((s) => s.num === selectedNum) ?? null
    : null

  return (
    <SlideFrame
      slideNumber={5}
      totalSlides={EMAPAT_TOTAL_SLIDES}
      section="1. Introducción"
      brand={EMAPAT_BRAND}
      title="Planteamiento del problema, brecha y objetivo del estudio"
      footerLeft="EPS EMAPAT S.A. (2023); Bonifacio Fernández y Quispe Alvaro (2025); introducción definitiva, P3, P6 y P7."
      footerRightPrefix={EMAPAT_FOOTER_PREFIX}
      theme={HYDRO_SIGNAL_FRAME_THEME}
    >
      <p className="mt-0 mb-[24px] max-w-[1140px] text-[21px] leading-[1.35] text-[#52656A]">
        La contribución se fundamenta en una necesidad tecnológica
        contextualizada, no en una supuesta inexistencia mundial de soluciones
        similares.
      </p>

      {/* Secuencia horizontal de 4 estaciones conectadas */}
      <div className="relative">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[34px] right-[12%] left-[12%] h-[2px] bg-[#74B8BC]"
        />

        <div className="relative grid grid-cols-4 gap-[22px]">
          {COHERENCE_STATIONS.map((station) => {
            const isSelected = selectedNum === station.num
            const isWarning = station.tone === 'warning'
            const isAccent = station.tone === 'accent'
            return (
              <button
                key={station.num}
                type="button"
                onClick={() =>
                  setSelectedNum(isSelected ? null : station.num)
                }
                className={`flex cursor-pointer flex-col items-start rounded-[6px] border p-[20px] text-left transition-all ${
                  isSelected
                    ? isWarning
                      ? 'border-[#8A4C1D] bg-[#F1E4D4]'
                      : 'border-[#007D83] bg-[#DDE9E7]'
                    : isWarning
                      ? 'border-[#C58A48] bg-[#F1E4D4]/65 hover:bg-[#F1E4D4]'
                      : 'border-[#BDC9C5] bg-white hover:border-[#007D83]'
                }`}
              >
                <div className="mb-[14px] flex items-center gap-3">
                  <span
                    className={`inline-flex h-[34px] w-[34px] items-center justify-center rounded-full font-mono text-[14px] font-bold ${
                      isWarning
                        ? 'bg-[#C58A48] text-white'
                        : isAccent
                          ? 'bg-[#007D83] text-white'
                          : 'bg-[#102D38] text-[#F5F4EF]'
                    }`}
                  >
                    {station.num}
                  </span>
                  <b
                    style={{ fontFamily: HYDRO_SIGNAL_FRAME_THEME.fontDisplay }}
                    className={`text-[22px] font-semibold ${
                      isWarning ? 'text-[#8A4C1D]' : 'text-[#102D38]'
                    }`}
                  >
                    {station.label}
                  </b>
                </div>

                <p className="m-0 text-[18px] leading-[1.4] text-[#26333D]">
                  {station.text}
                </p>

                <span className="mt-auto pt-[14px] font-mono text-[12px] text-[#007D83]">
                  {isSelected ? 'Ocultar cita' : 'Ver respaldo textual →'}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Fragmento de respaldo o contexto institucional */}
      <div className="mt-auto pt-[22px]">
        {active ? (
          <div
            className={`rounded-[6px] border-l-[5px] px-[22px] py-[16px] ${
              active.tone === 'warning'
                ? 'border-[#C58A48] bg-[#F1E4D4] text-[#8A4C1D]'
                : 'border-[#007D83] bg-[#102D38] text-[#F5F4EF]'
            }`}
          >
            <span
              className={`mb-1 block font-mono text-[12px] font-semibold tracking-[1.2px] uppercase ${
                active.tone === 'warning' ? 'text-[#8A4C1D]' : 'text-[#74B8BC]'
              }`}
            >
              Respaldo textual · {active.label} ({active.source})
            </span>
            <p className="m-0 text-[19px] leading-[1.4] italic">
              {active.quote}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-[1.25fr_0.95fr] items-center gap-[24px] rounded-[6px] border border-[#BDC9C5] bg-white px-[24px] py-[16px]">
            <div className="flex items-center gap-[32px]">
              <div>
                <b className="block font-mono text-[32px] leading-none text-[#102D38] tabular-nums">
                  24 566
                </b>
                <span className="mt-1 block text-[14px] text-[#52656A]">
                  conexiones de agua potable (2023)
                </span>
              </div>
              <div className="h-[42px] w-px bg-[#BDC9C5]" />
              <div>
                <b className="block font-mono text-[32px] leading-none text-[#007D83] tabular-nums">
                  97,39 %
                </b>
                <span className="mt-1 block text-[14px] text-[#52656A]">
                  de micromedición (EPS EMAPAT S.A.)
                </span>
              </div>
            </div>
            <p className="m-0 border-l-[3px] border-[#C58A48] pl-4 text-[16px] leading-[1.38] text-[#8A4C1D]">
              <b>Nota:</b> la micromedición no equivale al grado de
              automatización.
            </p>
          </div>
        )}
      </div>
    </SlideFrame>
  )
}
