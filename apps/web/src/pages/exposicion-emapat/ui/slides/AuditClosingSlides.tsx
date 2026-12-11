import { ExternalLink } from 'lucide-react'
import { useState } from 'react'
import reporteIotExtracto from '@/shared/assets/exposiciones/02-emapat-paper/reporte-iot-extracto.png'
import scrumXpOriginal from '@/shared/assets/exposiciones/02-emapat-paper/scrum-xp-original.png'
import tabla26Pares from '@/shared/assets/exposiciones/02-emapat-paper/tabla26-pares.png'
import { AnimatedCounter } from '@/shared/ui'
import {
  SlideFrame,
  type SlideRenderContext,
  ZoomableFigure,
} from '@/widgets/presentation-viewer'
import {
  EMAPAT_BRAND,
  EMAPAT_FOOTER_PREFIX,
  EMAPAT_TOTAL_SLIDES,
  HYDRO_SIGNAL_FRAME_THEME,
} from '../../model/theme'

/* ==========================================================================
   SLIDE 10 — CONSTRUIR Y EVALUAR SON ACTIVIDADES DISTINTAS (58 / 42)
   ========================================================================== */
const SCRUM_SEQUENCE = [
  {
    id: 'exploracion',
    label: 'Exploración',
    detail:
      'Reuniones con responsables operativos y administrativos; identificación de necesidades.',
  },
  {
    id: 'planificacion',
    label: 'Planificación',
    detail:
      'Organización del trabajo, responsabilidades e historias de usuario.',
  },
  {
    id: 'desarrollo',
    label: 'Desarrollo',
    detail:
      'Casos de uso, diagramas de interacción, datos relacionales y programación web.',
  },
  {
    id: 'produccion',
    label: 'Producción',
    detail: 'Despliegue de la aplicación mediante Vercel.',
  },
] as const

type Slide10DetailId =
  | (typeof SCRUM_SEQUENCE)[number]['id']
  | 'diseno'
  | 'pruebas'

const EXTRA_DETAILS: Record<'diseno' | 'pruebas', { title: string; text: string }> =
  {
    diseno: {
      title: 'Diseño de investigación',
      text: 'Aplicada: solución para una necesidad operativa. Cuantitativa: mediciones de volumen y registros temporales. Descriptiva comparativa: descripción y contraste de lecturas, sin inferencias causales.',
    },
    pruebas: {
      title: 'Pruebas previstas',
      text: 'La matriz de operacionalización contempló pruebas de carga y estrés. No se localizaron protocolos y resultados que permitieran incluirlas como ejecutadas; no se afirma que nunca se realizaron.',
    },
  }

