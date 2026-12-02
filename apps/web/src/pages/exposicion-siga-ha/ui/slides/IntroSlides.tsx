import { useState } from 'react'
import escudoUnamad from '@/shared/assets/exposiciones/01-siga-ha/escudo-unamad.png'
import fachadaIestha from '@/shared/assets/exposiciones/01-siga-ha/fachada-iestha.jpeg'
import fig1MapaFuncional from '@/shared/assets/exposiciones/01-siga-ha/fig-1-mapa-funcional.png'
import figA1Organigrama from '@/shared/assets/exposiciones/01-siga-ha/fig-a1-organigrama.png'
import { AnimatedCounter } from '@/shared/ui'
import {
  SlideFrame,
  type SlideRenderContext,
  ZoomableFigure,
} from '@/widgets/presentation-viewer'

const TOTAL = 16

export function Slide01Cover({ goToSlide }: SlideRenderContext) {
  return (
    <SlideFrame
      slideNumber={1}
      totalSlides={TOTAL}
      section="Apertura"
      title="Auditoría de sistemas"
      footerLeft="Informe, pp. 1–5."
      variant="cover"
    >
      <div className="grid grid-cols-[1fr_320px] items-center gap-[55px]">
        <div>
          <div className="mb-[12px] text-[17px] font-bold tracking-[1.4px] text-[#b9d3b9]">
            INFORME ACADÉMICO · 2026
          </div>
          <h1 className="mt-[16px] mb-[24px] text-[62px] leading-[1.05] font-bold tracking-[-2.5px]">
            Auditoría de los controles de acceso, respaldo y continuidad
            operativa
          </h1>
          <p className="text-[25px] leading-[1.35] text-[#e4ede1]">
            Sistema Integrado de Gestión Académica (SIGA-HA)
            <br />
            Instituto de Educación Superior Tecnológico Horizonte Amazónico
          </p>

          <div className="mt-[32px] flex gap-[35px]">
            <div>
              <small className="mb-[7px] block text-[13px] tracking-[1.5px] text-[#accbbb]">
                AUTOR
              </small>
              <b className="block text-[18px] leading-[1.3]">
                Yohan Nikel Villar Presentación
              </b>
            </div>
            <div>
              <small className="mb-[7px] block text-[13px] tracking-[1.5px] text-[#accbbb]">
                DOCENTE
              </small>
              <b className="block text-[18px] leading-[1.3]">
                Mg. Ing. Francisco Javier Tineo Vilchez
              </b>
            </div>
          </div>

          <div className="mt-[28px] flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => goToSlide(1)}
              className="cursor-pointer rounded border border-[#9bbf9e] bg-[#245344] px-4 py-2 text-[15px] font-semibold text-[#f8f7f2] transition-colors hover:bg-[#316856]"
            >
              Comenzar exposición →
            </button>
            <button
              type="button"
              onClick={() => goToSlide(7)}
              className="cursor-pointer rounded border border-[#628577] px-4 py-2 text-[15px] font-medium text-[#d9e4db] transition-colors hover:bg-[#1e4b3d]"
            >
              Ir a resultados (Slide 08)
            </button>
          </div>
        </div>

        <aside className="flex flex-col justify-center self-stretch border-l border-[#739180] p-[24px]">
          <img
            src={escudoUnamad}
            alt="Escudo UNAMAD"
            className="mb-[20px] h-[125px] w-[100px] bg-[#f8f7f2] object-contain p-[5px]"
          />
          <b className="text-[30px] tracking-[2px]">UNAMAD</b>
          <p className="mt-[8px] mb-[14px] text-[20px] leading-[1.32] text-[#d9e4db]">
            Facultad de Ingeniería
            <br />
            Ingeniería de Sistemas e Informática
          </p>
          <div className="my-[10px] h-px bg-[#739180]" />
          <p className="mt-[8px] text-[20px] leading-[1.32] text-[#d9e4db]">
            Puerto Maldonado
            <br />
            Noviembre de 2026
          </p>
        </aside>
      </div>
    </SlideFrame>
  )
}

