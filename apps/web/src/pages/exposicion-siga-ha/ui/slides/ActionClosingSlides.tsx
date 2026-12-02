import { CheckCircle2, Circle } from 'lucide-react'
import { useState } from 'react'
import {
  SlideFrame,
  type SlideRenderContext,
} from '@/widgets/presentation-viewer'
import {
  CLOSURE_CRITERIA,
  CORRECTIVE_PLAN,
  TRACEABILITY_STEPS,
} from '../../model/slidesData'

const TOTAL = 16

export function Slide13Plan() {
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [priorityFilter, setPriorityFilter] = useState<
    'Todas' | 'Alta' | 'Media'
  >('Todas')

  const visibleItems = CORRECTIVE_PLAN.filter(
    (item) => priorityFilter === 'Todas' || item.priority === priorityFilter,
  )

  return (
    <SlideFrame
      slideNumber={13}
      totalSlides={TOTAL}
      section="Implementación"
      title="Plan correctivo de 60 días"
      footerLeft="Informe, tabla 18 (p. 54)."
      dense
    >
      <div className="mb-[10px] flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="text-[14px] font-bold tracking-wider text-[#437160] uppercase">
            Prioridad:
          </span>
          {(['Todas', 'Alta', 'Media'] as const).map((level) => (
            <button
              key={level}
              type="button"
              onClick={() => {
                setPriorityFilter(level)
                setSelectedId(null)
              }}
              className={`cursor-pointer rounded-full px-3 py-0.5 text-[14px] font-semibold transition-colors ${
                priorityFilter === level
                  ? 'bg-[#143d32] text-[#f8f7f2]'
                  : 'border border-[#b9c8bd] bg-[#edf0e9] text-[#264e3f] hover:bg-[#dfe8de]'
              }`}
            >
              {level}
            </button>
          ))}
        </div>
        <span className="text-[14px] text-[#53665d]">
          Haz clic en una fila o barra Gantt para resaltar
        </span>
      </div>

      <table className="w-full table-fixed border-collapse text-[20px] leading-[1.22]">
        <thead>
          <tr>
            <th className="w-[15%] bg-[#214c3e] px-[13px] py-[10px] text-left text-[18px] font-bold text-white">
              Hallazgo / prioridad
            </th>
            <th className="w-[43%] bg-[#214c3e] px-[13px] py-[10px] text-left text-[18px] font-bold text-white">
              Acción correctiva
            </th>
            <th className="w-[28%] bg-[#214c3e] px-[13px] py-[10px] text-left text-[18px] font-bold text-white">
              Responsable
            </th>
            <th className="w-[14%] bg-[#214c3e] px-[13px] py-[10px] text-left text-[18px] font-bold text-white">
              Plazo
            </th>
          </tr>
        </thead>
        <tbody>
          {visibleItems.map((item, idx) => {
            const isSelected = selectedId === item.id
            const isDimmed = selectedId !== null && !isSelected
            return (
              <tr
                key={item.id}
                onClick={() => setSelectedId(isSelected ? null : item.id)}
                className={`cursor-pointer transition-all ${
                  isSelected
                    ? 'bg-[#d8e6da]!'
                    : idx % 2 === 1
                      ? 'bg-[#eef1eb] hover:bg-[#e5eee6]'
                      : 'hover:bg-[#e5eee6]'
                } ${isDimmed ? 'opacity-45' : 'opacity-100'}`}
              >
                <td className="border-b border-[#cbd5cc] px-[13px] py-[9px] font-bold text-[#264e3f]">
                  {item.id} · {item.priority}
                </td>
                <td className="border-b border-[#cbd5cc] px-[13px] py-[9px]">
                  {item.action}
                </td>
                <td className="border-b border-[#cbd5cc] px-[13px] py-[9px]">
                  {item.owner}
                </td>
                <td className="border-b border-[#cbd5cc] px-[13px] py-[9px] font-semibold tabular-nums">
                  {item.windowLabel}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>

      <div className="mt-[14px]">
        <div className="mb-[5px] grid grid-cols-[190px_repeat(5,1fr)] items-center text-[16px] text-[#55675e]">
          <b>Plazo desde aprobación</b>
          <span className="text-right">0</span>
          <span className="text-right">15</span>
          <span className="text-right">30</span>
          <span className="text-right">45</span>
          <span className="text-right">60 d</span>
        </div>

        {visibleItems.map((item) => {
          const isSelected = selectedId === item.id
          const isDimmed = selectedId !== null && !isSelected
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedId(isSelected ? null : item.id)}
              className={`my-[5px] grid w-full cursor-pointer grid-cols-[190px_1fr] items-center gap-[6px] text-left text-[16px] transition-opacity ${
                isDimmed ? 'opacity-40' : 'opacity-100'
              }`}
            >
              <b className={isSelected ? 'text-[#143d32]' : ''}>
                {item.id}{' '}
                <span className="text-[13px] font-normal text-[#55675e]">
                  ({item.windowLabel})
                </span>
              </b>
              <div
                className="relative h-[16px]"
                style={{
                  background:
                    'repeating-linear-gradient(to right,#dfe7df 0,#dfe7df calc(25% - 1px),#b8c9bb calc(25% - 1px),#b8c9bb 25%)',
                }}
              >
                <i
                  className={`bar-grow absolute top-0 h-full transition-colors ${
                    isSelected ? 'bg-[#143d32]' : 'bg-[#438064]'
                  }`}
                  style={{
                    left: `${item.startPct}%`,
                    width: `${item.widthPct}%`,
                  }}
                />
              </div>
            </button>
          )
        })}
      </div>
    </SlideFrame>
  )
}

export function Slide14Closure() {
  const [checkedIds, setCheckedIds] = useState<string[]>([])

  const toggleCheck = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    )
  }

  return (
    <SlideFrame
      slideNumber={14}
      totalSlides={TOTAL}
      section="Verificación"
      title="¿Cuándo se considera cerrado un hallazgo?"
      footerLeft="Informe, sección 5.4 y tabla 19 (pp. 55–56)."
    >
      <div className="mb-[8px] flex items-center justify-between text-[15px] text-[#437160]">
        <span>
          Simulador de cierre: marca cada hallazgo al verificar su evidencia
        </span>
        <b className="tabular-nums">
          {checkedIds.length} / {CLOSURE_CRITERIA.length} verificados
        </b>
      </div>

      <table className="w-full table-fixed border-collapse text-[20px] leading-[1.22]">
        <thead>
          <tr>
            <th className="w-[14%] bg-[#214c3e] px-[13px] py-[10px] text-left text-[18px] font-bold text-white">
              Hallazgo
            </th>
            <th className="w-[51%] bg-[#214c3e] px-[13px] py-[10px] text-left text-[18px] font-bold text-white">
              Evidencia verificable de cierre
            </th>
            <th className="w-[35%] bg-[#214c3e] px-[13px] py-[10px] text-left text-[18px] font-bold text-white">
              Comprobación
            </th>
          </tr>
        </thead>
        <tbody>
          {CLOSURE_CRITERIA.map((row, idx) => {
            const checked = checkedIds.includes(row.id)
            return (
              <tr
                key={row.id}
                onClick={() => toggleCheck(row.id)}
                className={`cursor-pointer transition-colors ${
                  checked
                    ? 'bg-[#dcebe0]!'
                    : idx % 2 === 1
                      ? 'bg-[#eef1eb] hover:bg-[#e5eee6]'
                      : 'hover:bg-[#e5eee6]'
                }`}
              >
                <td className="border-b border-[#cbd5cc] px-[13px] py-[9px] font-bold text-[#264e3f]">
                  <span className="inline-flex items-center gap-2">
                    {checked ? (
                      <CheckCircle2 className="h-5 w-5 text-[#2e7458]" />
                    ) : (
                      <Circle className="h-5 w-5 text-[#8ea598]" />
                    )}
                    {row.id}
                  </span>
                </td>
                <td className="border-b border-[#cbd5cc] px-[13px] py-[9px]">
                  {row.evidence}
                </td>
                <td className="border-b border-[#cbd5cc] px-[13px] py-[9px]">
                  {row.verification}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>

      <div className="mt-[18px] mb-[16px] flex items-center gap-[11px]">
        <span
          className={`flex-1 border px-[16px] py-[14px] text-center text-[21px] font-bold transition-colors ${
            checkedIds.length > 0
              ? 'border-[#377a63] bg-[#e5eee6] text-[#163a30]'
              : 'border-[#b3c8b9] bg-white'
          }`}
        >
          Vencimiento del plazo
        </span>
        <i className="text-[26px] not-italic text-[#3e7f64]">→</i>
        <span
          className={`flex-1 border px-[16px] py-[14px] text-center text-[21px] font-bold transition-colors ${
            checkedIds.length === CLOSURE_CRITERIA.length
              ? 'border-[#143d32] bg-[#143d32] text-[#f8f7f2]'
              : 'border-[#b3c8b9] bg-white'
          }`}
        >
          Comprobación de cierre
        </span>
        <i className="text-[26px] not-italic text-[#3e7f64]">→</i>
        <span className="flex-1 border border-[#b3c8b9] bg-white px-[16px] py-[14px] text-center text-[21px] font-bold">
          Revisión a +30 días
        </span>
      </div>

      <p className="text-[19px] leading-[1.35] text-[#53665d]">
        La verificación debe realizarla un responsable designado; cuando
        proceda, con revisión independiente.
      </p>
    </SlideFrame>
  )
}

export function Slide15Traceability() {
  const [activeStep, setActiveStep] = useState<number | null>(null)

  return (
    <SlideFrame
      slideNumber={15}
      totalSlides={TOTAL}
      section="Trazabilidad"
      title="Ejemplo: justificar una implementación"
      footerLeft="Informe, anexo G y tablas 13, 14, 18 y 19."
    >
      <div className="mb-[10px] flex items-center justify-between text-[15px] text-[#437160]">
        <span>
          Haz clic en cualquier eslabón para recorrer la cadena paso a paso
        </span>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() =>
              setActiveStep((prev) =>
                prev === null ? 0 : (prev + 1) % TRACEABILITY_STEPS.length,
              )
            }
            className="cursor-pointer rounded border border-[#377a63] bg-[#e5eee6] px-3 py-0.5 text-[14px] font-semibold text-[#163a30] hover:bg-[#d5e5d8]"
          >
            Siguiente paso →
          </button>
          {activeStep !== null && (
            <button
              type="button"
              onClick={() => setActiveStep(null)}
              className="cursor-pointer rounded border border-[#b9c8bd] px-3 py-0.5 text-[14px] font-medium text-[#53665d] hover:bg-[#edf0e9]"
            >
              Ver todos
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-[20px]">
        {TRACEABILITY_STEPS.map((item, idx) => {
          const isHighlighted = activeStep === null || idx <= activeStep
          const isCurrent = activeStep === idx
          return (
            <button
              key={item.step}
              type="button"
              onClick={() => setActiveStep(isCurrent ? null : idx)}
              className={`min-h-[168px] cursor-pointer border-t-[3px] p-[19px] text-left transition-all ${
                isCurrent
                  ? 'border-[#143d32] bg-[#d8e6da] shadow-md ring-2 ring-[#377a63]'
                  : isHighlighted
                    ? 'border-[#478367] bg-[#edf1e9] hover:bg-[#e3ece2]'
                    : 'border-[#c6cfc8] bg-[#edf1e9] opacity-40 hover:opacity-75'
              }`}
            >
              <small className="text-[15px] font-bold tracking-[1px] text-[#4b7664]">
                {item.step}
              </small>
              <h3 className="my-[9px] text-[26px] leading-[1.15] font-bold text-[#173f33]">
                {item.title}
              </h3>
              <p className="m-0 text-[21px] leading-[1.3]">
                {item.description}
              </p>
            </button>
          )
        })}
      </div>

      <p className="mt-[18px] border-l-[5px] border-[#468365] bg-[#e5eee6] px-[19px] py-[15px] text-[22px] leading-[1.3]">
        La norma sustenta el requisito de recuperación. La frecuencia trimestral
        es una decisión técnica propuesta, no una frecuencia impuesta por ese
        artículo.
      </p>
    </SlideFrame>
  )
}

export function Slide16Closing({ goToSlide }: SlideRenderContext) {
  return (
    <SlideFrame
      slideNumber={16}
      totalSlides={TOTAL}
      section="Cierre"
      title="Conclusiones"
      footerLeft="Informe, secciones 5.1–5.4 (pp. 52–56)."
      variant="cover"
    >
      <div>
        <div className="mb-[12px] text-[17px] font-bold tracking-[1.4px] text-[#b9d3b9]">
          RESULTADO DE LA AUDITORÍA SIMULADA
        </div>
        <h1 className="mt-[12px] mb-[24px] text-[65px] leading-[1.03] font-bold tracking-[-2.2px]">
          Proteger el acceso.
          <br />
          Demostrar la recuperación.
          <br />
          Preparar la continuidad.
        </h1>

        <div className="mt-[12px] mb-[20px] grid grid-cols-3 gap-[24px]">
          <button
            type="button"
            onClick={() => goToSlide(8)}
            className="cursor-pointer border-t-[3px] border-[#9bbf9e] bg-[#245344] px-[16px] pt-[16px] pb-[14px] text-left text-[#f8f7f2] transition-colors hover:bg-[#2c6251]"
          >
            <b className="block text-[25px] text-[#c7e1c8]">01</b>
            <p className="mt-[10px] mb-0 text-[21px] leading-[1.3]">
              Los controles de acceso requieren corregir roles y supervisión.
            </p>
          </button>
          <button
            type="button"
            onClick={() => goToSlide(9)}
            className="cursor-pointer border-t-[3px] border-[#9bbf9e] bg-[#245344] px-[16px] pt-[16px] pb-[14px] text-left text-[#f8f7f2] transition-colors hover:bg-[#2c6251]"
          >
            <b className="block text-[25px] text-[#c7e1c8]">02</b>
            <p className="mt-[10px] mb-0 text-[21px] leading-[1.3]">
              La copia diaria no acredita restauración ni independencia.
            </p>
          </button>
          <button
            type="button"
            onClick={() => goToSlide(11)}
            className="cursor-pointer border-t-[3px] border-[#9bbf9e] bg-[#245344] px-[16px] pt-[16px] pb-[14px] text-left text-[#f8f7f2] transition-colors hover:bg-[#2c6251]"
          >
            <b className="block text-[25px] text-[#c7e1c8]">03</b>
            <p className="mt-[10px] mb-0 text-[21px] leading-[1.3]">
              La continuidad exige prioridades aprobadas y pruebas documentadas.
            </p>
          </button>
        </div>

        <div className="my-[14px] h-px bg-[#668b76]" />

        <p className="my-[8px] text-[24px] leading-[1.32]">
          12 criterios · 5 hallazgos · 5 acciones correctivas propuestas
        </p>
        <h3 className="mt-[10px] mb-[8px] text-[27px] font-bold text-[#f9f8f1]">
          Gracias por su atención.
        </h3>
        <p className="m-0 text-[19px] text-[#c8d9ca]">
          Caso ficticio · evidencias sintéticas · sin dictamen profesional ni
          certificación.
        </p>
      </div>
    </SlideFrame>
  )
}
