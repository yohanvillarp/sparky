import { ExternalLink } from 'lucide-react'
import { useState } from 'react'
import reporteIotExtracto from '@/shared/assets/exposiciones/02-emapat-paper/reporte-iot-extracto.png'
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
   SLIDE 10 — AUDITORÍA DE LOS DATOS DISPONIBLES (122 vs 10 + 3 ESTADOS)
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

type AuditTab = 'datos' | 'inconsistencias' | 'alcance'

export function Slide10DataAudit({ onZoom }: SlideRenderContext) {
  const [tab, setTab] = useState<AuditTab>('datos')

  return (
    <SlideFrame
      slideNumber={10}
      totalSlides={EMAPAT_TOTAL_SLIDES}
      section="Metodología / Trazabilidad documental"
      brand={EMAPAT_BRAND}
      title="Auditoría de los datos disponibles"
      footerLeft="Tesis, pp. 18–19 y 54–57; anexo 3, páginas 87–92 del PDF; auditoría M3."
      footerRightPrefix={EMAPAT_FOOTER_PREFIX}
      dense
      theme={HYDRO_SIGNAL_FRAME_THEME}
    >
      {/* Cabecera con tesis + selector de 3 estados */}
      <div className="mb-[14px] flex items-center justify-between gap-4">
        <p className="m-0 text-[19px] leading-[1.3] text-[#52656A]">
          La auditoría identificó dos conjuntos documentales cuya
          correspondencia no está verificada.
        </p>

        <div
          role="tablist"
          aria-label="Vistas de auditoría de datos"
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
              className={`cursor-pointer rounded-[3px] px-3.5 py-1.5 font-mono text-[13px] font-semibold transition-colors ${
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

      {/* Contenido principal según pestaña + evidencias documentales ampliables a la derecha */}
      <div className="grid min-h-0 flex-1 grid-cols-[1.45fr_0.75fr] items-stretch gap-[22px]">
        <div className="flex min-h-0 flex-col justify-between">
          {tab === 'datos' && (
            <div className="grid flex-1 grid-cols-[1.25fr_0.85fr] gap-[18px]">
              {/* Conjunto A */}
              <div className="flex flex-col justify-between rounded-[6px] border border-[#BDC9C5] bg-white p-[20px]">
                <div>
                  <span className="font-mono text-[12px] font-bold tracking-[1.2px] text-[#007D83] uppercase">
                    Conjunto A
                  </span>
                  <div className="mt-1 flex items-baseline gap-3">
                    <b className="font-mono text-[76px] leading-none font-semibold text-[#102D38] tabular-nums">
                      <AnimatedCounter value={122} />
                    </b>
                    <div>
                      <b className="block text-[20px] leading-[1.2] text-[#26333D]">
                        Filas visibles del reporte IoT
                      </b>
                      <span className="text-[14px] text-[#52656A]">
                        Fecha, hora, litros y m³
                      </span>
                    </div>
                  </div>
                </div>

                {/* Gráfico nativo SVG: distribución por fecha (15–24 abril 2025) */}
                <div className="mt-[14px] border-t border-[#BDC9C5] pt-[12px]">
                  <span className="mb-2 block font-mono text-[12px] text-[#52656A]">
                    Registros por fecha · abril de 2025
                  </span>
                  <svg
                    viewBox="0 0 420 118"
                    className="h-[115px] w-full"
                    role="img"
                    aria-label="Distribución por fecha de las 122 filas del 15 al 24 de abril de 2025"
                  >
                    {REGISTROS_POR_FECHA.map((item, idx) => {
                      const barW = 28
                      const gap = 13
                      const x = 10 + idx * (barW + gap)
                      const h = Math.round((item.registros / MAX_REGISTROS) * 74)
                      const y = 92 - h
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
                            y={y - 4}
                            textAnchor="middle"
                            fontSize="11"
                            fontFamily="IBM Plex Mono, monospace"
                            fill="#26333D"
                          >
                            {item.registros}
                          </text>
                          <text
                            x={x + barW / 2}
                            y={110}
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
              </div>

              {/* Conjunto B */}
              <div className="flex flex-col justify-between rounded-[6px] border border-[#BDC9C5] bg-white p-[20px]">
                <div>
                  <span className="font-mono text-[12px] font-bold tracking-[1.2px] text-[#354257] uppercase">
                    Conjunto B
                  </span>
                  <b className="mt-1 block font-mono text-[76px] leading-none font-semibold text-[#007D83] tabular-nums">
                    <AnimatedCounter value={10} />
                  </b>
                  <b className="mt-2 block text-[20px] leading-[1.25] text-[#26333D]">
                    Pares de lecturas comparativas
                  </b>
                  <p className="mt-1 mb-0 text-[15px] leading-[1.4] text-[#52656A]">
                    Medidor convencional e IoT. Diez pares consignados por fecha
                    (Tabla 26).
                  </p>
                </div>

                <div className="mt-[14px] space-y-1.5 border-t border-[#BDC9C5] pt-[12px] font-mono text-[13px] text-[#52656A]">
                  <div>· 172 registros declarados en la tesis</div>
                  <div>· 72 × 10 días = 720 registros</div>
                  <div>· Intervalos de transmisión contradictorios</div>
                </div>
              </div>
            </div>
          )}

          {tab === 'inconsistencias' && (
            <div className="flex flex-1 flex-col justify-between rounded-[6px] border border-[#BDC9C5] bg-white p-[20px]">
              <table className="w-full border-collapse text-left text-[17px]">
                <thead>
                  <tr className="border-b-2 border-[#102D38] font-mono text-[13px] text-[#52656A] uppercase">
                    <th className="py-2 pr-4">Aspecto</th>
                    <th className="py-2">Información documentada</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#BDC9C5]">
                  {[
                    ['Total declarado', '172 registros'],
                    [
                      'Total aritmético',
                      '72 registros diarios × 10 días = 720',
                    ],
                    ['Total visible', '122 filas del reporte'],
                    [
                      'Frecuencia',
                      'Dos horas en metodología; cinco minutos en pruebas',
                    ],
                    ['Vinculación de datos', 'No corroborada'],
                  ].map(([aspect, info]) => (
                    <tr key={aspect}>
                      <td className="py-2.5 pr-4 font-semibold text-[#102D38]">
                        {aspect}
                      </td>
                      <td className="py-2.5 text-[#26333D]">{info}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-3 mb-0 border-l-[4px] border-[#C58A48] bg-[#F1E4D4] px-3.5 py-2 text-[16px] font-medium text-[#8A4C1D]">
                «No se asumió que el reporte visible contuviera la totalidad de
                los registros».
              </p>
            </div>
          )}

          {tab === 'alcance' && (
            <div className="flex flex-1 flex-col justify-center gap-3 rounded-[6px] border border-[#BDC9C5] bg-white p-[24px]">
              <span className="font-mono text-[13px] font-bold tracking-[1.2px] text-[#007D83] uppercase">
                Alcance analítico delimitado
              </span>
              <ul className="m-0 list-none space-y-3 p-0 text-[19px] leading-[1.35] text-[#26333D]">
                <li className="border-l-[4px] border-[#007D83] pl-4">
                  <b>Conjunto A:</b> recuento de filas e intervalos entre
                  registros.
                </li>
                <li className="border-l-[4px] border-[#007D83] pl-4">
                  <b>Conjunto B:</b> media, dispersión y diferencias de
                  lecturas.
                </li>
                <li className="border-l-[4px] border-[#C58A48] bg-[#F1E4D4]/60 py-1.5 pl-4 text-[#8A4C1D]">
                  Los intervalos observados no representan latencia.
                </li>
                <li className="border-l-[4px] border-[#C58A48] bg-[#F1E4D4]/60 py-1.5 pl-4 text-[#8A4C1D]">
                  Las diferencias no demuestran exactitud metrológica.
                </li>
              </ul>
            </div>
          )}

          {/* Franja inferior de advertencia */}
          <div className="mt-[12px] rounded-[4px] border-l-[5px] border-[#C58A48] bg-[#F1E4D4] px-[18px] py-[10px] text-[17px] font-semibold text-[#8A4C1D]">
            Correspondencia entre conjuntos pendiente de verificación.
          </div>
        </div>

        {/* Columna derecha: 2 evidencias documentales ampliables */}
        <div className="flex flex-col justify-between gap-[12px]">
          <ZoomableFigure
            src={reporteIotExtracto}
            alt="Ver reporte IoT (extracto del anexo 3)"
            caption="Ver reporte IoT · Anexo 3"
            onZoom={onZoom}
            maxHeightClass="max-h-[168px]"
          />
          <ZoomableFigure
            src={tabla26Pares}
            alt="Ver tabla comparativa (Tabla 26, p. 56)"
            caption="Ver tabla comparativa · Tabla 26"
            onZoom={onZoom}
            maxHeightClass="max-h-[168px]"
          />
        </div>
      </div>
    </SlideFrame>
  )
}

/* ==========================================================================
   SLIDE 11 — OBJETIVOS Y PROCEDIMIENTOS DE EVALUACIÓN
   ========================================================================== */
interface ObjectiveRow {
  id: '01' | '02' | '03'
  objective: string
  procedure: string
  evidence: string
  subsections: string
  detail: string
  limit?: string
}

const OBJECTIVE_ROWS: ObjectiveRow[] = [
  {
    id: '01',
    objective: '01. Desarrollar la aplicación web IoT',
    procedure: 'Arquitectura y Scrum-XP',
    evidence: 'Componentes y funcionalidades',
    subsections: 'Subsecciones 2.2, 2.3 y 2.4',
    detail: 'Materiales, arquitectura y desarrollo.',
  },
  {
    id: '02',
    objective: '02. Implementar LoRaWAN',
    procedure: 'Adquisición y transmisión',
    evidence: 'Pruebas de comunicación reportadas',
    subsections: 'Subsecciones 2.3, 2.5 y 2.6',
    detail: 'Comunicación, adquisición y pruebas reportadas.',
    limit:
      'Límite: sin registros suficientes para reconstruir la latencia independientemente.',
  },
  {
    id: '03',
    objective: '03. Comparar mediciones',
    procedure: 'Análisis descriptivo',
    evidence: 'Diez pares de lecturas',
    subsections: 'Subsecciones 2.5, 2.6 y 2.7',
    detail: 'Diez pares de lecturas y comparación descriptiva.',
    limit: 'Límite: emparejamiento temporal y calibración no corroborados.',
  },
]

export function Slide11ObjectivesMatrix({
  goToSlide,
  onZoom,
}: SlideRenderContext) {
  const [selectedId, setSelectedId] = useState<ObjectiveRow['id'] | null>(null)
  const [showEquations, setShowEquations] = useState(false)
  const active = selectedId
    ? OBJECTIVE_ROWS.find((r) => r.id === selectedId) ?? null
    : null

  return (
    <SlideFrame
      slideNumber={11}
      totalSlides={EMAPAT_TOTAL_SLIDES}
      section="Metodología / Coherencia científica"
      brand={EMAPAT_BRAND}
      title="Objetivos y procedimientos de evaluación"
      footerLeft="Introducción definitiva, P7; Materiales y métodos, subsecciones 2.2–2.7; NIST (s. f.); JCGM (2012)."
      footerRightPrefix={EMAPAT_FOOTER_PREFIX}
      dense
      theme={HYDRO_SIGNAL_FRAME_THEME}
    >
      <p className="mt-0 mb-[14px] text-[20px] leading-[1.3] text-[#52656A]">
        Cada objetivo de la introducción tiene una respuesta metodológica
        explícita.
      </p>

      {/* Matriz de 3 conexiones horizontales */}
      <div className="mb-[14px] rounded-[6px] border border-[#BDC9C5] bg-white px-[20px] py-[12px]">
        <div className="grid grid-cols-[1.2fr_1fr_1.1fr] gap-4 border-b border-[#BDC9C5] pb-2 font-mono text-[12px] font-bold tracking-[1.2px] text-[#52656A] uppercase">
          <span>Objetivo</span>
          <span>Procedimiento</span>
          <span>Evidencia</span>
        </div>

        <div className="divide-y divide-[#BDC9C5]">
          {OBJECTIVE_ROWS.map((row) => {
            const isSelected = selectedId === row.id
            return (
              <button
                key={row.id}
                type="button"
                onClick={() => setSelectedId(isSelected ? null : row.id)}
                className={`grid w-full cursor-pointer grid-cols-[1.2fr_1fr_1.1fr] items-center gap-4 px-2 py-[14px] text-left transition-colors ${
                  isSelected
                    ? 'bg-[#DDE9E7] text-[#102D38]'
                    : 'hover:bg-[#F5F4EF]'
                }`}
              >
                <span className="text-[19px] font-semibold text-[#102D38]">
                  {row.objective}
                </span>
                <span className="text-[18px] font-medium text-[#007D83]">
                  → {row.procedure}
                </span>
                <span className="text-[18px] text-[#26333D]">
                  → {row.evidence}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Detalle dinámico del objetivo seleccionado + indicadores estadísticos / tabla original */}
      <div className="grid min-h-0 flex-1 grid-cols-[1.4fr_0.6fr] items-stretch gap-[20px]">
        <div className="flex flex-col justify-between gap-[12px]">
          {active && (
            <div className="flex items-center justify-between gap-4 rounded-[4px] border-l-[4px] border-[#007D83] bg-[#102D38] px-[18px] py-[12px] text-[#F5F4EF]">
              <div className="min-w-0">
                <span className="font-mono text-[12px] font-bold text-[#74B8BC] uppercase">
                  Objetivo {active.id} · {active.subsections}
                </span>
                <p className="m-0 mt-0.5 text-[16px] text-[#F5F4EF]">
                  {active.detail}{' '}
                  {active.limit && (
                    <span className="text-[#F1E4D4]">{active.limit}</span>
                  )}
                </p>
              </div>
              {active.id === '01' && (
                <button
                  type="button"
                  onClick={() => goToSlide(7)}
                  className="shrink-0 cursor-pointer rounded-[4px] border border-[#74B8BC] bg-[#007D83] px-3.5 py-1.5 font-mono text-[13px] font-semibold text-[#F5F4EF] hover:bg-[#00686d]"
                >
                  Ver arquitectura →
                </button>
              )}
              {active.id === '03' && (
                <button
                  type="button"
                  onClick={() =>
                    onZoom({
                      src: tabla26Pares,
                      alt: 'Tabla 26. Comparación de valores de medición de consumo de agua',
                      caption:
                        'Diez pares de lecturas publicados en la tesis, p. 56.',
                    })
                  }
                  className="shrink-0 cursor-pointer rounded-[4px] border border-[#74B8BC] bg-[#007D83] px-3.5 py-1.5 font-mono text-[13px] font-semibold text-[#F5F4EF] hover:bg-[#00686d]"
                >
                  Ver tabla original ↗
                </button>
              )}
            </div>
          )}

          {/* Indicadores estadísticos + expresiones desplegables */}
          <div className="flex flex-1 flex-col justify-between rounded-[6px] border border-[#BDC9C5] bg-white px-[20px] py-[14px]">
            <div className="flex items-center justify-between gap-4">
              <div className="grid flex-1 grid-cols-4 gap-4">
                {[
                  { sym: 'x̄', label: 'Media' },
                  { sym: 's', label: 'Dispersión' },
                  { sym: 'dᵢ', label: 'Diferencias' },
                  { sym: 'd̄', label: 'Diferencia media' },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="border-l-[3px] border-[#007D83] pl-3"
                  >
                    <b className="block font-mono text-[26px] leading-none text-[#102D38]">
                      {stat.sym}
                    </b>
                    <span className="mt-1 block text-[14px] text-[#52656A]">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setShowEquations((prev) => !prev)}
                className="shrink-0 cursor-pointer rounded-[4px] border border-[#007D83] bg-[#DDE9E7] px-3.5 py-2 font-mono text-[13px] font-semibold text-[#102D38] hover:bg-[#cde0dd]"
              >
                {showEquations
                  ? 'Ocultar expresiones'
                  : 'Expresiones estadísticas'}
              </button>
            </div>

            {showEquations ? (
              <div className="mt-[12px] border-t border-[#BDC9C5] pt-[10px]">
                <div className="grid grid-cols-2 gap-x-6 gap-y-2 font-mono text-[15px] text-[#102D38]">
                  <div>x̄ = ( Σ xᵢ ) / n</div>
                  <div>s = √[ Σ (xᵢ − x̄)² / (n − 1) ]</div>
                  <div>dᵢ = V_IoT,i − V_conv,i</div>
                  <div>d̄ = ( Σ dᵢ ) / n</div>
                </div>
                <p className="mt-2 mb-0 text-[13px] text-[#52656A]">
                  «n = 10 pares publicados. Los recálculos se efectuaron durante
                  la conversión de la tesis en artículo».
                </p>
              </div>
            ) : (
              <p className="mt-[10px] mb-0 border-t border-[#BDC9C5] pt-[10px] text-[15px] text-[#8A4C1D]">
                <b>Anotación:</b> comparación descriptiva; sin afirmación de
                equivalencia ni superioridad metrológica.
              </p>
            )}
          </div>
        </div>

        {/* Miniatura documental de Tabla 26 ampliable */}
        <ZoomableFigure
          src={tabla26Pares}
          alt="Tabla 26 · Diez pares de lecturas publicados (p. 56)"
          caption="Tabla 26 · Diez pares de lecturas"
          onZoom={onZoom}
          maxHeightClass="max-h-[170px]"
        />
      </div>
    </SlideFrame>
  )
}

/* ==========================================================================
   SLIDE 12 — DOS SECCIONES CIENTÍFICAS TERMINADAS (FONDO OSCURO)
   ========================================================================== */
export function Slide12FinishedSections() {
  const [detailMode, setDetailMode] = useState<'intro' | 'method' | null>(null)

  return (
    <SlideFrame
      slideNumber={12}
      totalSlides={EMAPAT_TOTAL_SLIDES}
      section="Cierre / Producto académico"
      brand={EMAPAT_BRAND}
      title="Dos secciones científicas terminadas"
      footerLeft="Versiones definitivas de introducción y metodología, pasos 10 y M7."
      footerRightPrefix={EMAPAT_FOOTER_PREFIX}
      variant="dark"
      dense
      theme={HYDRO_SIGNAL_FRAME_THEME}
    >
      <div className="grid min-h-0 flex-1 grid-cols-[1fr_1px_1fr] items-stretch gap-[36px]">
        {/* Columna izquierda: 01 / INTRODUCCIÓN */}
        <button
          type="button"
          onClick={() =>
            setDetailMode(detailMode === 'intro' ? null : 'intro')
          }
          className={`flex cursor-pointer flex-col justify-between rounded-[6px] border p-[24px] text-left transition-colors ${
            detailMode === 'intro'
              ? 'border-[#74B8BC] bg-[#143744]'
              : 'border-[#42616A] bg-[#0B222B]/70 hover:border-[#74B8BC]'
          }`}
        >
          <div>
            <span className="font-mono text-[14px] font-bold tracking-[1.4px] text-[#74B8BC] uppercase">
              01 / Introducción
            </span>
            <div className="mt-2 flex items-baseline gap-3">
              <b className="font-mono text-[88px] leading-none font-semibold text-[#F5F4EF] tabular-nums">
                <AnimatedCounter value={938} />
              </b>
              <span className="text-[22px] text-[#B9D4D5]">palabras</span>
            </div>
          </div>

          <div className="mt-[22px] grid grid-cols-3 gap-4 border-t border-[#42616A] pt-[18px] font-mono">
            <div>
              <b className="block text-[32px] leading-none text-[#74B8BC]">
                07
              </b>
              <span className="mt-1 block font-sans text-[14px] text-[#B9D4D5]">
                Párrafos
              </span>
            </div>
            <div>
              <b className="block text-[32px] leading-none text-[#74B8BC]">
                08
              </b>
              <span className="mt-1 block font-sans text-[14px] text-[#B9D4D5]">
                Bloques argumentativos
              </span>
            </div>
            <div>
              <b className="block text-[32px] leading-none text-[#74B8BC]">
                14
              </b>
              <span className="mt-1 block font-sans text-[14px] text-[#B9D4D5]">
                Referencias
              </span>
            </div>
          </div>

          {detailMode === 'intro' && (
            <div className="mt-[14px] rounded-[4px] bg-[#102D38] px-3.5 py-2 font-mono text-[13px] text-[#F5F4EF]">
              Detalle completo: 18 grupos de citas · 23 menciones bibliográficas
            </div>
          )}
        </button>

        <div aria-hidden="true" className="bg-[#42616A]" />

        {/* Columna derecha: 02 / MATERIALES Y MÉTODOS */}
        <button
          type="button"
          onClick={() =>
            setDetailMode(detailMode === 'method' ? null : 'method')
          }
          className={`flex cursor-pointer flex-col justify-between rounded-[6px] border p-[24px] text-left transition-colors ${
            detailMode === 'method'
              ? 'border-[#74B8BC] bg-[#143744]'
              : 'border-[#42616A] bg-[#0B222B]/70 hover:border-[#74B8BC]'
          }`}
        >
          <div>
            <span className="font-mono text-[14px] font-bold tracking-[1.4px] text-[#74B8BC] uppercase">
              02 / Materiales y métodos
            </span>
            <div className="mt-2 flex items-baseline gap-3">
              <b className="font-mono text-[88px] leading-none font-semibold text-[#F5F4EF] tabular-nums">
                <AnimatedCounter value={1366} />
              </b>
              <span className="text-[22px] text-[#B9D4D5]">palabras</span>
            </div>
          </div>

          <div className="mt-[22px] grid grid-cols-4 gap-3 border-t border-[#42616A] pt-[18px] font-mono">
            <div>
              <b className="block text-[30px] leading-none text-[#74B8BC]">
                07
              </b>
              <span className="mt-1 block font-sans text-[13px] text-[#B9D4D5]">
                Subsecciones
              </span>
            </div>
            <div>
              <b className="block text-[30px] leading-none text-[#74B8BC]">
                08
              </b>
              <span className="mt-1 block font-sans text-[13px] text-[#B9D4D5]">
                Bloques
              </span>
            </div>
            <div>
              <b className="block text-[30px] leading-none text-[#74B8BC]">
                08
              </b>
              <span className="mt-1 block font-sans text-[13px] text-[#B9D4D5]">
                Referencias
              </span>
            </div>
            <div>
              <b className="block text-[30px] leading-none text-[#C58A48]">
                02+02
              </b>
              <span className="mt-1 block font-sans text-[13px] text-[#B9D4D5]">
                Figuras y tablas
              </span>
            </div>
          </div>

          {detailMode === 'method' && (
            <div className="mt-[14px] rounded-[4px] bg-[#102D38] px-3.5 py-2 font-mono text-[13px] text-[#F5F4EF]">
              Detalle completo: 14 párrafos principales · 4 ecuaciones · 2 figuras · 2 tablas
            </div>
          )}
        </button>
      </div>

      {/* Cierre y nota permanente */}
      <div className="mt-[18px] flex items-center justify-between gap-6 border-t border-[#42616A] pt-[16px]">
        <div>
          <p
            style={{ fontFamily: HYDRO_SIGNAL_FRAME_THEME.fontDisplay }}
            className="m-0 text-[24px] font-semibold text-[#F5F4EF]"
          >
            De la estructura científica a una redacción metodológicamente
            defendible.
          </p>
          <span className="mt-1 block font-mono text-[14px] text-[#74B8BC]">
            APA 7.ª edición · 17 etapas de elaboración
          </span>
        </div>

        <p className="m-0 max-w-[520px] rounded-[4px] border-l-[4px] border-[#C58A48] bg-[#143744] px-4 py-2 text-[14px] leading-[1.38] text-[#F1E4D4]">
          Secciones terminadas para la entrega académica; verificación
          documental pendiente en algunas pruebas.
        </p>
      </div>
    </SlideFrame>
  )
}

/* ==========================================================================
   SLIDE 13 — REFERENCIAS CIENTÍFICAS Y DOCUMENTALES (3 PESTAÑAS, SIN ANIMACIÓN)
   ========================================================================== */
interface ReferenceEntry {
  code: string
  citation: string
  source: string
  doi?: string
}

const REFERENCES_BY_TAB: Record<
  'referentes' | 'introduccion' | 'metodologia',
  ReferenceEntry[]
> = {
  referentes: [
    {
      code: 'D1',
      citation: 'Sykes et al. (2025)',
      source: 'Applications in Plant Sciences',
      doi: '10.1002/aps3.70010',
    },
    {
      code: 'D2',
      citation: 'Herrera-Arroyo et al. (2025)',
      source: 'Applied System Innovation',
      doi: '10.3390/asi8040110',
    },
    {
      code: 'D3',
      citation: 'Aranda Barrera y Ponce (2025)',
      source: 'Horticulturae',
      doi: '10.3390/horticulturae11111306',
    },
    {
      code: 'A1',
      citation: 'Axiotidis et al. (2025)',
      source: 'Discover Applied Sciences',
      doi: '10.1007/s42452-024-06384-1',
    },
    {
      code: 'A2',
      citation: 'Torres-Gutierrez et al. (2026)',
      source: 'Technologies',
      doi: '10.3390/technologies14020135',
    },
    {
      code: 'A3',
      citation: 'Mamede et al. (2023)',
      source: 'Sensors',
      doi: '10.3390/s23094493',
    },
    {
      code: 'A4',
      citation: 'Jamadarkhani et al. (2025)',
      source: 'Frontiers in Water',
      doi: '10.3389/frwa.2025.1586916',
    },
  ],
  introduccion: [
    {
      code: 'Tesis',
      citation: 'Bonifacio Fernández y Quispe Alvaro (2025)',
      source:
        'Tesis original sobre medición inteligente del agua mediante IoT en EMAPAT (94 pp.).',
    },
    {
      code: 'Inst.',
      citation: 'EPS EMAPAT S.A. (2023)',
      source:
        'Indicadores institucionales: 24 566 conexiones de agua potable y 97,39 % de micromedición.',
    },
    {
      code: 'A1',
      citation: 'Axiotidis et al. (2025)',
      source: 'Discover Applied Sciences',
      doi: '10.1007/s42452-024-06384-1',
    },
    {
      code: 'A2',
      citation: 'Torres-Gutierrez et al. (2026)',
      source: 'Technologies',
      doi: '10.3390/technologies14020135',
    },
    {
      code: 'A3',
      citation: 'Mamede et al. (2023)',
      source: 'Sensors',
      doi: '10.3390/s23094493',
    },
    {
      code: 'A4',
      citation: 'Jamadarkhani et al. (2025)',
      source: 'Frontiers in Water',
      doi: '10.3389/frwa.2025.1586916',
    },
  ],
  metodologia: [
    {
      code: 'Tesis',
      citation: 'Bonifacio Fernández y Quispe Alvaro (2025)',
      source:
        'Tesis base, pp. 18–43, 54–57 y anexos 3 y 4 (arquitectura, Scrum-XP, reporte IoT y Tabla 26).',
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
      citation: 'NIST (s. f.)',
      source: 'Engineering Statistics Handbook — medidas descriptivas.',
    },
    {
      code: 'Metrol.',
      citation: 'JCGM (2012)',
      source:
        'Vocabulario Internacional de Metrología (VIM) — límites de equivalencia metrológica.',
    },
  ],
}

export function Slide13References() {
  const [tab, setTab] = useState<'referentes' | 'introduccion' | 'metodologia'>(
    'referentes',
  )
  const items = REFERENCES_BY_TAB[tab]

  return (
    <SlideFrame
      slideNumber={13}
      totalSlides={EMAPAT_TOTAL_SLIDES}
      section="Cierre / Fuentes"
      brand={EMAPAT_BRAND}
      title="Referencias científicas y documentales"
      footerLeft="Selección de fuentes utilizadas durante las etapas I1–I10 y M1–M7."
      footerRightPrefix={EMAPAT_FOOTER_PREFIX}
      dense
      theme={HYDRO_SIGNAL_FRAME_THEME}
    >
      <div className="mb-[18px] flex items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Categorías de referencias"
          className="inline-flex rounded-[4px] border border-[#BDC9C5] bg-white p-1"
        >
          {(
            [
              { id: 'referentes', label: 'Referentes estructurales' },
              { id: 'introduccion', label: 'Introducción' },
              { id: 'metodologia', label: 'Metodología' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={tab === item.id}
              onClick={() => setTab(item.id)}
              className={`cursor-pointer rounded-[3px] px-4 py-1.5 font-mono text-[14px] font-semibold ${
                tab === item.id
                  ? 'bg-[#102D38] text-[#F5F4EF]'
                  : 'text-[#52656A] hover:text-[#102D38]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <span className="text-[15px] text-[#52656A]">
          Selección bibliográfica abreviada para proyección. Referencias
          completas en los manuscritos APA 7.
        </span>
      </div>

      <div className="grid grid-cols-2 gap-x-[28px] gap-y-[14px]">
        {items.map((ref) => (
          <article
            key={`${tab}-${ref.code}-${ref.citation}`}
            className="flex items-start justify-between gap-4 border-b border-[#BDC9C5] pb-[12px]"
          >
            <div className="min-w-0">
              <div className="flex items-baseline gap-2.5">
                <span className="shrink-0 font-mono text-[14px] font-bold text-[#007D83]">
                  {ref.code}
                </span>
                <b className="text-[19px] font-semibold text-[#102D38]">
                  {ref.citation}
                </b>
              </div>
              <p className="mt-1 mb-0 text-[16px] leading-[1.35] text-[#52656A]">
                {ref.source}
              </p>
              {ref.doi && (
                <a
                  href={`https://doi.org/${ref.doi}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1.5 inline-flex items-center gap-1.5 font-mono text-[14px] text-[#007D83] underline underline-offset-2 hover:text-[#102D38]"
                >
                  <span>https://doi.org/{ref.doi}</span>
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