export function Slide02Institution({ onZoom }: SlideRenderContext) {
  return (
    <SlideFrame
      slideNumber={2}
      totalSlides={TOTAL}
      section="Contexto"
      title="La institución auditada"
      footerLeft="Informe, tabla 1 (p. 11) y anexo A (p. 59)."
    >
      <div className="grid min-h-0 grid-cols-[1.1fr_0.9fr] items-start gap-[36px]">
        <div className="min-w-0">
          <div className="mb-[12px] text-[17px] font-bold tracking-[1.4px] text-[#427361]">
            IESTHA · INSTITUCIÓN PRIVADA FICTICIA
          </div>
          <p className="mb-[22px] max-w-[1180px] text-[32px] leading-[1.25] font-semibold">
            Formación tecnológica en Puerto Maldonado, Madre de Dios.
          </p>

          <div className="my-[20px] grid grid-cols-3 gap-[20px]">
            <div className="border-t-[3px] border-[#377a63] pt-[10px]">
              <b className="block text-[58px] leading-none tracking-[-2px] text-[#163a30] tabular-nums">
                <AnimatedCounter value={600} />
              </b>
              <small className="mt-[7px] block text-[19px] text-[#53665d]">
                Estudiantes
              </small>
            </div>
            <div className="border-t-[3px] border-[#377a63] pt-[10px]">
              <b className="block text-[58px] leading-none tracking-[-2px] text-[#163a30] tabular-nums">
                <AnimatedCounter value={35} />
              </b>
              <small className="mt-[7px] block text-[19px] text-[#53665d]">
                Docentes
              </small>
            </div>
            <div className="border-t-[3px] border-[#377a63] pt-[10px]">
              <b className="block text-[58px] leading-none tracking-[-2px] text-[#163a30] tabular-nums">
                <AnimatedCounter value={15} />
              </b>
              <small className="mt-[7px] block text-[19px] text-[#53665d]">
                Administrativos
              </small>
            </div>
          </div>

          <p className="mb-[14px] text-[19px] leading-[1.35] text-[#53665d]">
            Programas: Desarrollo de Sistemas de Información, Administración de
            Empresas y Contabilidad.
          </p>

          <ZoomableFigure
            src={figA1Organigrama}
            alt="Figura A1 · Organigrama institucional, p. 59"
            caption="Figura A1 · Organigrama institucional, p. 59 · Informe original"
            onZoom={onZoom}
            maxHeightClass="max-h-[170px]"
          />
        </div>

        <figure className="m-0 flex flex-col justify-center self-stretch">
          <button
            type="button"
            onClick={() =>
              onZoom({
                src: fachadaIestha,
                alt: 'Representación ilustrativa de la fachada ficticia del IESTHA',
                caption: 'Imagen referencial generada · institución ficticia',
              })
            }
            className="cursor-pointer overflow-hidden border border-[#d3dbd2] transition-all hover:border-[#377a63] hover:shadow-md"
          >
            <img
              src={fachadaIestha}
              alt="Representación ilustrativa de la fachada ficticia del IESTHA"
              className="aspect-[1.4] w-full object-cover"
            />
          </button>
          <figcaption className="mt-[8px] text-[15px] text-[#526a5e]">
            Imagen referencial generada · institución ficticia
          </figcaption>
        </figure>
      </div>
    </SlideFrame>
  )
}

type InfraNodeId = 'users' | 'host' | 'vm01' | 'vm02' | 'nas' | 'support'

const INFRA_DETAILS: Record<
  InfraNodeId,
  { title: string; summary: string; riskTone?: boolean }
> = {
  users: {
    title: 'Usuarios · HTTPS',
    summary:
      'Estudiantes, docentes y personal administrativo acceden vía web. Requiere control de cuentas, roles y autenticación segura (CA).',
  },
  host: {
    title: 'Servidor físico único (Punto único de fallo)',
    summary:
      'Concentra tanto la aplicación web como la base de datos. Una falla física detiene por completo el SIGA-HA (RP-05 / H-05).',
    riskTone: true,
  },
  vm01: {
    title: 'VM 01 · Linux · Nginx · SIGA-HA',
    summary:
      'Aloja la aplicación académica (matrícula, notas, asistencia, actas). Su integridad depende de permisos y bitácoras revisadas.',
  },
  vm02: {
    title: 'VM 02 · PostgreSQL',
    summary:
      'Base de datos central con registros académicos y datos personales sujetos a la Ley 29733 y D. S. 016-2024-JUS.',
  },
  nas: {
    title: 'NAS local · Copias en la misma sede',
    summary:
      'Almacena respaldos diarios en el mismo recinto que el servidor: exposición compartida ante siniestros físicos (RP-04 / H-04).',
    riskTone: true,
  },
  support: {
    title: 'Red institucional · Internet · UPS',
    summary:
      'Dependencias operativas críticas. La UPS no cuenta con prueba documentada de apagado controlado ni equivale a un plan de continuidad.',
    riskTone: true,
  },
}

