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
   SLIDE 10 — DESARROLLO DE SOFTWARE Y DISEÑO DE INVESTIGACIÓN (2.4 vs 2.1)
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
    detail: 'Despliegue de la aplicación web mediante Vercel.',
  },
] as const

type Slide10DetailId =
  | (typeof SCRUM_SEQUENCE)[number]['id']
  | 'diseno'
  | 'pruebas'

const EXTRA_DETAILS: Record<
  'diseno' | 'pruebas',
  { title: string; text: string }
> = {
  diseno: {
    title: 'Diseño de investigación (2.1)',
    text: 'Aplicada: orientada a una necesidad operativa concreta. Cuantitativa: registros electrónicos de volumen y pares fechados. Descriptiva comparativa: describe la solución y contrasta lecturas sin inferencias causales.',
  },
  pruebas: {
    title: 'Pruebas no acreditadas',
    text: 'Aunque en el planteamiento original se mencionaron pruebas de carga o estrés, no se documentaron protocolos ni evidencias replicables; por ello no se reportan como ejecutadas en el artículo.',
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
      title="Desarrollo de software y diseño de investigación"
      footerLeft="ARTICULO_VIGENTE_EMAPAT.docx, 2.1 y 2.4; Beck (1999); Schwaber y Sutherland (2020). En el Word vigente no existe figura de Scrum-XP."
      footerRightPrefix={EMAPAT_FOOTER_PREFIX}
      dense
      theme={HYDRO_SIGNAL_FRAME_THEME}
    >
      <p className="mt-0 mb-[14px] text-[19px] leading-[1.3] text-[#52656A]">
        Separamos la metodología ágil de construcción del software del diseño
        científico del estudio porque cumplen funciones distintas.
      </p>

      {/* Composición 58 / 42 con divisor vertical */}
      <div className="grid min-h-0 flex-1 grid-cols-[1.38fr_1px_1fr] items-stretch gap-[24px]">
        {/* Izquierda: 2.4 Desarrollo e implementación de la aplicación web */}
        <div className="flex flex-col justify-between rounded-[6px] border border-[#BDC9C5] bg-white p-[20px]">
          <div>
            <div className="mb-[14px] flex items-baseline justify-between gap-2">
              <div>
                <span className="block font-mono text-[12px] font-bold tracking-[1.1px] text-[#007D83] uppercase">
                  2.4 Desarrollo e implementación de la aplicación web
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

            <div className="mt-2.5 flex items-center gap-2 px-2">
              <div className="h-[10px] flex-1 rounded-b-[4px] border-x border-b border-dashed border-[#74B8BC]" />
              <span className="font-mono text-[11px] text-[#52656A]">
                Ciclo de construcción del software (no diseño de evaluación)
              </span>
            </div>
          </div>

          <div className="mt-[14px] grid grid-cols-[1fr_205px] items-center gap-4 border-t border-[#BDC9C5] pt-[12px]">
            <p className="m-0 text-[16px] font-semibold text-[#102D38]">
              Proceso de desarrollo del software ≠ diseño de evaluación
              científica
            </p>
            <ZoomableFigure
              src={scrumXpOriginal}
              alt="Modelo híbrido Scrum-XP en la tesis (evidencia de procedencia; no es figura del Word vigente)."
              caption="Procedencia en tesis (opcional)"
              onZoom={onZoom}
              maxHeightClass="max-h-[92px]"
            />
          </div>
        </div>

        <div aria-hidden="true" className="bg-[#BDC9C5]" />

        {/* Derecha: 2.1 Área y diseño del estudio */}
        <aside className="flex flex-col justify-between rounded-[6px] bg-[#102D38] p-[24px] text-[#F5F4EF]">
          <div>
            <span className="block font-mono text-[12px] font-bold tracking-[1.2px] text-[#74B8BC] uppercase">
              2.1 Área y diseño del estudio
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
              Una conexión domiciliaria · Puerto Maldonado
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
              Pruebas no acreditadas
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
            ampliar la distinción editorial entre 2.1 y 2.4.
          </p>
        )}
      </div>
    </SlideFrame>
  )
}

