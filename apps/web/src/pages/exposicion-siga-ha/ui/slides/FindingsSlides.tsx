import { useState } from 'react'
import fig2AltasCambiosBajas from '@/shared/assets/exposiciones/01-siga-ha/fig-2-altas-cambios-bajas.png'
import fig3VerificacionRestauracion from '@/shared/assets/exposiciones/01-siga-ha/fig-3-verificacion-restauracion.png'
import fig4ContingenciaRecuperacion from '@/shared/assets/exposiciones/01-siga-ha/fig-4-contingencia-recuperacion.png'
import { AnimatedCounter } from '@/shared/ui'
import {
  SlideFrame,
  type SlideRenderContext,
  ZoomableFigure,
} from '@/widgets/presentation-viewer'

const TOTAL = 16

const STATUS_PILL = {
  C: 'bg-[#32795b] text-white',
  CP: 'bg-[#d4a245] text-[#382d12]',
  NC: 'bg-[#ac5948] text-white',
} as const

export function Slide09Access({ goToSlide, onZoom }: SlideRenderContext) {
  const [focusedFinding, setFocusedFinding] = useState<'H-01' | 'H-02' | null>(
    null,
  )

  return (
    <SlideFrame
      slideNumber={9}
      totalSlides={TOTAL}
      section="Accesos"
      title="Cuentas, privilegios y supervisión"
      footerLeft="Informe, tablas 14–15 y 18 (pp. 46, 50, 54)."
      dense
    >
      <div className="grid h-full min-h-0 grid-cols-[1.05fr_0.95fr] items-start gap-[36px]">
        <div className="min-w-0">
          <div
            role="button"
            tabIndex={0}
            onClick={() =>
              setFocusedFinding(focusedFinding === 'H-01' ? null : 'H-01')
            }
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                setFocusedFinding(focusedFinding === 'H-01' ? null : 'H-01')
              }
            }}
            className={`mb-[15px] cursor-pointer rounded border-b border-[#b7c8ba] p-3 pb-[15px] transition-all ${
              focusedFinding === 'H-01'
                ? 'bg-[#e5eee6] ring-2 ring-[#377a63]'
                : focusedFinding === 'H-02'
                  ? 'opacity-50 hover:opacity-85'
                  : 'hover:bg-[#edf1e9]'
            }`}
          >
            <div className="text-[15px] font-bold tracking-[0.8px] text-[#9c503e]">
              H-01 · ALTA
            </div>
            <h3 className="my-[6px] text-[25px] leading-[1.15] font-bold text-[#173f33]">
              Ciclo de cuentas y roles
            </h3>
            <p className="my-[7px] text-[20px] leading-[1.25]">
              <b>Evidencia:</b> E-01: 1 cuenta inactiva y baja tardía de 9 días.
              E-02: docente con edición de acta cerrada.
            </p>
            <p className="my-[7px] text-[20px] leading-[1.25]">
              <b>Riesgo:</b> Acceso persistente o modificación indebida.
            </p>
            <p className="my-[7px] text-[20px] leading-[1.25]">
              <b>Acción:</b> Autorización, revocación y segregación; meta
              interna de baja ≤ 24 h.
            </p>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                goToSlide(6)
              }}
              className="mt-1 inline-block cursor-pointer text-[17px] font-bold text-[#28674e] underline underline-offset-[3px] hover:text-[#143d32]"
            >
              D. S. 016 · arts. 46.1 y 47 ↗
            </button>
          </div>

          <div
            role="button"
            tabIndex={0}
            onClick={() =>
              setFocusedFinding(focusedFinding === 'H-02' ? null : 'H-02')
            }
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                setFocusedFinding(focusedFinding === 'H-02' ? null : 'H-02')
              }
            }}
            className={`cursor-pointer rounded p-3 transition-all ${
              focusedFinding === 'H-02'
                ? 'bg-[#e5eee6] ring-2 ring-[#377a63]'
                : focusedFinding === 'H-01'
                  ? 'opacity-50 hover:opacity-85'
                  : 'hover:bg-[#edf1e9]'
            }`}
          >
            <div className="text-[15px] font-bold tracking-[0.8px] text-[#9c503e]">
              H-02 · MEDIA
            </div>
            <h3 className="my-[6px] text-[25px] leading-[1.15] font-bold text-[#173f33]">
              Autenticación y bitácoras
            </h3>
            <p className="my-[7px] text-[20px] leading-[1.25]">
              <b>Evidencia:</b> E-03: administrador sin segundo factor. E-04: 4
              semanas sin revisión acreditada.
            </p>
            <p className="my-[7px] text-[20px] leading-[1.25]">
              <b>Riesgo:</b> Uso privilegiado no detectado.
            </p>
            <p className="my-[7px] text-[20px] leading-[1.25]">
              <b>Acción:</b> Protección adicional según riesgo y revisión
              mensual de eventos.
            </p>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                goToSlide(6)
              }}
              className="mt-1 inline-block cursor-pointer text-[17px] font-bold text-[#28674e] underline underline-offset-[3px] hover:text-[#143d32]"
            >
              D. S. 016 · art. 46.3; D. S. 126 · art. 17 ↗
            </button>
          </div>
        </div>

        <ZoomableFigure
          src={fig2AltasCambiosBajas}
          alt="Figura 2 / F1 · Altas, cambios y bajas, pp. 39 y 73"
          caption="Figura 2 / F1 · Altas, cambios y bajas, pp. 39 y 73 · Informe original"
          onZoom={onZoom}
          className="h-full max-h-[560px]"
        />
      </div>
    </SlideFrame>
  )
}