export function Slide03System({ onZoom }: SlideRenderContext) {
  const [selectedNode, setSelectedNode] = useState<InfraNodeId | null>(null)
  const activeDetail = selectedNode ? INFRA_DETAILS[selectedNode] : null

  return (
    <SlideFrame
      slideNumber={3}
      totalSlides={TOTAL}
      section="Contexto"
      title="SIGA-HA: sistema y dependencias"
      footerLeft="Informe, sección 1.2, tabla 2 y figura 1 (pp. 12–16)."
    >
      <div className="grid min-h-0 grid-cols-2 items-start gap-[36px]">
        <div className="min-w-0">
          <div className="border border-[#b9cbbf] px-[18px] py-[12px] text-center">
            <button
              type="button"
              onClick={() =>
                setSelectedNode(selectedNode === 'users' ? null : 'users')
              }
              className={`w-full cursor-pointer border p-[11px] text-center text-[22px] font-bold transition-all ${
                selectedNode === 'users'
                  ? 'border-[#143d32] bg-[#e5eee6] ring-2 ring-[#377a63]'
                  : 'border-[#a6c0af] bg-white hover:border-[#377a63]'
              }`}
            >
              Usuarios · HTTPS
            </button>

            <div className="text-center text-[22px] leading-[1.15] text-[#43775d]">
              ↓
            </div>

            <div
              className={`border-2 p-[8px_12px_12px] transition-all ${
                selectedNode === 'host'
                  ? 'border-[#8a3e2d] bg-[#f7eae4] ring-2 ring-[#ad6b58]'
                  : 'border-[#9d5541]'
              }`}
            >
              <button
                type="button"
                onClick={() =>
                  setSelectedNode(selectedNode === 'host' ? null : 'host')
                }
                className="mb-[8px] block w-full cursor-pointer text-center text-[18px] font-bold text-[#9d5541] hover:underline"
              >
                Servidor físico único
              </button>
              <div className="flex items-stretch gap-[12px]">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedNode(selectedNode === 'vm01' ? null : 'vm01')
                  }
                  className={`flex-1 cursor-pointer p-[10px] text-center transition-all ${
                    selectedNode === 'vm01'
                      ? 'bg-[#cfe2d5] ring-2 ring-[#377a63]'
                      : 'bg-[#e4ebe3] hover:bg-[#d8e5d8]'
                  }`}
                >
                  <b className="block text-[23px]">VM 01</b>
                  <small className="mt-[4px] block text-[18px] leading-[1.25]">
                    Linux · Nginx
                    <br />
                    Aplicación SIGA-HA
                  </small>
                </button>
                <div className="self-center text-[23px]">↔</div>
                <button
                  type="button"
                  onClick={() =>
                    setSelectedNode(selectedNode === 'vm02' ? null : 'vm02')
                  }
                  className={`flex-1 cursor-pointer p-[10px] text-center transition-all ${
                    selectedNode === 'vm02'
                      ? 'bg-[#cfe2d5] ring-2 ring-[#377a63]'
                      : 'bg-[#e4ebe3] hover:bg-[#d8e5d8]'
                  }`}
                >
                  <b className="block text-[23px]">VM 02</b>
                  <small className="mt-[4px] block text-[18px] leading-[1.25]">
                    PostgreSQL
                  </small>
                </button>
              </div>
            </div>

            <div className="text-center text-[22px] leading-[1.15] text-[#43775d]">
              ↓
            </div>

            <button
              type="button"
              onClick={() =>
                setSelectedNode(selectedNode === 'nas' ? null : 'nas')
              }
              className={`w-full cursor-pointer border p-[11px] text-center text-[22px] font-bold transition-all ${
                selectedNode === 'nas'
                  ? 'border-[#8a3e2d] bg-[#f2e7df] ring-2 ring-[#ad6b58]'
                  : 'border-[#a6c0af] bg-[#e6eee3] hover:border-[#377a63]'
              }`}
            >
              NAS local · copias
            </button>

            <button
              type="button"
              onClick={() =>
                setSelectedNode(selectedNode === 'support' ? null : 'support')
              }
              className={`mt-[8px] w-full cursor-pointer rounded py-1 text-[17px] transition-colors ${
                selectedNode === 'support'
                  ? 'bg-[#f2e7df] font-semibold text-[#8a3e2d]'
                  : 'text-[#587063] hover:bg-[#edf0e9]'
              }`}
            >
              Red institucional · Internet · UPS
            </button>
          </div>

          <div
            className={`mt-[12px] border-l-[5px] px-[16px] py-[10px] text-[17px] leading-[1.28] transition-colors ${
              activeDetail?.riskTone
                ? 'border-[#9d5541] bg-[#f4e7e1] text-[#5e291d]'
                : 'border-[#468365] bg-[#e5eee6] text-[#17312a]'
            }`}
          >
            {activeDetail ? (
              <>
                <b className="block text-[17px]">{activeDetail.title}</b>
                <span>{activeDetail.summary}</span>
              </>
            ) : (
              <>
                Un único servidor y las copias en la misma sede concentran el
                riesgo.{' '}
                <span className="text-[16px] text-[#437160]">
                  (Haz clic en cualquier componente para inspeccionar)
                </span>
              </>
            )}
          </div>
        </div>

        <div className="min-w-0">
          <ZoomableFigure
            src={fig1MapaFuncional}
            alt="Figura 1 · Mapa funcional, p. 16"
            caption="Figura 1 · Mapa funcional, p. 16 · Informe original"
            onZoom={onZoom}
            maxHeightClass="max-h-[335px]"
          />
          <p className="mt-[14px] text-[19px] leading-[1.35] text-[#53665d]">
            Matrícula, notas, asistencia, actas y reportes dependen de la
            disponibilidad y la integridad del sistema.
          </p>
        </div>
      </div>
    </SlideFrame>
  )
}