/* ==========================================================================
   SLIDE 11 — QUÉ PERMITÍAN DESCRIBIR LOS DATOS (A 122 + B 10 SIN FUSIÓN)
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
      title="Qué permitían describir los datos"
      footerLeft="ARTICULO_VIGENTE_EMAPAT.docx, Tabla 2 y 2.5–2.7; recuentos de registros sin identificadores (15–24 de abril de 2025)."
      footerRightPrefix={EMAPAT_FOOTER_PREFIX}
      dense
      theme={HYDRO_SIGNAL_FRAME_THEME}
    >
      {/* Cabecera: mensaje clave + 3 pestañas */}
      <div className="mb-[12px] flex items-center justify-between gap-4">
        <p className="m-0 text-[18px] leading-[1.3] text-[#52656A]">
          Los conjuntos documentales disponibles se mantienen separados y
          delimitan el alcance descriptivo del análisis.
        </p>

        <div
          role="tablist"
          aria-label="Vistas de evidencia documental"
          className="inline-flex shrink-0 rounded-[4px] border border-[#BDC9C5] bg-white p-1"
        >
          {(
            [
              { id: 'datos', label: 'Datos disponibles' },
              { id: 'inconsistencias', label: 'Discordancias' },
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

      {/* Cifras A y B siempre visibles */}
      <div className="mb-[12px] grid grid-cols-2 gap-[18px]">
        <div className="flex items-center justify-between rounded-[6px] border border-[#BDC9C5] bg-white px-[20px] py-[10px]">
          <div className="flex items-baseline gap-4">
            <b className="font-mono text-[54px] leading-none font-semibold text-[#102D38] tabular-nums">
              <AnimatedCounter value={122} />
            </b>
            <div>
              <span className="block font-mono text-[12px] font-bold text-[#007D83] uppercase">
                A · Registros visibles del reporte IoT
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
                B · Pares de la ficha comparativa
              </span>
              <span className="text-[14px] text-[#52656A]">
                Indicaciones convencional e IoT en m³ (sin hora registrada)
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Área de detalle + 2 evidencias ampliables */}
      <div className="grid min-h-0 flex-1 grid-cols-[1.45fr_0.55fr] items-stretch gap-[18px]">
        <div className="flex min-h-0 flex-col justify-between">
          {tab === 'datos' && (
            <div className="grid flex-1 grid-cols-2 gap-[16px]">
              <div className="flex flex-col justify-between rounded-[6px] border border-[#BDC9C5] bg-white p-[16px]">
                <span className="font-mono text-[12px] font-bold text-[#007D83] uppercase">
                  Conjunto A · Recuento visible por fecha (abril 2025)
                </span>
                <svg
                  viewBox="0 0 420 155"
                  className="h-[155px] w-full"
                  role="img"
                  aria-label="Distribución por fecha de las 122 filas visibles del 15 al 24 de abril de 2025"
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
                  Solo recuento documental por fecha; no se grafica exactitud ni
                  error del sensor.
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
                    <th className="py-1.5">Discordancia documental</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#BDC9C5]">
                  {[
                    [
                      'Cantidad declarada vs. aritmética',
                      '172 registros declarados vs. 72 diarios × 10 días = 720',
                    ],
                    ['Cantidad visible', '122 filas accesibles en el reporte IoT'],
                    [
                      'Intervalos reportados',
                      '2 horas en metodología vs. 5 min en envíos de ensayo',
                    ],
                    [
                      'Horas de la ficha comparativa',
                      'No registra marca horaria para cruzar con el reporte IoT',
                    ],
                    [
                      'Configuración del SW3L',
                      'No comprobada en la documentación del estudio original',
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
                Por estas discordancias, no fusionamos A y B ni asumimos una
                frecuencia normal única.
              </p>
            </div>
          )}

          {tab === 'alcance' && (
            <div className="flex flex-1 flex-col justify-center gap-2 rounded-[6px] border border-[#BDC9C5] bg-white p-[18px] text-[15px] leading-[1.35]">
              <div className="border-l-[3px] border-[#007D83] pl-3 text-[#26333D]">
                <b>Conjunto A (122 filas):</b> recuento por fecha e intervalos
                entre marcas del reporte, sin asumir censo completo.
              </div>
              <div className="border-l-[3px] border-[#007D83] pl-3 text-[#26333D]">
                <b>Conjunto B (10 pares):</b> estadística descriptiva y
                diferencia por par dᵢ = V(IoT, i) − V(conv, i) en m³.
              </div>
              <div className="grid grid-cols-2 gap-2 pt-1 font-mono text-[13px] text-[#8A4C1D]">
                <div className="rounded-[4px] bg-[#F1E4D4] px-3 py-1.5">
                  Intervalos entre marcas ≠ latencia LoRaWAN
                </div>
                <div className="rounded-[4px] bg-[#F1E4D4] px-3 py-1.5">
                  Diferencia entre lecturas ≠ exactitud metrológica
                </div>
              </div>
              <p className="m-0 pt-1 text-[13px] text-[#52656A]">
                No se efectuaron pruebas de hipótesis, de equivalencia ni
                inferencias sobre el total de clientes de EMAPAT.
              </p>
            </div>
          )}

          <div className="mt-[10px] rounded-[4px] border-l-[5px] border-[#C58A48] bg-[#F1E4D4] px-[18px] py-[9px] text-[15px] font-semibold text-[#8A4C1D]">
            Los límites de los documentos determinaron qué podíamos escribir ·
            No se fusionaron las series A y B.
          </div>
        </div>

        {/* Evidencias documentales ampliables */}
        <div className="flex flex-col justify-between gap-[10px]">
          <ZoomableFigure
            src={reporteIotExtracto}
            alt="Extracto anónimo del reporte IoT (sin identificadores)."
            caption="Ver reporte IoT (extracto)"
            onZoom={onZoom}
            maxHeightClass="max-h-[120px]"
          />
          <ZoomableFigure
            src={tabla26Pares}
            alt="Diez pares de indicaciones de la ficha comparativa (sin identificadores)."
            caption="Ver ficha de 10 pares"
            onZoom={onZoom}
            maxHeightClass="max-h-[120px]"
          />
        </div>
      </div>
    </SlideFrame>
  )
}

/* ==========================================================================
   SLIDE 12 — QUÉ SE CITA Y QUÉ SE DEJA FUERA DEL MÉTODO (3 PESTAÑAS)
   ========================================================================== */
type EditorialTab = 'citacion' | 'objetivos' | 'plantilla'

const CITATION_RULES = [
  {
    type: 'Procedimiento propio',
    examples: 'Instalación, desarrollo web y comparación de lecturas',
    treatment:
      'Descripción directa de los procedimientos del estudio en el texto metodológico.',
    accent: '#007D83',
  },
  {
    type: 'Método externo o especificación técnica',
    examples: 'XP (Beck, 1999), Scrum (Schwaber y Sutherland, 2020), SW3L (Dragino, s. f.)',
    treatment:
      'Referencia explícita a las fuentes originales pertinentes en APA 7.',
    accent: '#102D38',
  },
  {
    type: 'Origen del trabajo en una tesis',
    examples: 'Tesis de Bonifacio Fernández y Quispe Alvaro (2025)',
    treatment:
      'Reconocimiento de procedencia editorial conforme a los criterios de publicación.',
    accent: '#C58A48',
  },
]

export function Slide12EditorialDecision({
  goToSlide,
  onZoom,
}: SlideRenderContext) {
  const [tab, setTab] = useState<EditorialTab>('citacion')

  return (
    <SlideFrame
      slideNumber={12}
      totalSlides={EMAPAT_TOTAL_SLIDES}
      section="2. Materiales y métodos · Citación y alcance"
      brand={EMAPAT_BRAND}
      title="Criterios de citación y alcance metodológico"
      footerLeft="Criterios aplicados sobre ARTICULO_VIGENTE_EMAPAT.docx y PLANTILLA_ARTICULO_UNAMAD.docx."
      footerRightPrefix={EMAPAT_FOOTER_PREFIX}
      dense
      theme={HYDRO_SIGNAL_FRAME_THEME}
    >
      <div className="mb-[14px] flex items-center justify-between gap-4">
        <p className="m-0 text-[18px] leading-[1.3] text-[#52656A]">
          Materiales y métodos describe directamente las operaciones del estudio
          y cita las fuentes externas y técnicas pertinentes en APA 7.
        </p>

        <div
          role="tablist"
          aria-label="Vistas de citación y formato"
          className="inline-flex shrink-0 rounded-[4px] border border-[#BDC9C5] bg-white p-1"
        >
          {(
            [
              { id: 'citacion', label: 'Citación' },
              { id: 'objetivos', label: 'Coherencia' },
              { id: 'plantilla', label: 'Plantilla UNAMAD' },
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

      {tab === 'citacion' && (
        <div className="flex min-h-0 flex-1 flex-col justify-between gap-[14px]">
          <div className="rounded-[6px] border border-[#BDC9C5] bg-white px-[22px] py-[14px]">
            <div className="grid grid-cols-[290px_330px_1fr] gap-5 border-b-2 border-[#102D38] pb-2 font-mono text-[12px] font-bold tracking-[1px] text-[#52656A] uppercase">
              <span>Tipo de afirmación</span>
              <span>Alcance / ejemplos</span>
              <span>Tratamiento en el artículo vigente</span>
            </div>

            <div className="divide-y divide-[#BDC9C5]">
              {CITATION_RULES.map((rule) => (
                <div
                  key={rule.type}
                  className="grid grid-cols-[290px_330px_1fr] items-center gap-5 py-[16px]"
                >
                  <div
                    style={{ borderLeftColor: rule.accent }}
                    className="border-l-[4px] pl-3"
                  >
                    <b className="text-[18px] leading-snug text-[#102D38]">
                      {rule.type}
                    </b>
                  </div>
                  <span className="text-[15px] leading-[1.35] text-[#52656A]">
                    {rule.examples}
                  </span>
                  <span className="text-[16px] leading-[1.38] font-medium text-[#26333D]">
                    {rule.treatment}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Franja inferior de criterio de alcance */}
          <div className="rounded-[6px] border-l-[5px] border-[#007D83] bg-[#DDE9E7] px-[20px] py-[14px]">
            <b className="block text-[17px] text-[#102D38]">
              Delimitación entre el artículo científico y esta exposición
            </b>
            <p className="mt-1 mb-0 text-[15px] leading-[1.38] text-[#26333D]">
              El manuscrito concentra los procedimientos, instrumentos, datos,
              limitaciones y la <b>Figura 1</b> de arquitectura; la explicación
              de cómo se organizaron las secciones corresponde a esta
              sustentación.
            </p>
          </div>
        </div>
      )}

      {tab === 'objetivos' && (
        <div className="flex min-h-0 flex-1 flex-col justify-between gap-[16px]">
          <div className="rounded-[6px] border border-[#BDC9C5] bg-white px-[22px] py-[14px]">
            <div className="grid grid-cols-[1fr_1.15fr_auto] gap-4 border-b-2 border-[#102D38] pb-2 font-mono text-[13px] font-bold text-[#52656A] uppercase">
              <span>Objetivo en Introducción (P8)</span>
              <span>Respuesta en Materiales y métodos</span>
              <span>Acceso</span>
            </div>

            <div className="divide-y divide-[#BDC9C5]">
              <div className="grid grid-cols-[1fr_1.15fr_auto] items-center gap-4 py-[18px]">
                <b className="text-[19px] text-[#102D38]">
                  Desarrollar la aplicación web IoT
                </b>
                <span className="text-[18px] text-[#007D83]">
                  2.2–2.4 · materiales, Figura 1 (arquitectura) y Scrum-XP
                </span>
                <button
                  type="button"
                  onClick={() => goToSlide(8)}
                  className="cursor-pointer rounded-[4px] border border-[#007D83] bg-[#DDE9E7] px-3 py-1.5 font-mono text-[12px] font-semibold text-[#102D38] hover:bg-[#102D38] hover:text-[#F5F4EF]"
                >
                  Ver Figura 1 →
                </button>
              </div>

              <div className="grid grid-cols-[1fr_1.15fr_auto] items-center gap-4 py-[18px]">
                <b className="text-[19px] text-[#102D38]">
                  Implementar transmisión LoRaWAN
                </b>
                <span className="text-[18px] text-[#007D83]">
                  2.3, 2.5, 2.6.1 · capas, registros y comunicación LoRaWAN
                </span>
                <span className="font-mono text-[12px] text-[#52656A]">
                  Subsec. 2.6.1
                </span>
              </div>

              <div className="grid grid-cols-[1fr_1.15fr_auto] items-center gap-4 py-[18px]">
                <b className="text-[19px] text-[#102D38]">
                  Comparar descriptivamente indicaciones
                </b>
                <span className="text-[18px] text-[#007D83]">
                  2.5, 2.6.2, 2.7 · diez pares y estadística descriptiva
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onZoom({
                      src: tabla26Pares,
                      alt: 'Diez pares de indicaciones de volumen de la ficha comparativa.',
                      caption:
                        'Conjunto B · Diez pares de indicaciones de volumen (m³).',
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
              d<sub>i</sub> = V<sub>IoT,i</sub> − V<sub>conv,i</sub>{' '}
              <span className="ml-2 text-[14px] text-[#52656A]">(1)</span>
            </div>
            <span className="text-[16px] text-[#8A4C1D]">
              n = 10 pares en m³. No equivale a exactitud ni error metrológico.
            </span>
          </div>
        </div>
      )}

      {tab === 'plantilla' && (
        <div className="grid min-h-0 flex-1 grid-cols-2 gap-[20px]">
          <div className="flex flex-col justify-between rounded-[6px] border border-[#BDC9C5] bg-white p-[24px]">
            <div>
              <span className="mb-3 block font-mono text-[13px] font-bold tracking-[1.2px] text-[#007D83] uppercase">
                Estructura del Word vigente (plantilla UNAMAD)
              </span>
              <ul className="m-0 list-none space-y-3 p-0 text-[17px] leading-[1.4] text-[#26333D]">
                <li className="border-l-[3px] border-[#007D83] pl-3.5">
                  1 Introducción: 8 párrafos articulados hasta objetivo y
                  contribución.
                </li>
                <li className="border-l-[3px] border-[#007D83] pl-3.5">
                  2 Materiales y métodos: 7 subsecciones (2.1–2.7) y 2
                  subdivisiones (2.6.1 y 2.6.2).
                </li>
                <li className="border-l-[3px] border-[#007D83] pl-3.5">
                  1 figura (Figura 1: arquitectura), 2 tablas editables y 1
                  ecuación numerada.
                </li>
                <li className="border-l-[3px] border-[#007D83] pl-3.5">
                  APA 7: 30 referencias en el documento (26 artículos de
                  2022–2026 + 4 fuentes técnicas/institucionales).
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-[6px] bg-[#102D38] p-[24px] text-[#F5F4EF]">
            <div>
              <span className="mb-3 block font-mono text-[13px] font-bold tracking-[1.2px] text-[#74B8BC] uppercase">
                Título vigente y alcance de la tarea
              </span>
              <p className="m-0 text-[18px] leading-[1.45] text-[#F5F4EF]">
                <b>Manuscrito:</b> «Sistema de medición inteligente del consumo
                de agua mediante LoRaWAN y monitoreo web en Puerto Maldonado».
              </p>
            </div>
            <p className="m-0 rounded-[4px] border-l-[4px] border-[#C58A48] bg-[#143744] px-4 py-3 text-[16px] leading-[1.4] text-[#F1E4D4]">
              Este conteo describe el Word entregado hasta la sección 2; no
              certifica revisión por pares ni aceptación en revista.
            </p>
          </div>
        </div>
      )}
    </SlideFrame>
  )
}

/* ==========================================================================
   SLIDE 13 — QUÉ QUEDÓ PREPARADO (CIFRAS EXACTAS DEL WORD VIGENTE)
   ========================================================================== */
export function Slide13FinishedSections() {
  return (
    <SlideFrame
      slideNumber={13}
      totalSlides={EMAPAT_TOTAL_SLIDES}
      section="Cierre de la entrega"
      brand={EMAPAT_BRAND}
      title="Qué quedó preparado"
      footerLeft="Inventario verificable de ARTICULO_VIGENTE_EMAPAT.docx. Entrega parcial hasta sección 2; sin Resultados, Discusión ni Conclusiones."
      footerRightPrefix={EMAPAT_FOOTER_PREFIX}
      variant="dark"
      dense
      theme={HYDRO_SIGNAL_FRAME_THEME}
    >
      <div className="grid min-h-0 flex-1 grid-cols-[0.92fr_1px_1.23fr] items-stretch gap-[34px]">
        {/* Columna izquierda: 1 Introducción */}
        <div className="flex flex-col justify-between rounded-[6px] border border-[#42616A] bg-[#0B222B]/80 p-[24px]">
          <div>
            <span className="font-mono text-[14px] font-bold tracking-[1.4px] text-[#74B8BC] uppercase">
              1 / Introducción
            </span>
            <div className="mt-3 flex items-baseline gap-3">
              <b className="font-mono text-[82px] leading-none font-semibold text-[#F5F4EF] tabular-nums">
                <AnimatedCounter value={8} />
              </b>
              <span className="text-[22px] text-[#B9D4D5]">párrafos</span>
            </div>
          </div>

          <div className="mt-[20px] space-y-2 border-t border-[#42616A] pt-[16px] text-[15px] leading-[1.4] text-[#B9D4D5]">
            <p className="m-0 border-l-2 border-[#74B8BC] pl-3">
              Telemedición, resolución temporal y cautela sobre ahorro y
              privacidad (P1–P3).
            </p>
            <p className="m-0 border-l-2 border-[#74B8BC] pl-3">
              IoT, LoRaWAN, límites de extrapolación, EMAPAT y objetivo
              delimitado (P4–P8).
            </p>
          </div>
        </div>

        <div aria-hidden="true" className="bg-[#42616A]" />

        {/* Columna derecha: 2 Materiales y métodos */}
        <div className="flex flex-col justify-between rounded-[6px] border border-[#74B8BC] bg-[#143744] p-[24px]">
          <div>
            <span className="font-mono text-[14px] font-bold tracking-[1.4px] text-[#74B8BC] uppercase">
              2 / Materiales y métodos
            </span>
            <div className="mt-3 flex items-baseline gap-3">
              <b className="font-mono text-[82px] leading-none font-semibold text-[#F5F4EF] tabular-nums">
                <AnimatedCounter value={7} />
              </b>
              <span className="text-[22px] text-[#B9D4D5]">
                subsecciones (2.1–2.7)
              </span>
            </div>
          </div>

          <div className="mt-[20px] grid grid-cols-4 gap-3 border-t border-[#42616A] pt-[18px] font-mono">
            <div>
              <b className="block text-[30px] leading-none text-[#74B8BC]">
                02
              </b>
              <span className="mt-1 block font-sans text-[13px] text-[#B9D4D5]">
                Subdivisiones de evaluación (2.6.1 y 2.6.2)
              </span>
            </div>
            <div>
              <b className="block text-[30px] leading-none text-[#74B8BC]">
                01
              </b>
              <span className="mt-1 block font-sans text-[13px] text-[#B9D4D5]">
                Figura publicada (arquitectura)
              </span>
            </div>
            <div>
              <b className="block text-[30px] leading-none text-[#74B8BC]">
                02
              </b>
              <span className="mt-1 block font-sans text-[13px] text-[#B9D4D5]">
                Tablas editables (materiales y datos)
              </span>
            </div>
            <div>
              <b className="block text-[30px] leading-none text-[#C58A48]">
                01
              </b>
              <span className="mt-1 block font-sans text-[13px] text-[#B9D4D5]">
                Ecuación (diferencia dᵢ)
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Total bibliográfico vigente y alcance de la entrega */}
      <div className="mt-[18px] flex items-center justify-between gap-6 border-t border-[#42616A] pt-[16px]">
        <div className="flex items-center gap-5">
          <div className="rounded-[4px] border border-[#74B8BC] bg-[#0B222B] px-4 py-2 text-center font-mono">
            <b className="block text-[34px] leading-none text-[#74B8BC] tabular-nums">
              <AnimatedCounter value={30} />
            </b>
            <span className="text-[11px] text-[#B9D4D5] uppercase">
              referencias
            </span>
          </div>
          <div>
            <p
              style={{ fontFamily: HYDRO_SIGNAL_FRAME_THEME.fontDisplay }}
              className="m-0 text-[21px] font-semibold text-[#F5F4EF]"
            >
              26 artículos recientes (2022–2026) + 4 fuentes técnicas/inst.
            </p>
            <span className="mt-1 block font-mono text-[13px] text-[#74B8BC]">
              Beck (1999) · Dragino (s. f.) · EPS EMAPAT (2023) · Schwaber y
              Sutherland (2020)
            </span>
          </div>
        </div>

        <p className="m-0 max-w-[430px] rounded-[4px] border-l-[4px] border-[#C58A48] bg-[#143744] px-4 py-2.5 text-[14px] leading-[1.36] text-[#F1E4D4]">
          <b>Alcance real:</b> tarea desarrollada hasta la sección 2; no es un
          artículo científico completo ni validación de resultados del sistema.
        </p>
      </div>
    </SlideFrame>
  )
}

/* ==========================================================================
   SLIDE 14 — FUENTES Y DOCUMENTOS CONSULTADOS (3 GRUPOS DIFERENCIADOS)
   ========================================================================== */
interface ReferenceEntry {
  code: string
  citation: string
  source: string
  url?: string
  urlLabel?: string
}

const REFERENCES_BY_TAB: Record<
  'word' | 'referentes' | 'editorial',
  ReferenceEntry[]
> = {
  word: [
    {
      code: '26 art.',
      citation: 'Artículos de revista (2022–2026)',
      source:
        'Incluye revisiones y estudios de telemedición, resolución temporal, comportamiento, IoT y LoRaWAN (Zapata-Sierra et al., 2024; Chávez-Flores et al., 2026; Heydari et al., 2022; Rupiper et al., 2024; Cardell-Oliver et al., 2024; Khairullah et al., 2025; Axiotidis et al., 2025; Torres-Gutierrez et al., 2026; Jamadarkhani et al., 2025; Mamede et al., 2023; entre otros).',
    },
    {
      code: 'Inst.',
      citation: 'EPS EMAPAT S.A. (2023)',
      source:
        'Memoria anual 2023 · 24 566 conexiones y 97,39 % de micromedición en Puerto Maldonado y El Triunfo.',
    },
    {
      code: 'XP',
      citation: 'Beck, K. (1999)',
      source: 'Embracing change with extreme programming. Computer, 32(10), 70–77.',
      url: 'https://doi.org/10.1109/2.796139',
      urlLabel: '10.1109/2.796139',
    },
    {
      code: 'Scrum',
      citation: 'Schwaber, K., y Sutherland, J. (2020)',
      source: 'The Scrum Guide: The Definitive Guide to Scrum.',
      url: 'https://scrumguides.org/scrum-guide.html',
      urlLabel: 'scrumguides.org',
    },
    {
      code: 'Sensor',
      citation: 'Dragino (s. f.)',
      source:
        'SW3L. Dragino Documentation Center (documentación técnica del nodo LoRaWAN).',
      url: 'https://wiki.dragino.com/docs/LoRaWAN-End-Node/flow-pressure-weight-sensors/sw3l/',
      urlLabel: 'wiki.dragino.com/docs/.../sw3l',
    },
    {
      code: 'Total',
      citation: '30 referencias en ARTICULO_VIGENTE_EMAPAT.docx',
      source:
        'Este recuento describe la bibliografía vigente de las secciones 1 y 2; no certifica revisión editorial ni aceptación.',
    },
  ],
  referentes: [
    {
      code: 'D3',
      citation: 'Aranda Barrera y Ponce (2025)',
      source:
        'Horticulturae · Referente prioritario (separar desarrollo 2.4 y evaluación 2.6).',
      url: 'https://doi.org/10.3390/horticulturae11111306',
      urlLabel: '10.3390/horticulturae11111306',
    },
    {
      code: 'A2',
      citation: 'Torres-Gutierrez et al. (2026)',
      source:
        'Technologies · Referente prioritario (arquitectura 2.3 y verificación 2.6).',
      url: 'https://doi.org/10.3390/technologies14020135',
      urlLabel: '10.3390/technologies14020135',
    },
    {
      code: 'A4',
      citation: 'Jamadarkhani et al. (2025)',
      source:
        'Frontiers in Water · Referente prioritario (datos, procesamiento y análisis 2.5–2.7).',
      url: 'https://doi.org/10.3389/frwa.2025.1586916',
      urlLabel: '10.3389/frwa.2025.1586916',
    },
    {
      code: 'D1',
      citation: 'Sykes et al. (2025)',
      source: 'Applications in Plant Sciences (referente complementario previo).',
      url: 'https://doi.org/10.1002/aps3.70010',
      urlLabel: '10.1002/aps3.70010',
    },
    {
      code: 'D2',
      citation: 'Herrera-Arroyo et al. (2025)',
      source: 'Applied System Innovation (referente complementario previo).',
      url: 'https://doi.org/10.3390/asi8040110',
      urlLabel: '10.3390/asi8040110',
    },
    {
      code: 'A1 / A3',
      citation: 'Axiotidis et al. (2025) y Mamede et al. (2023)',
      source:
        'Discover Applied Sciences y Sensors (referentes complementarios previos; también citados en Introducción).',
    },
  ],
  editorial: [
    {
      code: 'Word',
      citation: 'ARTICULO_VIGENTE_EMAPAT.docx',
      source:
        'Documento vigente con 8 párrafos de Introducción, subsecciones 2.1–2.7, 1 figura, 2 tablas, 1 ecuación y 30 referencias.',
    },
    {
      code: 'Plantilla',
      citation: 'PLANTILLA_ARTICULO_UNAMAD.docx',
      source:
        'Criterios editoriales y de formato utilizados para estructurar la entrega académica en UNAMAD.',
    },
    {
      code: 'Tesis',
      citation: 'Bonifacio Fernández y Quispe Alvaro (2025)',
      source:
        'Tesis original de procedencia (UNAMAD). Reconocida editorialmente; no repetida como cita en cada procedimiento propio.',
      url: 'https://hdl.handle.net/20.500.14070/1408',
      urlLabel: 'hdl.handle.net/20.500.14070/1408',
    },
    {
      code: 'Datos',
      citation: 'Registros anónimos de apoyo (abril 2025)',
      source:
        'Recuento de 122 filas visibles del reporte IoT y 10 pares comparativos en m³, sin identificadores de clientes ni dispositivos.',
    },
  ],
}

export function Slide14References() {
  const [tab, setTab] = useState<'word' | 'referentes' | 'editorial'>('word')
  const items = REFERENCES_BY_TAB[tab]

  return (
    <SlideFrame
      slideNumber={14}
      totalSlides={EMAPAT_TOTAL_SLIDES}
      section="Fuentes de consulta"
      brand={EMAPAT_BRAND}
      title="Fuentes y documentos consultados"
      footerLeft="Lámina de consulta (sin tiempo oral obligatorio) · No constituye la sección de referencias de un artículo científico completo."
      footerRightPrefix={EMAPAT_FOOTER_PREFIX}
      dense
      theme={HYDRO_SIGNAL_FRAME_THEME}
    >
      <div className="mb-[16px] flex items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Grupos de fuentes consultadas"
          className="inline-flex rounded-[4px] border border-[#BDC9C5] bg-white p-1"
        >
          {(
            [
              { id: 'word', label: 'Bibliografía del Word (30)' },
              { id: 'referentes', label: 'Referentes de estructura (7)' },
              { id: 'editorial', label: 'Plantilla y procedencia' },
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
          {tab === 'referentes'
            ? 'Siete referentes del ejercicio estructural previo (no idénticos a las 30 referencias).'
            : tab === 'editorial'
              ? 'Documentos de trabajo, plantilla UNAMAD y tesis de procedencia.'
              : 'Repertorio vigente del Word: 26 artículos (2022–2026) + 4 fuentes técnicas/institucionales.'}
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
                <b className="text-[17px] font-semibold text-[#102D38]">
                  {ref.citation}
                </b>
              </div>
              <p className="mt-0.5 mb-0 text-[14px] leading-[1.35] text-[#52656A]">
                {ref.source}
              </p>
              {ref.url && (
                <a
                  href={ref.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-1.5 font-mono text-[12px] text-[#007D83] underline underline-offset-2 hover:text-[#102D38]"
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
