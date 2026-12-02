import { useState } from 'react'
import fig5Trazabilidad from '@/shared/assets/exposiciones/01-siga-ha/fig-5-trazabilidad.png'
import {
  SlideFrame,
  type SlideRenderContext,
  ZoomableFigure,
} from '@/widgets/presentation-viewer'
import { LEGAL_ROWS, PRELIMINARY_RISKS } from '../../model/slidesData'

const TOTAL = 16

const INSTRUMENTS = [
  { id: 'I-01', label: 'Accesos · P-01 a P-04', timelineIndex: 1 },
  { id: 'I-02', label: 'Respaldos · P-05 a P-08', timelineIndex: 2 },
  { id: 'I-03', label: 'Continuidad · P-09 a P-12', timelineIndex: 3 },
] as const

const TIMELINE_DAYS = [
  { days: 'D1–2', label: 'Preparación' },
  { days: 'D3–4', label: 'Accesos' },
  { days: 'D5', label: 'Respaldo' },
  { days: 'D6', label: 'Continuidad' },
  { days: 'D7–8', label: 'Informe' },
] as const

export function Slide05Method({ onZoom }: SlideRenderContext) {
  const [activeInstrument, setActiveInstrument] = useState<string | null>(null)
  const highlightedTimeline = INSTRUMENTS.find(
    (item) => item.id === activeInstrument,
  )?.timelineIndex

  return (
    <SlideFrame
      slideNumber={5}
      totalSlides={TOTAL}
      section="Método"
      title="De la norma a la evidencia"
      footerLeft="Informe, tablas 10, 11 y 13 (pp. 38–45)."
    >
      <div className="grid h-full min-h-0 grid-cols-[1.05fr_0.95fr] items-start gap-[36px]">
        <div className="min-w-0">
          <div className="mt-[5px] mb-[26px] flex items-center gap-[11px]">
            <span className="flex-1 border border-[#b3c8b9] bg-white px-[16px] py-[15px] text-center text-[21px] font-bold">
              12 criterios
            </span>
            <i className="text-[26px] not-italic text-[#3e7f64]">→</i>
            <span className="flex-1 border border-[#b3c8b9] bg-white px-[16px] py-[15px] text-center text-[21px] font-bold">
              12 procedimientos
            </span>
            <i className="text-[26px] not-italic text-[#3e7f64]">→</i>
            <span className="flex-1 border border-[#b3c8b9] bg-white px-[16px] py-[15px] text-center text-[21px] font-bold">
              12 evidencias
            </span>
          </div>

          <div className="my-[12px] grid grid-cols-3 gap-[20px]">
            {INSTRUMENTS.map((inst) => {
              const isSelected = activeInstrument === inst.id
              return (
                <button
                  key={inst.id}
                  type="button"
                  onClick={() =>
                    setActiveInstrument(isSelected ? null : inst.id)
                  }
                  className={`cursor-pointer border-t-[3px] px-[14px] pt-[16px] pb-[12px] text-left transition-all ${
                    isSelected
                      ? 'border-[#143d32] bg-[#d8e6da] shadow-sm'
                      : 'border-[#3b826a] bg-[#edf0e9] hover:bg-[#e3ebe2]'
                  }`}
                >
                  <b className="block text-[23px] leading-[1.15] text-[#163a30]">
                    {inst.id}
                  </b>
                  <p className="mt-[8px] mb-0 text-[18px] leading-[1.3]">
                    {inst.label}
                  </p>
                </button>
              )
            })}
          </div>

          <h3 className="mt-[22px] mb-[11px] text-[27px] leading-[1.15] font-bold text-[#173f33]">
            Programa referencial · 8 jornadas
          </h3>
          <div className="my-[12px] flex gap-[8px]">
            {TIMELINE_DAYS.map((slot, index) => {
              const isHighlighted = highlightedTimeline === index
              return (
                <span
                  key={slot.days}
                  className={`flex-1 px-[8px] py-[13px] text-center text-[17px] leading-[1.3] font-bold transition-all ${
                    isHighlighted
                      ? 'bg-[#143d32] text-[#f8f7f2] shadow-md'
                      : 'bg-[#e2e9df] text-[#17312a]'
                  }`}
                >
                  {slot.days}
                  <br />
                  {slot.label}
                </span>
              )
            })}
          </div>

          <p className="mt-[14px] text-[19px] leading-[1.35] text-[#53665d]">
            Revisión documental, listas de verificación y pruebas representadas
            mediante registros sintéticos. Escala: C, CP, NC, NE.
          </p>
        </div>

        <ZoomableFigure
          src={fig5Trazabilidad}
          alt="Figura 5 / F4 · Trazabilidad, pp. 44 y 76"
          caption="Figura 5 / F4 · Trazabilidad, pp. 44 y 76 · Informe original"
          onZoom={onZoom}
          className="h-full max-h-[560px]"
        />
      </div>
    </SlideFrame>
  )
}