export function Slide10BuildVsEvaluate({ onZoom }: SlideRenderContext) {
  const [selected, setSelected] = useState<Slide10DetailId | null>(null)

  const selectedPhase = SCRUM_SEQUENCE.find((p) => p.id === selected) ?? null
  const selectedExtra =
    selected === 'diseno' || selected === 'pruebas'
      ? EXTRA_DETAILS[selected]
      : null

  return (
    <SlideFrame
      slideNumber={10}
      totalSlides={EMAPAT_TOTAL_SLIDES}
      section="2. Materiales y métodos · 2.1 y 2.4"
      brand={EMAPAT_BRAND}
      title="2.1 Diseño del estudio y 2.4 Desarrollo e implementación (Scrum-XP)"
      footerLeft="Tesis, pp. 18–19 y 22–43; Beck (1999); Schwaber y Sutherland (2020); patrón D3."
      footerRightPrefix={EMAPAT_FOOTER_PREFIX}
      dense
      theme={HYDRO_SIGNAL_FRAME_THEME}
    >
      <p className="mt-0 mb-[14px] text-[19px] leading-[1.3] text-[#52656A]">
        Scrum-XP organiza el desarrollo de software; el diseño descriptivo
        comparativo delimita la investigación.
      </p>

      {/* Composición 58 / 42 con divisor vertical */}
      <div className="grid min-h-0 flex-1 grid-cols-[1.38fr_1px_1fr] items-stretch gap-[24px]">
        {/* Izquierda (58%): 2.4 Scrum-XP (secuencia de 4 fases + iteración conceptual) */}
        <div className="flex flex-col justify-between rounded-[6px] border border-[#BDC9C5] bg-white p-[20px]">
          <div>
            <div className="mb-[14px] flex items-baseline justify-between gap-2">
              <div>
                <span className="block font-mono text-[12px] font-bold tracking-[1.1px] text-[#007D83] uppercase">
                  2.4 Desarrollo e implementación del sistema
                </span>
                <b
                  style={{ fontFamily: HYDRO_SIGNAL_FRAME_THEME.fontDisplay }}
                  className="text-[26px] font-semibold text-[#102D38]"
                >
                  Scrum-XP
                </b>
              </div>
              <span className="font-mono text-[12px] text-[#52656A]">
                4 fases seleccionables
              </span>
            </div>

            {/* Secuencia horizontal con flechas y arco conceptual de iteración */}
            <div className="grid grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] items-center gap-1.5">
              {SCRUM_SEQUENCE.map((phase, idx) => {
                const isSelected = selected === phase.id
                return (
                  <div key={phase.id} className="contents">
                    <button
                      type="button"
                      onClick={() =>
                        setSelected(isSelected ? null : phase.id)
                      }
                      className={`cursor-pointer rounded-[4px] border px-2.5 py-3.5 text-center transition-colors ${
                        isSelected
                          ? 'border-[#007D83] bg-[#102D38] text-[#F5F4EF]'
                          : 'border-[#BDC9C5] bg-[#F5F4EF] text-[#26333D] hover:border-[#007D83]'
                      }`}
                    >
                      <span
                        className={`block font-mono text-[11px] font-bold ${
                          isSelected ? 'text-[#74B8BC]' : 'text-[#007D83]'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <span className="mt-1 block text-[15px] font-semibold">
                        {phase.label}
                      </span>
                    </button>
                    {idx < SCRUM_SEQUENCE.length - 1 && (
                      <span className="font-mono text-[16px] text-[#007D83]">
                        →
                      </span>
                    )}
                  </div>
                )
              })}
            </div>

            {/* Línea conceptual de iteración */}
            <div className="mt-2.5 flex items-center gap-2 px-2">
              <div className="h-[10px] flex-1 rounded-b-[4px] border-x border-b border-dashed border-[#74B8BC]" />
              <span className="font-mono text-[11px] text-[#52656A]">
                Iteración conceptual (sin asumir orden no corroborado)
              </span>
            </div>
          </div>

          <div className="mt-[14px] grid grid-cols-[1fr_195px] items-center gap-4 border-t border-[#BDC9C5] pt-[12px]">
            <p className="m-0 text-[16px] font-semibold text-[#102D38]">
              Construcción tecnológica ≠ diseño de investigación
            </p>
            <ZoomableFigure
              src={scrumXpOriginal}
              alt="Modelo híbrido declarado en la tesis, p. 23."
              caption="Ver modelo híbrido original"
              onZoom={onZoom}
              maxHeightClass="max-h-[92px]"
            />
          </div>
        </div>

        <div aria-hidden="true" className="bg-[#BDC9C5]" />

        {/* Derecha (42%): 2.1 Diseño y delimitación del estudio */}
        <aside className="flex flex-col justify-between rounded-[6px] bg-[#102D38] p-[24px] text-[#F5F4EF]">
          <div>
            <span className="block font-mono text-[12px] font-bold tracking-[1.2px] text-[#74B8BC] uppercase">
              2.1 Diseño y delimitación del estudio
            </span>

            <div className="mt-[18px] space-y-[14px]">
              {[
                { label: 'Tipo', value: 'Aplicada' },
                { label: 'Enfoque', value: 'Cuantitativa' },
                { label: 'Diseño', value: 'Descriptiva comparativa' },
              ].map((item) => (
                <div
                  key={item.label}
                  className="border-l-[3px] border-[#74B8BC] pl-4"
                >
                  <span className="block font-mono text-[11px] tracking-[1px] text-[#B9D4D5] uppercase">
                    {item.label}
                  </span>
                  <b
                    style={{ fontFamily: HYDRO_SIGNAL_FRAME_THEME.fontDisplay }}
                    className="block text-[25px] leading-[1.15] font-semibold text-[#F5F4EF]"
                  >
                    {item.value}
                  </b>
                </div>
              ))}
            </div>

            <div className="mt-[16px] inline-block rounded-[4px] border border-[#42616A] bg-[#143744] px-3 py-1 font-mono text-[13px] text-[#74B8BC]">
              Un punto de monitoreo
            </div>
          </div>

          <div className="mt-[16px] flex flex-wrap gap-2 border-t border-[#42616A] pt-[12px]">
            <button
              type="button"
              onClick={() =>
                setSelected(selected === 'diseno' ? null : 'diseno')
              }
              className={`cursor-pointer rounded-[4px] border px-3 py-1.5 font-mono text-[12px] font-semibold transition-colors ${
                selected === 'diseno'
                  ? 'border-[#74B8BC] bg-[#007D83] text-[#F5F4EF]'
                  : 'border-[#42616A] bg-[#143744] text-[#B9D4D5] hover:border-[#74B8BC]'
              }`}
            >
              Diseño de investigación
            </button>
            <button
              type="button"
              onClick={() =>
                setSelected(selected === 'pruebas' ? null : 'pruebas')
              }
              className={`cursor-pointer rounded-[4px] border px-3 py-1.5 font-mono text-[12px] font-semibold transition-colors ${
                selected === 'pruebas'
                  ? 'border-[#C58A48] bg-[#8A4C1D] text-[#F5F4EF]'
                  : 'border-[#42616A] bg-[#143744] text-[#F1E4D4] hover:border-[#C58A48]'
              }`}
            >
              Pruebas previstas
            </button>
          </div>
        </aside>
      </div>

      {/* Panel fijo inferior opcional */}
      <div className="mt-[12px] flex min-h-[60px] items-center rounded-[4px] border-l-[4px] border-[#007D83] bg-[#DDE9E7] px-[18px] py-[10px]">
        {selectedPhase ? (
          <p className="m-0 text-[16px] text-[#102D38]">
            <b className="mr-2 text-[#007D83]">{selectedPhase.label}:</b>
            {selectedPhase.detail}
          </p>
        ) : selectedExtra ? (
          <p className="m-0 text-[15px] leading-[1.35] text-[#102D38]">
            <b className="mr-2 text-[#007D83]">{selectedExtra.title}:</b>
            {selectedExtra.text}
          </p>
        ) : (
          <p className="m-0 text-[15px] text-[#52656A]">
            Selecciona una fase de Scrum-XP o los controles de la derecha para
            ampliar el fundamento metodológico.
          </p>
        )}
      </div>
    </SlideFrame>
  )
}

/* ==========================================================================
   SLIDE 11 — LOS DATOS DELIMITAN LA EVALUACIÓN (A 122 + B 10 SIEMPRE VISIBLES)
   ========================================================================== */
const REGISTROS_POR_FECHA = [
  { dia: 15, registros: 13 },
  { dia: 16, registros: 13 },
  { dia: 17, registros: 22 },
  { dia: 18, registros: 15 },
  { dia: 19, registros: 21 },
  { dia: 20, registros: 9 },
  { dia: 21, registros: 13 },
  { dia: 22, registros: 5 },
  { dia: 23, registros: 6 },
  { dia: 24, registros: 5 },
]

const MAX_REGISTROS = 22
const TEN_PAIR_DATES = [15, 16, 17, 18, 19, 20, 21, 22, 23, 24]

type DataAuditTab = 'datos' | 'inconsistencias' | 'alcance'

export function Slide11DataAudit({ onZoom }: SlideRenderContext) {
  const [tab, setTab] = useState<DataAuditTab>('datos')

  return (
    <SlideFrame
      slideNumber={11}
      totalSlides={EMAPAT_TOTAL_SLIDES}
      section="2. Materiales y métodos · 2.5–2.7"
      brand={EMAPAT_BRAND}
      title="2.5 Adquisición de datos y alcance del análisis (2.5–2.7)"
      footerLeft="Tesis, pp. 18–19 y 54–57, anexo 3 (PDF pp. 87–92); auditoría M3 y manuscrito, 2.5–2.7."
      footerRightPrefix={EMAPAT_FOOTER_PREFIX}
      dense
      theme={HYDRO_SIGNAL_FRAME_THEME}
    >
      {/* Cabecera: mensaje clave + 3 pestañas */}
      <div className="mb-[12px] flex items-center justify-between gap-4">
        <p className="m-0 text-[18px] leading-[1.3] text-[#52656A]">
          Los conjuntos documentales se mantienen separados y determinan qué
          análisis resulta defendible.
        </p>

        <div
          role="tablist"
          aria-label="Vistas de evidencia documental"
          className="inline-flex shrink-0 rounded-[4px] border border-[#BDC9C5] bg-white p-1"
        >
          {(
            [
              { id: 'datos', label: 'Datos disponibles' },
              { id: 'inconsistencias', label: 'Inconsistencias' },
              { id: 'alcance', label: 'Alcance analítico' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={tab === item.id}
              onClick={() => setTab(item.id)}
              className={`cursor-pointer rounded-[3px] px-3.5 py-1 font-mono text-[13px] font-semibold transition-colors ${
                tab === item.id
                  ? 'bg-[#102D38] text-[#F5F4EF]'
                  : 'text-[#52656A] hover:text-[#102D38]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Cifras A y B siempre visibles en todos los estados */}
      <div className="mb-[12px] grid grid-cols-2 gap-[18px]">
        <div className="flex items-center justify-between rounded-[6px] border border-[#BDC9C5] bg-white px-[20px] py-[10px]">
          <div className="flex items-baseline gap-4">
            <b className="font-mono text-[54px] leading-none font-semibold text-[#102D38] tabular-nums">
              <AnimatedCounter value={122} />
            </b>
            <div>
              <span className="block font-mono text-[12px] font-bold text-[#007D83] uppercase">
                A · Filas visibles del reporte IoT
              </span>
              <span className="text-[14px] text-[#52656A]">
                Fecha, hora y volumen · 15–24 de abril de 2025
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between rounded-[6px] border border-[#BDC9C5] bg-white px-[20px] py-[10px]">
          <div className="flex items-baseline gap-4">
            <b className="font-mono text-[54px] leading-none font-semibold text-[#007D83] tabular-nums">
              <AnimatedCounter value={10} />
            </b>
            <div>
              <span className="block font-mono text-[12px] font-bold text-[#354257] uppercase">
                B · Pares publicados
              </span>
              <span className="text-[14px] text-[#52656A]">
                Lecturas convencional e IoT en m³
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Área de detalle de altura fija + 2 evidencias ampliables */}
      <div className="grid min-h-0 flex-1 grid-cols-[1.45fr_0.55fr] items-stretch gap-[18px]">
        <div className="flex min-h-0 flex-col justify-between">
          {tab === 'datos' && (
            <div className="grid flex-1 grid-cols-2 gap-[16px]">
              {/* Izquierda: Distribución por fecha de las 122 filas */}
              <div className="flex flex-col justify-between rounded-[6px] border border-[#BDC9C5] bg-white p-[16px]">
                <span className="font-mono text-[12px] font-bold text-[#007D83] uppercase">
                  Conjunto A · Filas por fecha (abril 2025)
                </span>
                <svg
                  viewBox="0 0 420 155"
                  className="h-[155px] w-full"
                  role="img"
                  aria-label="Distribución por fecha de las 122 filas del 15 al 24 de abril de 2025"
                >
                  {REGISTROS_POR_FECHA.map((item, idx) => {
                    const barW = 28
                    const gap = 13
                    const x = 10 + idx * (barW + gap)
                    const h = Math.round((item.registros / MAX_REGISTROS) * 105)
                    const y = 128 - h
                    return (
                      <g key={item.dia}>
                        <rect
                          x={x}
                          y={y}
                          width={barW}
                          height={h}
                          rx={3}
                          fill={item.registros >= 15 ? '#007D83' : '#74B8BC'}
                        />
                        <text
                          x={x + barW / 2}
                          y={y - 5}
                          textAnchor="middle"
                          fontSize="12"
                          fontFamily="IBM Plex Mono, monospace"
                          fill="#26333D"
                        >
                          {item.registros}
                        </text>
                        <text
                          x={x + barW / 2}
                          y={146}
                          textAnchor="middle"
                          fontSize="11"
                          fontFamily="IBM Plex Mono, monospace"
                          fill="#52656A"
                        >
                          {item.dia}
                        </text>
                      </g>
                    )
                  })}
                </svg>
              </div>

              {/* Derecha: Diez pares representados por marcadores unidos por fecha */}
              <div className="flex flex-col justify-between rounded-[6px] border border-[#BDC9C5] bg-white p-[16px]">
                <span className="font-mono text-[12px] font-bold text-[#354257] uppercase">
                  Conjunto B · 10 pares consignados por fecha
                </span>
                <svg
                  viewBox="0 0 400 140"
                  className="h-[140px] w-full"
                  role="img"
                  aria-label="Diez pares de comparación consignados por fecha sin simultaneidad acreditada"
                >
                  <text
                    x="8"
                    y="38"
                    fontSize="11"
                    fontFamily="IBM Plex Mono, monospace"
                    fill="#354257"
                  >
                    Conv.
                  </text>
                  <text
                    x="8"
                    y="92"
                    fontSize="11"
                    fontFamily="IBM Plex Mono, monospace"
                    fill="#007D83"
                  >
                    IoT
                  </text>
                  {TEN_PAIR_DATES.map((day, idx) => {
                    const cx = 66 + idx * 35
                    return (
                      <g key={day}>
                        <line
                          x1={cx}
                          y1={34}
                          x2={cx}
                          y2={88}
                          stroke="#BDC9C5"
                          strokeWidth="2"
                          strokeDasharray="3 3"
                        />
                        <circle cx={cx} cy={34} r="6" fill="#354257" />
                        <circle cx={cx} cy={88} r="6" fill="#007D83" />
                        <text
                          x={cx}
                          y={122}
                          textAnchor="middle"
                          fontSize="11"
                          fontFamily="IBM Plex Mono, monospace"
                          fill="#52656A"
                        >
                          {day}
                        </text>
                      </g>
                    )
                  })}
                </svg>
                <span className="text-[12px] text-[#52656A]">
                  Unidades de comparación por fecha; no simultaneidad
                  acreditada.
                </span>
              </div>
            </div>
          )}

          {tab === 'inconsistencias' && (
            <div className="flex flex-1 flex-col justify-between rounded-[6px] border border-[#BDC9C5] bg-white p-[16px]">
              <table className="w-full border-collapse text-left text-[15px]">
                <thead>
                  <tr className="border-b-2 border-[#102D38] font-mono text-[12px] text-[#52656A] uppercase">
                    <th className="py-1.5 pr-4">Aspecto</th>
                    <th className="py-1.5">Evidencia</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#BDC9C5]">
                  {[
                    ['Cantidad declarada', '172 registros'],
                    ['Cantidad aritmética', '72 diarias × 10 días = 720'],
                    ['Cantidad visible', '122 filas del reporte'],
                    [
                      'Intervalos reportados',
                      '2 horas en metodología; 5 min durante las pruebas',
                    ],
                    [
                      'Configuración del sensor',
                      'No confirmada; 20 min predeterminados según fabricante, configurables',
                    ],
                  ].map(([aspect, ev]) => (
                    <tr key={aspect}>
                      <td className="py-2 pr-4 font-semibold text-[#102D38]">
                        {aspect}
                      </td>
                      <td className="py-2 text-[#26333D]">{ev}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-2 mb-0 font-mono text-[13px] font-semibold text-[#8A4C1D]">
                No se estableció el total original ni una frecuencia habitual
                única.
              </p>
            </div>
          )}

          {tab === 'alcance' && (
            <div className="flex flex-1 flex-col justify-center gap-2 rounded-[6px] border border-[#BDC9C5] bg-white p-[18px] text-[15px] leading-[1.35]">
              <div className="border-l-[3px] border-[#007D83] pl-3 text-[#26333D]">
                <b>A:</b> Transcripción → ordenamiento → recuento por fecha →
                intervalos entre registros.
              </div>
              <div className="border-l-[3px] border-[#007D83] pl-3 text-[#26333D]">
                <b>B:</b> Transcripción → estadísticos descriptivos → diferencia
                por par y media.
              </div>
              <div className="border-l-[3px] border-[#354257] pl-3 text-[#52656A]">
                <b>Python 3.13.5:</b> análisis complementario, no software
                atribuido al estudio original.
              </div>
              <div className="grid grid-cols-2 gap-2 pt-1 font-mono text-[13px] text-[#8A4C1D]">
                <div className="rounded-[4px] bg-[#F1E4D4] px-3 py-1.5">
                  Intervalos entre registros ≠ latencia de red
                </div>
                <div className="rounded-[4px] bg-[#F1E4D4] px-3 py-1.5">
                  Diferencia entre indicaciones ≠ error calibrado
                </div>
              </div>
              <p className="m-0 pt-1 text-[13px] text-[#52656A]">
                No se efectuaron pruebas de hipótesis ni de equivalencia
                metrológica en el análisis complementario.
              </p>
            </div>
          )}

          {/* Franja inferior de advertencia permanente */}
          <div className="mt-[10px] rounded-[4px] border-l-[5px] border-[#C58A48] bg-[#F1E4D4] px-[18px] py-[9px] text-[16px] font-semibold text-[#8A4C1D]">
            Correspondencia entre fuentes no corroborada.
          </div>
        </div>

        {/* Evidencias documentales ampliables */}
        <div className="flex flex-col justify-between gap-[10px]">
          <ZoomableFigure
            src={reporteIotExtracto}
            alt="Extracto del reporte IoT del anexo 3, sin identificadores."
            caption="Ver reporte IoT"
            onZoom={onZoom}
            maxHeightClass="max-h-[120px]"
          />
          <ZoomableFigure
            src={tabla26Pares}
            alt="Diez pares de lecturas publicados en la tabla 26 de la tesis, p. 56."
            caption="Ver tabla de pares"
            onZoom={onZoom}
            maxHeightClass="max-h-[120px]"
          />
        </div>
      </div>
    </SlideFrame>
  )
}

/* ==========================================================================
   SLIDE 12 — QUÉ QUEDA EN EL ARTÍCULO Y QUÉ SUSTENTAMOS (3 ESTADOS)
   ========================================================================== */
type EditorialTab = 'separacion' | 'objetivos' | 'rad'

export function Slide12EditorialDecision({
  goToSlide,
  onZoom,
}: SlideRenderContext) {
  const [tab, setTab] = useState<EditorialTab>('separacion')
  const [showDepurationExample, setShowDepurationExample] = useState(false)

  return (
    <SlideFrame
      slideNumber={12}
      totalSlides={EMAPAT_TOTAL_SLIDES}
      section="2. Materiales y métodos · 2.6–2.7"
      brand={EMAPAT_BRAND}
      title="Criterios de delimitación metodológica y formato editorial (RAD)"
      footerLeft="Sustento_Estructura_Metodologica_EMAPAT.md; manuscrito depurado; M8 y D1–D5; plantilla RAD."
      footerRightPrefix={EMAPAT_FOOTER_PREFIX}
      dense
      theme={HYDRO_SIGNAL_FRAME_THEME}
    >
      <div className="mb-[14px] flex items-center justify-between gap-4">
        <p className="m-0 text-[19px] leading-[1.3] text-[#52656A]">
          Separamos la justificación de la estructura de la metodología
          científica sin ocultar las restricciones de los datos.
        </p>

        <div
          role="tablist"
          aria-label="Vistas de decisión editorial"
          className="inline-flex shrink-0 rounded-[4px] border border-[#BDC9C5] bg-white p-1"
        >
          {(
            [
              { id: 'separacion', label: 'Separación' },
              { id: 'objetivos', label: 'Objetivos' },
              { id: 'rad', label: 'Formato RAD' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={tab === item.id}
              onClick={() => setTab(item.id)}
              className={`cursor-pointer rounded-[3px] px-4 py-1.5 font-mono text-[13px] font-semibold transition-colors ${
                tab === item.id
                  ? 'bg-[#102D38] text-[#F5F4EF]'
                  : 'text-[#52656A] hover:text-[#102D38]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {tab === 'separacion' && (
        <div className="flex min-h-0 flex-1 flex-col justify-between gap-[14px]">
          <div className="grid flex-1 grid-cols-[1.15fr_1px_0.95fr] items-stretch gap-[28px] rounded-[6px] border border-[#BDC9C5] bg-white p-[24px]">
            <div>
              <span className="mb-[14px] block font-mono text-[14px] font-bold tracking-[1.2px] text-[#007D83] uppercase">
                En el artículo
              </span>
              <ul className="m-0 list-none space-y-[12px] p-0 text-[20px] font-medium text-[#102D38]">
                {[
                  'Pipeline de investigación',
                  '7 subsecciones y 2 divisiones de evaluación',
                  'Instrumentos, procedimientos y análisis',
                  'Limitaciones indispensables',
                ].map((line) => (
                  <li
                    key={line}
                    className="border-l-[4px] border-[#007D83] pl-4"
                  >
                    {line}
                  </li>
                ))}
              </ul>
            </div>

            <div aria-hidden="true" className="bg-[#BDC9C5]" />

            <div>
              <span className="mb-[14px] block font-mono text-[14px] font-bold tracking-[1.2px] text-[#354257] uppercase">
                En la sustentación
              </span>
              <ul className="m-0 list-none space-y-[12px] p-0 text-[20px] text-[#26333D]">
                {[
                  'Comparación de siete artículos',
                  'Justificación de la estructura',
                  'Detalle de la auditoría',
                  'Decisiones de edición y redacción',
                ].map((line) => (
                  <li
                    key={line}
                    className="border-l-[4px] border-[#74B8BC] pl-4"
                  >
                    {line}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Franja inferior de ejemplo + botón Ejemplo de depuración */}
          <div className="rounded-[6px] border-l-[5px] border-[#007D83] bg-[#DDE9E7] px-[20px] py-[14px]">
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <b className="block text-[17px] text-[#102D38]">
                  Se conservó el método; se retiró el metadiscurso.
                </b>
                {showDepurationExample ? (
                  <div className="mt-1.5 space-y-1 text-[14px] leading-[1.35] text-[#26333D]">
                    <p className="m-0">
                      <b className="text-[#8A4C1D]">Antes:</b> «El estudio
                      original consignó 172 registros y 72 mediciones diarias
                      durante diez días, cantidades incompatibles entre sí.»
                    </p>
                    <p className="m-0">
                      <b className="text-[#007D83]">Después:</b> «Las
                      discrepancias en el número de registros y los intervalos
                      descritos en el estudio original impidieron establecer el
                      total de mediciones y la frecuencia habitual de
                      transmisión.»
                    </p>
                    <p className="m-0 font-mono text-[12px] text-[#52656A]">
                      Se conserva la limitación; el detalle aritmético queda en
                      la sustentación.
                    </p>
                  </div>
                ) : (
                  <p className="mt-1 mb-0 text-[15px] leading-[1.35] text-[#26333D]">
                    <b>Antes:</b> «El procedimiento de desarrollo se distinguió
                    del diseño de investigación.» —{' '}
                    <span className="text-[#52656A]">
                      Esta frase justifica la estructura. Se retiró del
                      manuscrito; ambas metodologías siguen descritas.
                    </span>
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={() => setShowDepurationExample((prev) => !prev)}
                className="shrink-0 cursor-pointer rounded-[4px] border border-[#007D83] bg-white px-3.5 py-2 font-mono text-[12px] font-semibold text-[#102D38] hover:bg-[#102D38] hover:text-[#F5F4EF]"
              >
                {showDepurationExample
                  ? 'Ver ejemplo principal'
                  : 'Ejemplo de depuración'}
              </button>
            </div>
          </div>
        </div>
      )}

      {tab === 'objetivos' && (
        <div className="flex min-h-0 flex-1 flex-col justify-between gap-[16px]">
          <div className="rounded-[6px] border border-[#BDC9C5] bg-white px-[22px] py-[14px]">
            <div className="grid grid-cols-[1fr_1.15fr_auto] gap-4 border-b-2 border-[#102D38] pb-2 font-mono text-[13px] font-bold text-[#52656A] uppercase">
              <span>Objetivo de la introducción</span>
              <span>Respuesta en Materiales y métodos</span>
              <span>Acceso</span>
            </div>

            <div className="divide-y divide-[#BDC9C5]">
              <div className="grid grid-cols-[1fr_1.15fr_auto] items-center gap-4 py-[18px]">
                <b className="text-[19px] text-[#102D38]">
                  Desarrollar una aplicación web IoT
                </b>
                <span className="text-[18px] text-[#007D83]">
                  2.2–2.4 · recursos, arquitectura y Scrum-XP
                </span>
                <button
                  type="button"
                  onClick={() => goToSlide(8)}
                  className="cursor-pointer rounded-[4px] border border-[#007D83] bg-[#DDE9E7] px-3 py-1.5 font-mono text-[12px] font-semibold text-[#102D38] hover:bg-[#102D38] hover:text-[#F5F4EF]"
                >
                  Ver arquitectura →
                </button>
              </div>

              <div className="grid grid-cols-[1fr_1.15fr_auto] items-center gap-4 py-[18px]">
                <b className="text-[19px] text-[#102D38]">
                  Implementar LoRaWAN
                </b>
                <span className="text-[18px] text-[#007D83]">
                  2.3, 2.5, 2.6.1 · comunicación, registros y prueba reportada
                </span>
                <span className="font-mono text-[12px] text-[#52656A]">
                  Subsec. 2.6.1
                </span>
              </div>

              <div className="grid grid-cols-[1fr_1.15fr_auto] items-center gap-4 py-[18px]">
                <b className="text-[19px] text-[#102D38]">Comparar lecturas</b>
                <span className="text-[18px] text-[#007D83]">
                  2.5, 2.6.2, 2.7 · diez pares, análisis descriptivo
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onZoom({
                      src: tabla26Pares,
                      alt: 'Diez pares de lecturas publicados en la tabla 26 de la tesis, p. 56.',
                      caption:
                        'Tabla 26. Diez pares de lecturas publicados en la tesis, p. 56.',
                    })
                  }
                  className="cursor-pointer rounded-[4px] border border-[#007D83] bg-[#DDE9E7] px-3 py-1.5 font-mono text-[12px] font-semibold text-[#102D38] hover:bg-[#102D38] hover:text-[#F5F4EF]"
                >
                  Ver ficha comparativa ↗
                </button>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between gap-4 rounded-[6px] border border-[#BDC9C5] bg-white px-[22px] py-[16px]">
            <div className="font-mono text-[22px] font-semibold text-[#102D38]">
              d<sub>i</sub> = V<sub>IoT,i</sub> − V<sub>conv,i</sub>
            </div>
            <span className="text-[16px] text-[#8A4C1D]">
              n = 10 pares publicados. No equivale a error metrológico.
            </span>
          </div>
        </div>
      )}

      {tab === 'rad' && (
        <div className="grid min-h-0 flex-1 grid-cols-2 gap-[20px]">
          <div className="flex flex-col justify-between rounded-[6px] border border-[#BDC9C5] bg-white p-[24px]">
            <div>
              <span className="mb-3 block font-mono text-[13px] font-bold tracking-[1.2px] text-[#007D83] uppercase">
                Plantilla Amazonía Digital (RAD)
              </span>
              <ul className="m-0 list-none space-y-3 p-0 text-[18px] leading-[1.4] text-[#26333D]">
                <li className="border-l-[3px] border-[#007D83] pl-3.5">
                  Plantilla de Amazonía Digital: A4; Book Antiqua 12 pt;
                  interlineado 1,5.
                </li>
                <li className="border-l-[3px] border-[#007D83] pl-3.5">
                  Pipeline integrado y anunciado en el texto; 7 subsecciones; 2
                  divisiones internas.
                </li>
                <li className="border-l-[3px] border-[#007D83] pl-3.5">
                  2 figuras con título inferior; 2 tablas editables con título
                  superior; 1 ecuación.
                </li>
                <li className="border-l-[3px] border-[#007D83] pl-3.5">
                  APA 7; 21 referencias únicas de Introducción + Materiales y
                  métodos.
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-[6px] bg-[#102D38] p-[24px] text-[#F5F4EF]">
            <div>
              <span className="mb-3 block font-mono text-[13px] font-bold tracking-[1.2px] text-[#74B8BC] uppercase">
                Ajuste editorial y alcance de entrega
              </span>
              <p className="m-0 text-[18px] leading-[1.45] text-[#F5F4EF]">
                <b>Título generalizado:</b> mantiene el sistema, LoRaWAN y
                monitoreo web; delimita desarrollo y evaluación descriptiva. El
                escenario EMAPAT permanece en el texto.
              </p>
            </div>
            <p className="m-0 rounded-[4px] border-l-[4px] border-[#C58A48] bg-[#143744] px-4 py-3 text-[16px] leading-[1.4] text-[#F1E4D4]">
              Entrega académica de dos secciones; pendiente completar el
              artículo y verificar los requisitos editoriales de publicación.
            </p>
          </div>
        </div>
      )}
    </SlideFrame>
  )
}

/* ==========================================================================
   SLIDE 13 — DOS SECCIONES CIENTÍFICAS TERMINADAS (FONDO OSCURO · CIFRAS RAD)
   ========================================================================== */
export function Slide13FinishedSections() {
  return (
    <SlideFrame
      slideNumber={13}
      totalSlides={EMAPAT_TOTAL_SLIDES}
      section="Síntesis del manuscrito"
      brand={EMAPAT_BRAND}
      title="Síntesis cuantitativa de las secciones desarrolladas"
      footerLeft="Manuscrito depurado RAD (Introducción + Materiales y métodos); M8 y D1–D5."
      footerRightPrefix={EMAPAT_FOOTER_PREFIX}
      variant="dark"
      dense
      theme={HYDRO_SIGNAL_FRAME_THEME}
    >
      <div className="grid min-h-0 flex-1 grid-cols-[1fr_1px_1.15fr] items-stretch gap-[34px]">
        {/* Columna izquierda: 01 / INTRODUCCIÓN */}
        <div className="flex flex-col justify-between rounded-[6px] border border-[#42616A] bg-[#0B222B]/80 p-[24px]">
          <div>
            <span className="font-mono text-[14px] font-bold tracking-[1.4px] text-[#74B8BC] uppercase">
              01 / Introducción
            </span>
            <div className="mt-3 flex items-baseline gap-3">
              <b className="font-mono text-[82px] leading-none font-semibold text-[#F5F4EF] tabular-nums">
                <AnimatedCounter value={7} />
              </b>
              <span className="text-[22px] text-[#B9D4D5]">párrafos</span>
            </div>
          </div>

          <div className="mt-[20px] grid grid-cols-2 gap-4 border-t border-[#42616A] pt-[18px] font-mono">
            <div>
              <b className="block text-[34px] leading-none text-[#74B8BC]">
                08
              </b>
              <span className="mt-1 block font-sans text-[14px] text-[#B9D4D5]">
                Bloques argumentativos (clasificación de análisis)
              </span>
            </div>
            <div>
              <b className="block text-[34px] leading-none text-[#74B8BC]">
                14
              </b>
              <span className="mt-1 block font-sans text-[14px] text-[#B9D4D5]">
                Referencias citadas en la sección
              </span>
            </div>
          </div>
        </div>

        <div aria-hidden="true" className="bg-[#42616A]" />

        {/* Columna derecha: 02 / MATERIALES Y MÉTODOS (Word depurado RAD) */}
        <div className="flex flex-col justify-between rounded-[6px] border border-[#74B8BC] bg-[#143744] p-[24px]">
          <div>
            <span className="font-mono text-[14px] font-bold tracking-[1.4px] text-[#74B8BC] uppercase">
              02 / Materiales y métodos (Word depurado)
            </span>
            <div className="mt-3 flex items-baseline gap-3">
              <b className="font-mono text-[82px] leading-none font-semibold text-[#F5F4EF] tabular-nums">
                <AnimatedCounter value={17} />
              </b>
              <span className="text-[22px] text-[#B9D4D5]">
                párrafos principales
              </span>
            </div>
          </div>

          <div className="mt-[20px] grid grid-cols-4 gap-3 border-t border-[#42616A] pt-[18px] font-mono">
            <div>
              <b className="block text-[28px] leading-none text-[#74B8BC]">
                7 + 2
              </b>
              <span className="mt-1 block font-sans text-[13px] text-[#B9D4D5]">
                Subsecciones + 2.6.1 / 2.6.2
              </span>
            </div>
            <div>
              <b className="block text-[28px] leading-none text-[#74B8BC]">
                2 + 2
              </b>
              <span className="mt-1 block font-sans text-[13px] text-[#B9D4D5]">
                Figuras y tablas
              </span>
            </div>
            <div>
              <b className="block text-[28px] leading-none text-[#C58A48]">
                01
              </b>
              <span className="mt-1 block font-sans text-[13px] text-[#B9D4D5]">
                Ecuación
              </span>
            </div>
            <div>
              <b className="block text-[28px] leading-none text-[#74B8BC]">
                08
              </b>
              <span className="mt-1 block font-sans text-[13px] text-[#B9D4D5]">
                Ref. propias (incl. tesis)
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Total bibliográfico único y cierre */}
      <div className="mt-[18px] flex items-center justify-between gap-6 border-t border-[#42616A] pt-[16px]">
        <div className="flex items-center gap-5">
          <div className="rounded-[4px] border border-[#74B8BC] bg-[#0B222B] px-4 py-2 text-center font-mono">
            <b className="block text-[32px] leading-none text-[#74B8BC] tabular-nums">
              <AnimatedCounter value={21} />
            </b>
            <span className="text-[11px] text-[#B9D4D5] uppercase">
              ref. únicas totales
            </span>
          </div>
          <div>
            <p
              style={{ fontFamily: HYDRO_SIGNAL_FRAME_THEME.fontDisplay }}
              className="m-0 text-[22px] font-semibold text-[#F5F4EF]"
            >
              Dos secciones preparadas para la entrega académica
            </p>
            <span className="mt-1 block font-mono text-[14px] text-[#74B8BC]">
              Amazonía Digital · APA 7 · Introducción + Materiales y métodos
            </span>
          </div>
        </div>

        <p className="m-0 max-w-[440px] rounded-[4px] border-l-[4px] border-[#C58A48] bg-[#143744] px-4 py-2 text-[14px] leading-[1.35] text-[#F1E4D4]">
          Introducción y Materiales y métodos preparados para la entrega
          académica; 21 referencias únicas entre ambas secciones.
        </p>
      </div>
    </SlideFrame>
  )
}

/* ==========================================================================
   SLIDE 14 — REFERENCIAS CIENTÍFICAS Y DOCUMENTALES (3 PESTAÑAS DIFERENCIADAS)
   ========================================================================== */
interface ReferenceEntry {
  code: string
  citation: string
  source: string
  url?: string
  urlLabel?: string
}

const REFERENCES_BY_TAB: Record<
  'referentes' | 'introduccion' | 'metodologia',
  ReferenceEntry[]
> = {
  referentes: [
    {
      code: 'D1',
      citation: 'Sykes et al. (2025)',
      source: 'Applications in Plant Sciences (análisis estructural M1–M2)',
      url: 'https://doi.org/10.1002/aps3.70010',
      urlLabel: '10.1002/aps3.70010',
    },
    {
      code: 'D2',
      citation: 'Herrera-Arroyo et al. (2025)',
      source: 'Applied System Innovation (análisis estructural M1–M2)',
      url: 'https://doi.org/10.3390/asi8040110',
      urlLabel: '10.3390/asi8040110',
    },
    {
      code: 'D3',
      citation: 'Aranda Barrera y Ponce (2025)',
      source: 'Horticulturae (patrón prioritario: desarrollo vs. evaluación)',
      url: 'https://doi.org/10.3390/horticulturae11111306',
      urlLabel: '10.3390/horticulturae11111306',
    },
    {
      code: 'A1',
      citation: 'Axiotidis et al. (2025)',
      source: 'Discover Applied Sciences',
      url: 'https://doi.org/10.1007/s42452-024-06384-1',
      urlLabel: '10.1007/s42452-024-06384-1',
    },
    {
      code: 'A2',
      citation: 'Torres-Gutierrez et al. (2026)',
      source: 'Technologies (patrón prioritario: arquitectura por capas)',
      url: 'https://doi.org/10.3390/technologies14020135',
      urlLabel: '10.3390/technologies14020135',
    },
    {
      code: 'A3',
      citation: 'Mamede et al. (2023)',
      source: 'Sensors',
      url: 'https://doi.org/10.3390/s23094493',
      urlLabel: '10.3390/s23094493',
    },
    {
      code: 'A4',
      citation: 'Jamadarkhani et al. (2025)',
      source: 'Frontiers in Water (patrón prioritario: evaluación de datos)',
      url: 'https://doi.org/10.3389/frwa.2025.1586916',
      urlLabel: '10.3389/frwa.2025.1586916',
    },
  ],
  introduccion: [
    {
      code: 'Tesis',
      citation: 'Bonifacio Fernández y Quispe Alvaro (2025)',
      source: 'Tesis UNAMAD · Repositorio institucional (fuente compartida).',
      url: 'https://hdl.handle.net/20.500.14070/1408',
      urlLabel: 'hdl.handle.net/20.500.14070/1408',
    },
    {
      code: 'Inst.',
      citation: 'EPS EMAPAT S.A. (2023)',
      source:
        'Indicadores institucionales: 24 566 conexiones y 97,39 % de micromedición.',
    },
    {
      code: 'A1',
      citation: 'Axiotidis et al. (2025)',
      source: 'Discover Applied Sciences',
      url: 'https://doi.org/10.1007/s42452-024-06384-1',
      urlLabel: '10.1007/s42452-024-06384-1',
    },
    {
      code: 'A2',
      citation: 'Torres-Gutierrez et al. (2026)',
      source: 'Technologies',
      url: 'https://doi.org/10.3390/technologies14020135',
      urlLabel: '10.3390/technologies14020135',
    },
    {
      code: 'A3',
      citation: 'Mamede et al. (2023)',
      source: 'Sensors',
      url: 'https://doi.org/10.3390/s23094493',
      urlLabel: '10.3390/s23094493',
    },
    {
      code: 'A4',
      citation: 'Jamadarkhani et al. (2025)',
      source: 'Frontiers in Water',
      url: 'https://doi.org/10.3389/frwa.2025.1586916',
      urlLabel: '10.3389/frwa.2025.1586916',
    },
  ],
  metodologia: [
    {
      code: 'Tesis',
      citation: 'Bonifacio Fernández y Quispe Alvaro (2025)',
      source:
        'Tesis UNAMAD, pp. 18–43, 54–57 y anexos 2–4 (fuente primaria compartida).',
      url: 'https://hdl.handle.net/20.500.14070/1408',
      urlLabel: 'hdl.handle.net/20.500.14070/1408',
    },
    {
      code: 'RAD',
      citation: 'Revista Amazonía Digital — UNAMAD',
      source: 'Portal editorial y plantilla oficial utilizada en M8.',
      url: 'https://revistas.unamad.edu.pe/index.php/rad',
      urlLabel: 'revistas.unamad.edu.pe/index.php/rad',
    },
    {
      code: 'XP',
      citation: 'Beck (1999)',
      source: 'Extreme Programming Explained: Embrace Change.',
    },
    {
      code: 'Scrum',
      citation: 'Schwaber y Sutherland (2020)',
      source: 'The Scrum Guide.',
    },
    {
      code: 'IoT',
      citation: 'Dragino (s. f.)',
      source: 'Documentación técnica del sensor de flujo LoRaWAN SW3L.',
    },
    {
      code: 'Estad.',
      citation: 'NIST (s. f.) y JCGM (2012)',
      source:
        'Engineering Statistics Handbook y Vocabulario Internacional de Metrología (VIM).',
    },
  ],
}

export function Slide14References() {
  const [tab, setTab] = useState<'referentes' | 'introduccion' | 'metodologia'>(
    'referentes',
  )
  const items = REFERENCES_BY_TAB[tab]

  return (
    <SlideFrame
      slideNumber={14}
      totalSlides={EMAPAT_TOTAL_SLIDES}
      section="Referencias"
      brand={EMAPAT_BRAND}
      title="Referencias bibliográficas y fuentes documentales"
      footerLeft="Análisis estructural (7 referentes) diferenciado de las 21 referencias únicas del manuscrito APA 7."
      footerRightPrefix={EMAPAT_FOOTER_PREFIX}
      dense
      theme={HYDRO_SIGNAL_FRAME_THEME}
    >
      <div className="mb-[16px] flex items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Categorías de referencias"
          className="inline-flex rounded-[4px] border border-[#BDC9C5] bg-white p-1"
        >
          {(
            [
              { id: 'referentes', label: 'Análisis estructural (7)' },
              { id: 'introduccion', label: 'Manuscrito · Introducción' },
              { id: 'metodologia', label: 'Manuscrito · Metodología' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={tab === item.id}
              onClick={() => setTab(item.id)}
              className={`cursor-pointer rounded-[3px] px-3.5 py-1.5 font-mono text-[13px] font-semibold ${
                tab === item.id
                  ? 'bg-[#102D38] text-[#F5F4EF]'
                  : 'text-[#52656A] hover:text-[#102D38]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <span className="text-[14px] text-[#52656A]">
          Bibliografía de análisis estructural separada de las 21 referencias
          únicas del artículo.
        </span>
      </div>

      <div className="grid grid-cols-2 gap-x-[28px] gap-y-[12px]">
        {items.map((ref) => (
          <article
            key={`${tab}-${ref.code}-${ref.citation}`}
            className="flex items-start justify-between gap-4 border-b border-[#BDC9C5] pb-[10px]"
          >
            <div className="min-w-0">
              <div className="flex items-baseline gap-2.5">
                <span className="shrink-0 font-mono text-[13px] font-bold text-[#007D83]">
                  {ref.code}
                </span>
                <b className="text-[18px] font-semibold text-[#102D38]">
                  {ref.citation}
                </b>
              </div>
              <p className="mt-0.5 mb-0 text-[15px] leading-[1.32] text-[#52656A]">
                {ref.source}
              </p>
              {ref.url && (
                <a
                  href={ref.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-1.5 font-mono text-[13px] text-[#007D83] underline underline-offset-2 hover:text-[#102D38]"
                >
                  <span>{ref.urlLabel ?? ref.url}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </SlideFrame>
  )
}