const SCOPE_DOMAINS = [
  {
    code: 'CA · Acceso',
    description:
      'Ciclo de cuentas, mínimo privilegio, autenticación y bitácoras.',
    criteria: '4 criterios (CA-01 a CA-04) · Instrumento I-01',
    targetSlide: 8,
  },
  {
    code: 'BR · Respaldo',
    description:
      'Procedimiento, ejecución, restauración y separación de copias.',
    criteria: '4 criterios (BR-01 a BR-04) · Instrumento I-02',
    targetSlide: 9,
  },
  {
    code: 'CO · Continuidad',
    description: 'BIA, contingencia, pruebas y dependencias críticas.',
    criteria: '4 criterios (CO-01 a CO-04) · Instrumento I-03',
    targetSlide: 11,
  },
] as const

export function Slide04Scope({ goToSlide }: SlideRenderContext) {
  const [selectedDomain, setSelectedDomain] = useState<string | null>(null)

  return (
    <SlideFrame
      slideNumber={4}
      totalSlides={TOTAL}
      section="Alcance"
      title="¿Qué se buscó evaluar?"
      footerLeft="Informe, secciones 1.4–1.7 (pp. 19–25); tabla 6 (pp. 31–32)."
    >
      <p className="mb-[24px] max-w-[1180px] text-[32px] leading-[1.25] font-semibold">
        Evaluar el estado de los controles del SIGA-HA frente a criterios
        definidos y sustentar mejoras basadas en evidencia.
      </p>

      <div className="mt-[12px] mb-[20px] grid grid-cols-3 gap-[24px]">
        {SCOPE_DOMAINS.map((domain) => {
          const isSelected = selectedDomain === domain.code
          return (
            <div
              key={domain.code}
              onClick={() =>
                setSelectedDomain(isSelected ? null : domain.code)
              }
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  setSelectedDomain(isSelected ? null : domain.code)
                }
              }}
              className={`cursor-pointer border-t-[3px] px-[16px] pt-[16px] pb-[14px] transition-all ${
                isSelected
                  ? 'border-[#143d32] bg-[#dfeae1] shadow-md'
                  : 'border-[#3b826a] bg-[#edf0e9] hover:bg-[#e4ece3]'
              }`}
            >
              <b className="block text-[25px] leading-[1.15] text-[#163a30]">
                {domain.code}
              </b>
              <p className="mt-[10px] mb-0 text-[22px] leading-[1.32]">
                {domain.description}
              </p>
              <div className="mt-[12px] flex items-center justify-between border-t border-[#c6cfc8] pt-[8px] text-[15px] text-[#437160]">
                <span>{domain.criteria}</span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    goToSlide(domain.targetSlide)
                  }}
                  className="cursor-pointer font-bold text-[#28674e] underline underline-offset-2 hover:text-[#143d32]"
                >
                  Ver hallazgos ↗
                </button>
              </div>
            </div>
          )
        })}
      </div>

      <div className="my-[14px] h-px bg-[#b9c8bd]" />

      <div className="grid grid-cols-2 gap-[36px]">
        <div>
          <h3 className="mt-[10px] mb-[11px] text-[27px] leading-[1.15] font-bold text-[#173f33]">
            Dentro del alcance
          </h3>
          <p className="text-[24px] leading-[1.32]">
            Aplicación web, PostgreSQL, servidor, NAS, red y UPS vinculados al
            SIGA-HA.
          </p>
        </div>
        <div>
          <h3 className="mt-[10px] mb-[11px] text-[27px] leading-[1.15] font-bold text-[#173f33]">
            Fuera del alcance
          </h3>
          <p className="text-[24px] leading-[1.32]">
            Auditoría financiera, pedagógica, pruebas ofensivas y certificación
            formal.
          </p>
        </div>
      </div>
    </SlideFrame>
  )
}