const HEATMAP_CELLS: {
  p: 1 | 2 | 3
  i: 1 | 2 | 3
  score: number
  tone: 'low' | 'med' | 'high'
  risks: string[]
}[] = [
  { p: 3, i: 1, score: 3, tone: 'med', risks: [] },
  { p: 3, i: 2, score: 6, tone: 'high', risks: ['RP-03'] },
  { p: 3, i: 3, score: 9, tone: 'high', risks: [] },
  { p: 2, i: 1, score: 2, tone: 'low', risks: [] },
  { p: 2, i: 2, score: 4, tone: 'med', risks: ['RP-01', 'RP-06'] },
  { p: 2, i: 3, score: 6, tone: 'high', risks: ['RP-02', 'RP-04', 'RP-05'] },
  { p: 1, i: 1, score: 1, tone: 'low', risks: [] },
  { p: 1, i: 2, score: 2, tone: 'low', risks: [] },
  { p: 1, i: 3, score: 3, tone: 'med', risks: [] },
]

const TONE_CLASSES = {
  low: 'bg-[#dce9d8] text-[#42613e]',
  med: 'bg-[#f0dfad] text-[#755718]',
  high: 'bg-[#edc8b9] text-[#8a3e2d]',
} as const

export function Slide06Risks() {
  const [selectedRiskIds, setSelectedRiskIds] = useState<string[]>([])

  const selectedRiskDetail =
    selectedRiskIds.length === 1
      ? PRELIMINARY_RISKS.find((r) => r.id === selectedRiskIds[0])
      : null

  return (
    <SlideFrame
      slideNumber={6}
      totalSlides={TOTAL}
      section="Riesgos"
      title="Priorización preliminar"
      footerLeft="Informe, tabla 12 (p. 42)."
    >
      <div className="grid min-h-0 grid-cols-[0.95fr_1.05fr] items-center gap-[36px]">
        <div className="min-w-0">
          <div className="mb-[10px] text-[17px] font-bold tracking-[1.4px] text-[#427361]">
            R = PROBABILIDAD × IMPACTO
          </div>

          <div className="my-[14px] grid grid-cols-[80px_repeat(3,1fr)] items-stretch gap-[5px] text-center">
            <span className="py-[10px] text-[18px]" />
            <span className="py-[10px] text-[18px] font-medium">I = 1</span>
            <span className="py-[10px] text-[18px] font-medium">I = 2</span>
            <span className="py-[10px] text-[18px] font-medium">I = 3</span>

            {([3, 2, 1] as const).map((pVal) => (
              <div key={pVal} className="contents">
                <b className="flex items-center justify-center py-[10px] text-[18px]">
                  P = {pVal}
                </b>
                {([1, 2, 3] as const).map((iVal) => {
                  const cell = HEATMAP_CELLS.find(
                    (c) => c.p === pVal && c.i === iVal,
                  )!
                  const isHighlighted =
                    cell.risks.length > 0 &&
                    cell.risks.some((id) => selectedRiskIds.includes(id))
                  return (
                    <button
                      key={`${pVal}-${iVal}`}
                      type="button"
                      disabled={cell.risks.length === 0}
                      onClick={() => {
                        const same =
                          cell.risks.length === selectedRiskIds.length &&
                          cell.risks.every((id) => selectedRiskIds.includes(id))
                        setSelectedRiskIds(same ? [] : cell.risks)
                      }}
                      className={`flex min-h-[98px] flex-col items-center justify-center text-[29px] font-bold transition-all ${
                        TONE_CLASSES[cell.tone]
                      } ${
                        cell.risks.length > 0
                          ? 'cursor-pointer hover:brightness-95'
                          : 'cursor-default'
                      } ${
                        isHighlighted
                          ? 'ring-3 ring-[#143d32] ring-inset'
                          : ''
                      }`}
                    >
                      <span>{cell.score}</span>
                      {cell.risks.length > 0 && (
                        <small className="mt-0.5 max-w-[92%] text-[14px] leading-[1.25] font-semibold">
                          {cell.risks.join(' · ')}
                        </small>
                      )}
                    </button>
                  )
                })}
              </div>
            ))}
          </div>

          <p className="text-[18px] leading-[1.35] text-[#53665d]">
            {selectedRiskDetail
              ? selectedRiskDetail.detail
              : 'Escala del informe: 1–2 bajo; 3–4 medio; 6–9 alto. Haz clic en una celda o fila para cruzar riesgos.'}
          </p>
        </div>

        <div className="min-w-0">
          <table className="w-full table-fixed border-collapse text-[22px] leading-[1.25]">
            <thead>
              <tr>
                <th className="bg-[#214c3e] px-[13px] py-[12px] text-left text-[19px] font-bold text-white">
                  Riesgo
                </th>
                <th className="w-[28%] bg-[#214c3e] px-[13px] py-[12px] text-left text-[19px] font-bold text-white">
                  Nivel
                </th>
              </tr>
            </thead>
            <tbody>
              {PRELIMINARY_RISKS.map((risk, idx) => {
                const isSelected = selectedRiskIds.includes(risk.id)
                const isDimmed = selectedRiskIds.length > 0 && !isSelected
                return (
                  <tr
                    key={risk.id}
                    onClick={() =>
                      setSelectedRiskIds(
                        isSelected && selectedRiskIds.length === 1
                          ? []
                          : [risk.id],
                      )
                    }
                    className={`cursor-pointer transition-all ${
                      isSelected
                        ? 'bg-[#d8e6da]!'
                        : idx % 2 === 1
                          ? 'bg-[#eef1eb] hover:bg-[#e5eee6]'
                          : 'hover:bg-[#e5eee6]'
                    } ${isDimmed ? 'opacity-45' : 'opacity-100'}`}
                  >
                    <td className="border-b border-[#cbd5cc] px-[13px] py-[12px] font-bold text-[#264e3f]">
                      {risk.id} · {risk.label}
                    </td>
                    <td className="border-b border-[#cbd5cc] px-[13px] py-[12px]">
                      <span
                        className={`inline-block rounded px-2 py-0.5 text-[18px] font-semibold ${
                          risk.level === 'Alto'
                            ? 'bg-[#edc8b9] text-[#8a3e2d]'
                            : 'bg-[#f0dfad] text-[#755718]'
                        }`}
                      >
                        {risk.score} · {risk.level}
                      </span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </SlideFrame>
  )
}

const LEGAL_FILTERS = [
  'Todos',
  'H-01',
  'H-02',
  'H-03',
  'H-04',
  'H-05',
] as const

export function Slide07Legal() {
  const [filter, setFilter] = useState<(typeof LEGAL_FILTERS)[number]>('Todos')

  return (
    <SlideFrame
      slideNumber={7}
      totalSlides={TOTAL}
      section="Criterios legales"
      title="Sustento normativo peruano"
      footerLeft="Informe, tabla 7 (p. 34) y anexo G (pp. 77–79). Enlaces a fuentes oficiales en la tabla."
      dense
    >
      <div className="mb-[10px] flex items-center gap-2">
        <span className="text-[14px] font-bold tracking-wider text-[#437160] uppercase">
          Filtrar por hallazgo:
        </span>
        {LEGAL_FILTERS.map((tag) => {
          const active = filter === tag
          return (
            <button
              key={tag}
              type="button"
              onClick={() => setFilter(tag)}
              className={`cursor-pointer rounded-full px-3 py-0.5 text-[14px] font-semibold transition-colors ${
                active
                  ? 'bg-[#143d32] text-[#f8f7f2]'
                  : 'border border-[#b9c8bd] bg-[#edf0e9] text-[#264e3f] hover:bg-[#dfe8de]'
              }`}
            >
              {tag}
            </button>
          )
        })}
      </div>

      <table className="w-full table-fixed border-collapse text-[19px] leading-[1.18]">
        <thead>
          <tr>
            <th className="w-[31%] bg-[#214c3e] px-[13px] py-[10px] text-left text-[18px] font-bold text-white">
              Disposición
            </th>
            <th className="bg-[#214c3e] px-[13px] py-[10px] text-left text-[18px] font-bold text-white">
              Aplicación práctica al SIGA-HA
            </th>
            <th className="w-[20%] bg-[#214c3e] px-[13px] py-[10px] text-left text-[18px] font-bold text-white">
              Hallazgo / criterio
            </th>
          </tr>
        </thead>
        <tbody>
          {LEGAL_ROWS.map((row, idx) => {
            const matches = filter === 'Todos' || row.tags.includes(filter)
            return (
              <tr
                key={row.id}
                className={`transition-opacity ${
                  idx % 2 === 1 ? 'bg-[#eef1eb]' : ''
                } ${matches ? 'opacity-100' : 'opacity-25'}`}
              >
                <td className="border-b border-[#cbd5cc] px-[13px] py-[9px] font-bold text-[#264e3f]">
                  {row.url ? (
                    <>
                      <a
                        href={row.url}
                        target="_blank"
                        rel="noreferrer"
                        className="underline underline-offset-[3px] hover:text-[#143d32]"
                      >
                        {row.norm}
                      </a>
                      {row.suffix ?? ''}
                    </>
                  ) : (
                    row.norm
                  )}
                </td>
                <td className="border-b border-[#cbd5cc] px-[13px] py-[9px]">
                  {row.application}
                </td>
                <td className="border-b border-[#cbd5cc] px-[13px] py-[9px] font-medium">
                  {row.mapping}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>

      <div className="mt-[12px] text-[17px] leading-[1.3] text-[#425d50]">
        <b>Distinción esencial:</b> NTP-ISO/IEC 27001:2022 (referencia
        facultativa del art. 48.2), ISO/IEC 27002, ISO 22301 y NIST son
        referencias técnicas; la aplicación del D. S. 126 debe verificarse según
        el proveedor. MFA universal, 3-2-1 y plazos de RTO/RPO no se presentan
        como mandatos legales automáticos.
      </div>
    </SlideFrame>
  )
}

type StatusCode = 'C' | 'CP' | 'NC'

const STATUS_META: Record<
  StatusCode,
  { label: string; count: number; pct: string; color: string; textClass: string }
> = {
  C: {
    label: 'Cumplido (C)',
    count: 1,
    pct: '8,3 %',
    color: '#32795b',
    textClass: 'text-white',
  },
  CP: {
    label: 'Parcial (CP)',
    count: 6,
    pct: '50 %',
    color: '#d4a245',
    textClass: 'text-[#382d12]',
  },
  NC: {
    label: 'No cumplido (NC)',
    count: 5,
    pct: '41,7 %',
    color: '#ac5948',
    textClass: 'text-white',
  },
}

const DOMAIN_BARS: {
  name: string
  segments: { status: StatusCode; count: number; widthPct: number }[]
}[] = [
  {
    name: 'Acceso',
    segments: [
      { status: 'CP', count: 3, widthPct: 75 },
      { status: 'NC', count: 1, widthPct: 25 },
    ],
  },
  {
    name: 'Respaldo',
    segments: [
      { status: 'C', count: 1, widthPct: 25 },
      { status: 'CP', count: 1, widthPct: 25 },
      { status: 'NC', count: 2, widthPct: 50 },
    ],
  },
  {
    name: 'Continuidad',
    segments: [
      { status: 'CP', count: 2, widthPct: 50 },
      { status: 'NC', count: 2, widthPct: 50 },
    ],
  },
]

export function Slide08Results() {
  const [activeStatus, setActiveStatus] = useState<StatusCode | null>(null)
  const centerInfo = activeStatus ? STATUS_META[activeStatus] : null

  return (
    <SlideFrame
      slideNumber={8}
      totalSlides={TOTAL}
      section="Resultados"
      title="11 de 12 criterios requieren atención"
      footerLeft="Informe, tablas 15–17 (pp. 50–51)."
    >
      <div className="grid min-h-0 grid-cols-[0.8fr_1.2fr] items-center gap-[36px]">
        <div className="min-w-0">
          <div
            className="donut-appear mx-auto mb-[21px] grid h-[355px] w-[355px] place-items-center rounded-full"
            style={{
              background:
                'conic-gradient(#32795b 0 8.333%, #d4a245 8.333% 58.333%, #ac5948 58.333% 100%)',
            }}
          >
            <div className="flex h-[235px] w-[235px] flex-col items-center justify-center rounded-full bg-[#f8f7f2] text-center">
              <b className="text-[84px] leading-none tracking-[-4px] text-[#163a30]">
                {centerInfo ? centerInfo.count : 12}
              </b>
              <small className="mt-1 text-[21px] text-[#65736b]">
                {centerInfo ? `${centerInfo.pct} · ${activeStatus}` : 'criterios'}
              </small>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-[10px] text-[16px]">
            {(['C', 'CP', 'NC'] as const).map((code) => {
              const info = STATUS_META[code]
              const isSelected = activeStatus === code
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() =>
                    setActiveStatus(isSelected ? null : code)
                  }
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 transition-all ${
                    isSelected
                      ? 'border-[#143d32] bg-[#143d32] text-white'
                      : 'border-[#c6cfc8] bg-white text-[#17312a] hover:border-[#377a63]'
                  }`}
                >
                  <i
                    className="inline-block h-[12px] w-[12px] rounded-xs"
                    style={{ backgroundColor: info.color }}
                  />
                  <span>
                    {info.count} {code} · {info.pct}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="min-w-0">
          <h3 className="mt-[10px] mb-[11px] text-[27px] font-bold text-[#173f33]">
            Distribución por ámbito
          </h3>

          <div className="space-y-[20px]">
            {DOMAIN_BARS.map((domain) => (
              <div key={domain.name}>
                <b className="mb-[8px] block text-[22px]">{domain.name}</b>
                <div className="flex h-[45px] overflow-hidden bg-[#ddd]">
                  {domain.segments.map((seg) => {
                    const info = STATUS_META[seg.status]
                    const isDimmed =
                      activeStatus !== null && activeStatus !== seg.status
                    return (
                      <button
                        key={seg.status}
                        type="button"
                        onClick={() =>
                          setActiveStatus(
                            activeStatus === seg.status ? null : seg.status,
                          )
                        }
                        style={{
                          width: `${seg.widthPct}%`,
                          backgroundColor: info.color,
                        }}
                        className={`bar-grow grid cursor-pointer place-items-center text-[24px] font-bold transition-opacity ${
                          info.textClass
                        } ${isDimmed ? 'opacity-25' : 'opacity-100'}`}
                      >
                        {seg.count}
                      </button>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-[22px] border-l-[5px] border-[#468365] bg-[#e5eee6] px-[19px] py-[15px] text-[22px] leading-[1.3]">
            <b>5 hallazgos:</b> cuatro de prioridad alta y uno de prioridad
            media.
          </div>

          <p className="mt-[12px] text-[19px] leading-[1.35] text-[#53665d]">
            C: cumplido · CP: parcial · NC: no cumplido · NE: no evaluado (0).
            No es una tasa de cumplimiento legal.
          </p>
        </div>
      </div>
    </SlideFrame>
  )
}