const BACKUP_ITEMS = [
  {
    code: 'E-05 · BR-01',
    status: 'C' as const,
    text: 'Política con copia diaria, responsable y retención propuesta de 14 días.',
  },
  {
    code: 'E-06 · BR-02',
    status: 'CP' as const,
    text: 'Error sin seguimiento documentado.',
  },
  {
    code: 'E-07 · BR-03',
    status: 'NC' as const,
    text: 'Restauración incompleta; consistencia no superada.',
  },
]

export function Slide10Backups({ goToSlide, onZoom }: SlideRenderContext) {
  const [selectedEvidence, setSelectedEvidence] = useState<string | null>(null)

  return (
    <SlideFrame
      slideNumber={10}
      totalSlides={TOTAL}
      section="Respaldos"
      title="Una copia no garantiza recuperación"
      footerLeft="Informe, tabla 14 (p. 46); tablas 15 y 18 (pp. 50, 54)."
    >
      <div className="grid h-full min-h-0 grid-cols-[1.05fr_0.95fr] items-start gap-[36px]">
        <div className="min-w-0">
          <div className="mb-[12px] text-[17px] font-bold tracking-[1.4px] text-[#427361]">
            H-03 · PRIORIDAD ALTA
          </div>

          <div className="my-[18px] grid grid-cols-2 gap-[20px]">
            <div className="border-t-[3px] border-[#377a63] pt-[10px]">
              <b className="block text-[58px] leading-none tracking-[-2px] text-[#163a30] tabular-nums">
                <AnimatedCounter value={4} />
                /5
              </b>
              <small className="mt-[7px] block text-[19px] text-[#53665d]">
                Copias completas
              </small>
            </div>
            <div className="border-t-[3px] border-[#ac5948] pt-[10px]">
              <b className="block text-[58px] leading-none tracking-[-2px] text-[#8a3e2d] tabular-nums">
                <AnimatedCounter value={1} />
              </b>
              <small className="mt-[7px] block text-[19px] text-[#53665d]">
                Fallo sin tratamiento
              </small>
            </div>
          </div>

          {BACKUP_ITEMS.map((item) => {
            const isSelected = selectedEvidence === item.code
            return (
              <div
                key={item.code}
                role="button"
                tabIndex={0}
                onClick={() =>
                  setSelectedEvidence(isSelected ? null : item.code)
                }
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    setSelectedEvidence(isSelected ? null : item.code)
                  }
                }}
                className={`mt-[10px] cursor-pointer border-t border-[#c1d0c3] px-2 pt-[10px] pb-1 transition-colors ${
                  isSelected ? 'bg-[#e5eee6]' : 'hover:bg-[#edf1e9]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <strong className="text-[21px] text-[#285544]">
                    {item.code}
                  </strong>
                  <span
                    className={`rounded px-2 py-0.5 text-[14px] font-bold ${STATUS_PILL[item.status]}`}
                  >
                    {item.status}
                  </span>
                </div>
                <p className="mt-[5px] mb-[6px] text-[21px] leading-[1.3]">
                  {item.text}
                </p>
              </div>
            )
          })}

          <div className="mt-[16px] border-l-[5px] border-[#468365] bg-[#e5eee6] px-[19px] py-[15px] text-[21px] leading-[1.3]">
            Alertas, reintentos y restauraciones trimestrales propuestas en
            entorno aislado.{' '}
            <button
              type="button"
              onClick={() => goToSlide(6)}
              className="cursor-pointer text-[17px] font-bold text-[#28674e] underline underline-offset-[3px] hover:text-[#143d32]"
            >
              D. S. 016 · arts. 48 y 51 ↗
            </button>
          </div>
        </div>

        <ZoomableFigure
          src={fig3VerificacionRestauracion}
          alt="Figura 3 / F2 · Verificación y restauración, pp. 40 y 74"
          caption="Figura 3 / F2 · Verificación y restauración, pp. 40 y 74 · Informe original"
          onZoom={onZoom}
          className="h-full max-h-[560px]"
        />
      </div>
    </SlideFrame>
  )
}

export function Slide11Offsite({ goToSlide }: SlideRenderContext) {
  const [viewFocus, setViewFocus] = useState<'both' | 'current' | 'proposed'>(
    'both',
  )

  return (
    <SlideFrame
      slideNumber={11}
      totalSlides={TOTAL}
      section="Respaldos"
      title="Separar las copias del sitio principal"
      footerLeft="Informe, tablas 14–15, 18–19 (pp. 46, 50, 54–55)."
    >
      <div className="mb-[14px] flex items-center gap-2">
        <span className="text-[14px] font-bold tracking-wider text-[#437160] uppercase">
          Comparar vista:
        </span>
        {(
          [
            { id: 'both', label: 'Comparativa completa' },
            { id: 'current', label: 'Solo situación actual' },
            { id: 'proposed', label: 'Solo propuesta' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setViewFocus(tab.id)}
            className={`cursor-pointer rounded-full px-3.5 py-1 text-[14px] font-semibold transition-colors ${
              viewFocus === tab.id
                ? 'bg-[#143d32] text-[#f8f7f2]'
                : 'border border-[#b9c8bd] bg-[#edf0e9] text-[#264e3f] hover:bg-[#dfe8de]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="grid min-h-0 grid-cols-2 items-stretch gap-[36px]">
        <div
          className={`transition-all duration-200 ${
            viewFocus === 'proposed' ? 'scale-[0.98] opacity-35' : 'opacity-100'
          }`}
        >
          <div className="mb-[12px] text-[17px] font-bold tracking-[1.4px] text-[#9c503e]">
            SITUACIÓN SIMULADA · H-04 / ALTA
          </div>
          <div className="min-h-[330px] border-2 border-[#ad6b58] bg-[#f2e7df] p-[22px]">
            <span className="mb-[20px] block text-center text-[22px] font-bold">
              Sede principal
            </span>
            <div className="border border-[#a6c0af] bg-white p-[15px] text-center text-[23px] font-bold">
              Servidor SIGA-HA
            </div>
            <div className="text-center text-[27px] leading-[1.4] text-[#9c503e]">
              ↓
            </div>
            <div className="border border-[#a6c0af] bg-[#e6eee3] p-[15px] text-center text-[23px] font-bold">
              NAS local
            </div>
            <div className="mt-[20px] text-center text-[18px] font-bold text-[#9c503e]">
              Exposición compartida ante incidentes de sede
            </div>
          </div>
        </div>

        <div
          className={`transition-all duration-200 ${
            viewFocus === 'current' ? 'scale-[0.98] opacity-35' : 'opacity-100'
          }`}
        >
          <div className="mb-[12px] text-[17px] font-bold tracking-[1.4px] text-[#427361]">
            PROPUESTA · DISEÑO A VALIDAR
          </div>
          <div className="min-h-[330px] border-2 border-[#609377] bg-[#e9efe5] p-[22px]">
            <span className="mb-[20px] block text-center text-[22px] font-bold">
              Sede principal
            </span>
            <div className="border border-[#a6c0af] bg-white p-[15px] text-center text-[23px] font-bold">
              Servidor + NAS
            </div>
            <div className="text-center text-[24px] leading-[1.5] font-semibold text-[#43775d]">
              ↓ copia protegida
            </div>
            <div className="border-2 border-dashed border-[#3c7c5e] bg-white p-[15px] text-center text-[23px] font-bold">
              Ubicación independiente
            </div>
            <small className="mt-[15px] block text-center text-[19px] text-[#285544]">
              Custodia · permisos · cifrado evaluado
            </small>
          </div>
        </div>
      </div>

      <div className="mt-[20px] border-l-[5px] border-[#468365] bg-[#e5eee6] px-[19px] py-[15px] text-[22px] leading-[1.3]">
        E-08 / BR-04 (NC): no basta con copiar fuera de sede; hay que demostrar
        una restauración desde esa copia.{' '}
        <button
          type="button"
          onClick={() => goToSlide(6)}
          className="cursor-pointer text-[17px] font-bold text-[#28674e] underline underline-offset-[3px] hover:text-[#143d32]"
        >
          D. S. 016 · arts. 48, 50 y 52 ↗
        </button>
      </div>
    </SlideFrame>
  )
}

const CONTINUITY_ITEMS = [
  {
    code: 'E-09 · CO-01',
    status: 'CP' as const,
    text: 'BIA preliminar; RPO y RTO sin aprobación.',
  },
  {
    code: 'E-10 · CO-02',
    status: 'CP' as const,
    text: 'Plan con responsables, pero suplencias y comunicaciones incompletas.',
  },
  {
    code: 'E-11 · CO-03',
    status: 'NC' as const,
    text: 'Ejercicio de mesa sin recuperación integral acreditada.',
  },
  {
    code: 'E-12 · CO-04',
    status: 'NC' as const,
    text: 'Servidor único; sin prueba documentada de apagado controlado de UPS.',
  },
]

export function Slide12Continuity({ goToSlide, onZoom }: SlideRenderContext) {
  const [selectedItem, setSelectedItem] = useState<string | null>(null)

  return (
    <SlideFrame
      slideNumber={12}
      totalSlides={TOTAL}
      section="Continuidad"
      title="Restablecer el servicio, no solo los datos"
      footerLeft="Informe, tablas 14–15 y 18 (pp. 46, 50, 54)."
    >
      <div className="grid h-full min-h-0 grid-cols-[1.05fr_0.95fr] items-start gap-[36px]">
        <div className="min-w-0">
          <div className="mb-[10px] text-[17px] font-bold tracking-[1.4px] text-[#427361]">
            H-05 · PRIORIDAD ALTA
          </div>

          {CONTINUITY_ITEMS.map((item) => {
            const isSelected = selectedItem === item.code
            return (
              <div
                key={item.code}
                role="button"
                tabIndex={0}
                onClick={() => setSelectedItem(isSelected ? null : item.code)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    setSelectedItem(isSelected ? null : item.code)
                  }
                }}
                className={`mt-[10px] cursor-pointer border-t border-[#c1d0c3] px-2 pt-[10px] pb-1 transition-colors ${
                  isSelected ? 'bg-[#e5eee6]' : 'hover:bg-[#edf1e9]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <strong className="text-[21px] text-[#285544]">
                    {item.code}
                  </strong>
                  <span
                    className={`rounded px-2 py-0.5 text-[14px] font-bold ${STATUS_PILL[item.status]}`}
                  >
                    {item.status}
                  </span>
                </div>
                <p className="mt-[5px] mb-[6px] text-[21px] leading-[1.3]">
                  {item.text}
                </p>
              </div>
            )
          })}

          <div className="mt-[16px] border-l-[5px] border-[#468365] bg-[#e5eee6] px-[19px] py-[15px] text-[21px] leading-[1.3]">
            Aprobar BIA, RTO/RPO, plan, suplencias y ejercicios semestrales
            propuestos.{' '}
            <button
              type="button"
              onClick={() => goToSlide(6)}
              className="cursor-pointer text-[17px] font-bold text-[#28674e] underline underline-offset-[3px] hover:text-[#143d32]"
            >
              D. S. 126 · arts. 14 y 18; ISO 22301 ↗
            </button>
          </div>
        </div>

        <ZoomableFigure
          src={fig4ContingenciaRecuperacion}
          alt="Figura 4 / F3 · Contingencia y recuperación, pp. 41 y 75"
          caption="Figura 4 / F3 · Contingencia y recuperación, pp. 41 y 75 · Informe original"
          onZoom={onZoom}
          className="h-full max-h-[560px]"
        />
      </div>
    </SlideFrame>
  )
}
