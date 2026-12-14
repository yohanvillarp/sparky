import {
  Bot,
  CheckCircle2,
  Cloud,
  Database,
  ExternalLink,
  FolderArchive,
  GitBranch,
  Globe,
  Layers,
  Lock,
  Server,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from 'lucide-react'
import { useState } from 'react'
import arquitecturaInforme from '@/shared/assets/exposiciones/03-cauce-typo3/arquitectura-informe.png'
import organigramaInforme from '@/shared/assets/exposiciones/03-cauce-typo3/organigrama-informe.png'
import {
  SlideFrame,
  type SlideRenderContext,
  ZoomableFigure,
} from '@/widgets/presentation-viewer'
import {
  CAUCE_BRAND,
  CAUCE_FOOTER_PREFIX,
  CAUCE_FRAME_THEME,
  CAUCE_TOTAL_SLIDES,
} from '../../model/theme'

/* ==========================================================================
   SLIDE 05 — IMPLEMENTACIÓN EN TYPO3 14.3 Y DESPLIEGUE EN MICROSOFT AZURE
   ========================================================================== */
interface CmsCapability {
  id: 'layout' | 'registros' | 'fal' | 'workspaces'
  name: string
  short: string
  detail: string
}

const CMS_CAPABILITIES: CmsCapability[] = [
  {
    id: 'layout',
    name: 'Layout',
    short: 'Estructura de páginas y componentes',
    detail:
      'Organiza bloques editoriales reutilizables en los siete portales manteniendo coherencia visual y edición directa.',
  },
  {
    id: 'registros',
    name: 'Registros',
    short: 'Catálogos y datos estructurados',
    detail:
      'Administra incidencias ciudadanas, documentos de transparencia, servicios, agenda y atractivos como datos tipados.',
  },
  {
    id: 'fal',
    name: 'FAL',
    short: 'File Abstraction Layer (público y privado)',
    detail:
      'Gestiona fotografías, evidencias y documentos PDF en volúmenes persistentes con separación de almacenamiento público y privado.',
  },
  {
    id: 'workspaces',
    name: 'Workspaces',
    short: 'Edición, revisión y publicación',
    detail:
      'Permite preparar y validar cambios con permisos diferenciados antes de publicarlos en producción.',
  },
]

export function Slide05TechArchitecture({ onZoom }: SlideRenderContext) {
  const [selectedCap, setSelectedCap] = useState<CmsCapability['id']>('layout')
  const active =
    CMS_CAPABILITIES.find((c) => c.id === selectedCap) ?? CMS_CAPABILITIES[0]

  return (
    <SlideFrame
      slideNumber={5}
      totalSlides={CAUCE_TOTAL_SLIDES}
      section="Implementación técnica"
      brand={CAUCE_BRAND}
      title="Capacidades de TYPO3 14.3 y despliegue en Microsoft Azure"
      footerLeft="Informe Cauce, §3.2 y §3.3. Desarrollo con DDEV + GitHub; actualización de código mediante temporizador systemd."
      footerRightPrefix={CAUCE_FOOTER_PREFIX}
      dense
      theme={CAUCE_FRAME_THEME}
    >
      {/* Diagrama refinado de arquitectura de producción */}
      <div className="rounded-[6px] border border-[#C7D6CE] bg-white px-[22px] py-[16px]">
        <div className="mb-[12px] flex items-center justify-between gap-4">
          <span className="font-mono text-[12px] font-bold tracking-[1.2px] text-[#164E3E] uppercase">
            Arquitectura de producción · Microsoft Azure
          </span>
          <span className="rounded-[3px] bg-[#E8F0EB] px-3 py-0.5 font-mono text-[12px] font-semibold text-[#11382C]">
            VM Ubuntu 24.04 LTS · Standard B2s (2 vCPU · 4 GB RAM)
          </span>
        </div>

        <div className="grid grid-cols-[185px_auto_1fr] items-center gap-3">
          {/* Usuarios + Cloudflare DNS */}
          <div className="rounded-[5px] border border-[#C7D6CE] bg-[#F6F7F2] px-3.5 py-3 text-center">
            <Globe className="mx-auto mb-1 h-5 w-5 text-[#164E3E]" />
            <b className="block text-[16px] text-[#11382C]">Usuarios</b>
            <span className="block text-[12px] text-[#4F665D]">
              Navegador · 7 dominios
            </span>
            <span className="mt-1.5 inline-block rounded-[3px] bg-[#F4EAE0] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#6E481F]">
              DNS: Cloudflare
            </span>
          </div>

          <div className="flex flex-col items-center">
            <span className="font-mono text-[11px] font-bold text-[#164E3E]">
              HTTPS
            </span>
            <span className="font-mono text-[18px] text-[#A9743D]">→</span>
          </div>

          {/* Contenedor Azure / Docker Compose */}
          <div className="rounded-[5px] border-2 border-[#164E3E] bg-[#E8F0EB]/55 px-4 py-3">
            <div className="grid grid-cols-[1fr_auto_1.2fr_auto_1fr] items-center gap-2.5">
              <div className="rounded-[4px] border border-[#C7D6CE] bg-white px-3 py-2.5 text-center">
                <Lock className="mx-auto mb-1 h-4 w-4 text-[#164E3E]" />
                <b className="block text-[15px] text-[#11382C]">Caddy</b>
                <span className="block text-[12px] text-[#4F665D]">
                  Proxy inverso · TLS
                </span>
              </div>

              <span className="font-mono text-[16px] text-[#164E3E]">→</span>

              <div className="rounded-[4px] border border-[#11382C] bg-[#11382C] px-3.5 py-2.5 text-center text-[#F6F7F2]">
                <Server className="mx-auto mb-1 h-4 w-4 text-[#D6A56C]" />
                <b className="block text-[16px]">TYPO3 14.3</b>
                <span className="block font-mono text-[11px] text-[#7EC4A6]">
                  PHP 8.4 · Nginx · Multisitio
                </span>
              </div>

              <span className="font-mono text-[16px] text-[#164E3E]">→</span>

              <div className="rounded-[4px] border border-[#C7D6CE] bg-white px-3 py-2.5 text-center">
                <Database className="mx-auto mb-1 h-4 w-4 text-[#A9743D]" />
                <b className="block text-[15px] text-[#11382C]">MariaDB 11.8</b>
                <span className="block text-[12px] text-[#4F665D]">
                  Datos persistentes
                </span>
              </div>
            </div>

            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-[#C7D6CE] pt-2 font-mono text-[11px] text-[#4F665D]">
              <span className="inline-flex items-center gap-1.5">
                <Cloud className="h-3.5 w-3.5 text-[#164E3E]" />
                Docker Compose · volúmenes separados (BD y medios)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <GitBranch className="h-3.5 w-3.5 text-[#A9743D]" />
                DDEV → GitHub (main) → despliegue systemd
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Zona inferior: 4 capacidades TYPO3 interactivas + Figura 2 del informe */}
      <div className="mt-[14px] grid min-h-0 flex-1 grid-cols-[1.4fr_0.6fr] items-stretch gap-[18px]">
        <div className="flex flex-col justify-between rounded-[6px] border border-[#C7D6CE] bg-white p-[18px]">
          <div>
            <div className="mb-[10px] flex items-center justify-between">
              <span className="font-mono text-[12px] font-bold tracking-[1.2px] text-[#164E3E] uppercase">
                Módulos clave de TYPO3 14.3
              </span>
              <span className="font-mono text-[11px] text-[#4F665D]">
                Selecciona un módulo
              </span>
            </div>

            <div className="grid grid-cols-4 gap-2.5">
              {CMS_CAPABILITIES.map((cap) => {
                const isSelected = selectedCap === cap.id
                return (
                  <button
                    key={cap.id}
                    type="button"
                    onClick={() => setSelectedCap(cap.id)}
                    className={`cursor-pointer rounded-[4px] border px-3 py-2.5 text-left transition-colors ${
                      isSelected
                        ? 'border-[#164E3E] bg-[#11382C] text-[#F6F7F2]'
                        : 'border-[#C7D6CE] bg-[#F6F7F2] text-[#172B24] hover:border-[#164E3E]'
                    }`}
                  >
                    <b className="block text-[16px] font-semibold">
                      {cap.name}
                    </b>
                    <span
                      className={`mt-0.5 block text-[12px] leading-[1.3] ${
                        isSelected ? 'text-[#BBD1C7]' : 'text-[#4F665D]'
                      }`}
                    >
                      {cap.short}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="mt-[12px] flex items-center gap-3 rounded-[4px] border-l-[4px] border-[#164E3E] bg-[#E8F0EB] px-4 py-2.5">
            {selectedCap === 'fal' ? (
              <FolderArchive className="h-5 w-5 shrink-0 text-[#164E3E]" />
            ) : (
              <Layers className="h-5 w-5 shrink-0 text-[#164E3E]" />
            )}
            <p className="m-0 text-[15px] leading-[1.36] text-[#172B24]">
              <b className="mr-1.5 text-[#11382C]">{active.name}:</b>
              {active.detail}
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-center rounded-[6px] border border-[#C7D6CE] bg-white p-[12px]">
          <ZoomableFigure
            src={arquitecturaInforme}
            alt="Figura 2. Arquitectura simplificada de producción en Microsoft Azure."
            caption="Figura 2 del informe (Azure)"
            onZoom={onZoom}
            maxHeightClass="max-h-[135px]"
          />
        </div>
      </div>
    </SlideFrame>
  )
}

/* ==========================================================================
   SLIDE 06 — APIS DE IA CON VALIDACIÓN Y CONFIRMACIÓN HUMANA
   ========================================================================== */
interface AiFlowStep {
  id: 'entrada' | 'codigo' | 'ia' | 'validacion' | 'aprobacion'
  num: string
  title: string
  sub: string
  detail: string
  highlight?: boolean
}

const AI_FLOW_STEPS: AiFlowStep[] = [
  {
    id: 'entrada',
    num: '01',
    title: 'Consulta o evidencia',
    sub: 'Texto, foto, voz o PDF',
    detail:
      'El usuario consulta información territorial o registra una incidencia con fotografía, descripción escrita o dictada por voz y ubicación.',
  },
  {
    id: 'codigo',
    num: '02',
    title: 'Código convencional',
    sub: 'Búsqueda y reglas primero',
    detail:
      'Si la búsqueda convencional y las reglas del sistema resuelven la solicitud, no se invoca a ningún modelo externo.',
    highlight: true,
  },
  {
    id: 'ia',
    num: '03',
    title: 'IA opcional',
    sub: 'Meta / OpenAI desde servidor',
    detail:
      'Peticiones ejecutadas solo desde servidor con credenciales protegidas, límites de consumo, caché y alternativas ante fallos.',
  },
  {
    id: 'validacion',
    num: '04',
    title: 'Validación',
    sub: 'Identificadores y revisión',
    detail:
      'Control según operación: verificación contra recursos publicados, confirmación ciudadana de datos o revisión editorial.',
    highlight: true,
  },
  {
    id: 'aprobacion',
    num: '05',
    title: 'Decisión humana',
    sub: 'Ciudadano, moderador o editor',
    detail:
      'La persona confirma el reporte y el moderador o editor autoriza. Los modelos nunca publican contenidos ni modifican permisos.',
  },
]

export function Slide06AiIntegration() {
  const [selectedStep, setSelectedStep] =
    useState<AiFlowStep['id']>('codigo')
  const active =
    AI_FLOW_STEPS.find((s) => s.id === selectedStep) ?? AI_FLOW_STEPS[1]

  return (
    <SlideFrame
      slideNumber={6}
      totalSlides={CAUCE_TOTAL_SLIDES}
      section="Inteligencia artificial"
      brand={CAUCE_BRAND}
      title="APIs de IA opcionales con validación y decisión humana"
      footerLeft="Informe Cauce, §4.1–§4.3. Los modelos apoyan consulta, reporte y edición; nunca publican ni alteran permisos."
      footerRightPrefix={CAUCE_FOOTER_PREFIX}
      variant="dark"
      dense
      theme={CAUCE_FRAME_THEME}
    >
      {/* Flujo interactivo de 5 pasos (refinado desde flujo-ia.svg) */}
      <div className="rounded-[6px] border border-[#356656] bg-[#0D2C22] p-[18px]">
        <div className="mb-[12px] flex items-center justify-between gap-4">
          <span className="font-mono text-[12px] font-bold tracking-[1.2px] text-[#7EC4A6] uppercase">
            Flujo de intervención opcional de IA
          </span>
          <span className="font-mono text-[12px] text-[#D6A56C]">
            Regla: código convencional primero → confirmación humana al cierre
          </span>
        </div>

        <div className="grid grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr_auto_1fr] items-stretch gap-2">
          {AI_FLOW_STEPS.map((step, idx) => {
            const isSelected = selectedStep === step.id
            return (
              <div key={step.id} className="contents">
                <button
                  type="button"
                  onClick={() => setSelectedStep(step.id)}
                  className={`flex cursor-pointer flex-col justify-between rounded-[5px] border px-3 py-3 text-left transition-colors ${
                    isSelected
                      ? 'border-[#D6A56C] bg-[#164E3E] text-[#F6F7F2] ring-1 ring-[#D6A56C]'
                      : step.highlight
                        ? 'border-[#7EC4A6]/70 bg-[#18493A] text-[#F6F7F2] hover:border-[#D6A56C]'
                        : 'border-[#356656] bg-[#11382C] text-[#F6F7F2] hover:border-[#7EC4A6]'
                  }`}
                >
                  <span className="font-mono text-[11px] font-bold text-[#D6A56C]">
                    {step.num}
                  </span>
                  <b className="mt-1 block text-[16px] leading-snug font-semibold">
                    {step.title}
                  </b>
                  <span className="mt-1 block text-[12px] leading-[1.3] text-[#BBD1C7]">
                    {step.sub}
                  </span>
                </button>
                {idx < AI_FLOW_STEPS.length - 1 && (
                  <div className="flex items-center">
                    <span className="font-mono text-[16px] font-bold text-[#D6A56C]">
                      →
                    </span>
                  </div>
                )}
              </div>
            )
          })}
        </div>

        <div className="mt-[12px] rounded-[4px] border-l-[4px] border-[#D6A56C] bg-[#11382C] px-4 py-2.5 text-[14px] leading-[1.38] text-[#F6F7F2]">
          <b className="mr-2 font-mono text-[#D6A56C]">
            {active.num} · {active.title}:
          </b>
          {active.detail}
        </div>
      </div>

      {/* Dos proveedores claramente diferenciados */}
      <div className="mt-[14px] grid min-h-0 flex-1 grid-cols-2 gap-[18px]">
        <div className="flex flex-col justify-between rounded-[6px] border border-[#356656] bg-[#18493A] p-[20px]">
          <div>
            <div className="mb-2 flex items-center justify-between">
              <span className="inline-flex items-center gap-2 font-mono text-[12px] font-bold tracking-[1.2px] text-[#7EC4A6] uppercase">
                <Sparkles className="h-4 w-4" />
                Meta · Búsqueda y asistencia multimodal
              </span>
              <span className="rounded-[3px] bg-[#11382C] px-2.5 py-0.5 font-mono text-[11px] text-[#D6A56C]">
                Muse Spark + SAM
              </span>
            </div>
            <ul className="mt-3 mb-0 list-none space-y-2 p-0 text-[15px] leading-[1.38] text-[#F6F7F2]">
              <li className="border-l-2 border-[#7EC4A6] pl-3">
                <b>Consulta ciudadana:</b> búsqueda asistida de información
                territorial, trámites, documentos y atractivos turísticos.
              </li>
              <li className="border-l-2 border-[#7EC4A6] pl-3">
                <b>Participación multimodal:</b> sugerencia de clasificación de
                incidencias, transcripción de voz y análisis/segmentación de
                fotografías mediante <b>SAM</b>.
              </li>
            </ul>
          </div>
          <span className="mt-3 block font-mono text-[11px] text-[#BBD1C7]">
            Confirmación del ciudadano + autorización del moderador
          </span>
        </div>

        <div className="flex flex-col justify-between rounded-[6px] border border-[#356656] bg-[#18493A] p-[20px]">
          <div>
            <div className="mb-2 flex items-center justify-between">
              <span className="inline-flex items-center gap-2 font-mono text-[12px] font-bold tracking-[1.2px] text-[#D6A56C] uppercase">
                <Bot className="h-4 w-4" />
                OpenAI · Asistencia editorial en TYPO3
              </span>
              <span className="rounded-[3px] bg-[#11382C] px-2.5 py-0.5 font-mono text-[11px] text-[#7EC4A6]">
                Responses API · gpt-5.4-mini
              </span>
            </div>
            <ul className="mt-3 mb-0 list-none space-y-2 p-0 text-[15px] leading-[1.38] text-[#F6F7F2]">
              <li className="border-l-2 border-[#D6A56C] pl-3">
                <b>Apoyo a editores:</b> mejora de redacción y elaboración de
                resúmenes dentro del flujo editorial de TYPO3.
              </li>
              <li className="border-l-2 border-[#D6A56C] pl-3">
                <b>Control estricto:</b> cada sugerencia queda sujeta a revisión
                y aprobación humana; distintivos claros indican cuándo intervino
                un modelo.
              </li>
            </ul>
          </div>
          <span className="mt-3 block font-mono text-[11px] text-[#BBD1C7]">
            Credenciales en servidor · límites de consumo · caché y fallback
          </span>
        </div>
      </div>

      {/* Garantía de control humano */}
      <div className="mt-[12px] flex items-center justify-between gap-4 rounded-[4px] border border-[#D6A56C]/60 bg-[#0D2C22] px-4 py-2 text-[14px] text-[#F6F7F2]">
        <span className="inline-flex items-center gap-2 font-medium">
          <UserCheck className="h-4 w-4 shrink-0 text-[#D6A56C]" />
          Los modelos de IA no publican contenidos automáticamente ni modifican
          permisos en TYPO3.
        </span>
      </div>
    </SlideFrame>
  )
}

/* ==========================================================================
   SLIDE 07 — PUENTE PARA DEMOSTRACIÓN EN VIVO Y CIERRE
   ========================================================================== */
const DEMO_STEPS = [
  {
    num: '01',
    title: 'Portal corporativo Cauce',
    detail:
      'Abrir cauce.nikelyh.com, mostrar el selector de los siete portales y el propósito territorial.',
  },
  {
    num: '02',
    title: 'Participación y Transparencia',
    detail:
      'Mostrar un caso público ya autorizado en Participación (sin enviar pruebas innecesarias) y documentos/indicadores con procedencia en Transparencia.',
  },
  {
    num: '03',
    title: 'Backend TYPO3 14.3 (sesión preparada)',
    detail:
      'Recorrer Layout, Registros y archivos FAL; explicar el flujo Edición → Revisión → Publicación.',
  },
  {
    num: '04',
    title: 'Criterios de IA y estado de verificación',
    detail:
      'Explicar Meta y OpenAI, sus validaciones y qué funciones están comprobadas en Azure frente a las pendientes de confirmar en producción.',
  },
]

export function Slide07DemoAndClose({ onZoom }: SlideRenderContext) {
  return (
    <SlideFrame
      slideNumber={7}
      totalSlides={CAUCE_TOTAL_SLIDES}
      section="Demostración en vivo"
      brand={CAUCE_BRAND}
      title="Recorrido funcional en Cauce y backend TYPO3"
      footerLeft="Acceso administrativo mediante credenciales privadas (no almacenadas en la presentación). Informe Cauce, §4.4."
      footerRightPrefix={CAUCE_FOOTER_PREFIX}
      variant="dark"
      dense
      theme={CAUCE_FRAME_THEME}
    >
      <div className="grid min-h-0 flex-1 grid-cols-[1.24fr_0.96fr] items-stretch gap-[28px]">
        {/* Izquierda: 4 pasos claros de la demostración */}
        <div className="flex flex-col justify-between rounded-[6px] border border-[#356656] bg-[#0D2C22] p-[22px]">
          <div>
            <span className="mb-[14px] block font-mono text-[12px] font-bold tracking-[1.2px] text-[#7EC4A6] uppercase">
              Guion de demostración en vivo (2–3 min)
            </span>

            <ol className="m-0 list-none space-y-[12px] p-0">
              {DEMO_STEPS.map((step) => (
                <li
                  key={step.num}
                  className="flex items-start gap-3.5 rounded-[4px] border border-[#356656] bg-[#11382C] px-4 py-3"
                >
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#D6A56C] font-mono text-[12px] font-bold text-[#11382C]">
                    {step.num}
                  </span>
                  <div className="min-w-0">
                    <b className="block text-[17px] leading-snug text-[#F6F7F2]">
                      {step.title}
                    </b>
                    <p className="mt-0.5 mb-0 text-[14px] leading-[1.36] text-[#BBD1C7]">
                      {step.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-[12px] rounded-[4px] border-l-[4px] border-[#D6A56C] bg-[#18493A] px-4 py-2.5 text-[13px] leading-[1.38] text-[#F6F7F2]">
            <b>Estado de verificación:</b> despliegue, almacenamiento privado y
            búsqueda asistida comprobados en Azure; pruebas previas de
            integración multimodal y editorial pendientes de confirmar junto con
            perfiles en producción.
          </div>
        </div>

        {/* Derecha: enlaces directos + respaldo visual + cierre integrador */}
        <div className="flex flex-col justify-between gap-[14px]">
          <div className="rounded-[6px] border border-[#356656] bg-[#18493A] p-[20px]">
            <span className="mb-[12px] block font-mono text-[12px] font-bold tracking-[1.2px] text-[#D6A56C] uppercase">
              Accesos directos para la demo
            </span>

            <div className="space-y-2.5">
              {[
                {
                  label: 'Portal corporativo Cauce',
                  url: 'https://cauce.nikelyh.com/',
                  note: 'Inicio y selector de los 7 sitios',
                },
                {
                  label: 'Backend TYPO3 14.3',
                  url: 'https://cauce.nikelyh.com/typo3/login',
                  note: 'Acceso con sesión preparada previamente',
                },
                {
                  label: 'Repositorio del proyecto',
                  url: 'https://github.com/yohanvillarp/tambored',
                  note: 'Código fuente, Docker Compose y DDEV',
                },
              ].map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 rounded-[4px] border border-[#356656] bg-[#11382C] px-4 py-2.5 text-[#F6F7F2] transition-colors hover:border-[#D6A56C]"
                >
                  <div className="min-w-0">
                    <b className="block text-[15px] font-semibold">
                      {link.label}
                    </b>
                    <span className="block truncate font-mono text-[12px] text-[#7EC4A6]">
                      {link.url.replace('https://', '')}
                    </span>
                  </div>
                  <ExternalLink className="h-4 w-4 shrink-0 text-[#D6A56C]" />
                </a>
              ))}
            </div>

            <div className="mt-3 flex items-center gap-2 border-t border-[#356656] pt-2.5">
              <button
                type="button"
                onClick={() =>
                  onZoom({
                    src: arquitecturaInforme,
                    alt: 'Figura 2. Arquitectura simplificada de producción en Azure.',
                    caption:
                      'Respaldo visual: Arquitectura de producción en Microsoft Azure.',
                  })
                }
                className="cursor-pointer rounded-[4px] border border-[#356656] bg-[#11382C] px-3 py-1.5 font-mono text-[11px] text-[#BBD1C7] hover:border-[#7EC4A6] hover:text-white"
              >
                Respaldo: Arquitectura ↗
              </button>
              <button
                type="button"
                onClick={() =>
                  onZoom({
                    src: organigramaInforme,
                    alt: 'Figura 1. Organigrama funcional propuesto para Cauce.',
                    caption:
                      'Respaldo visual: Organigrama funcional propuesto para Cauce.',
                  })
                }
                className="cursor-pointer rounded-[4px] border border-[#356656] bg-[#11382C] px-3 py-1.5 font-mono text-[11px] text-[#BBD1C7] hover:border-[#7EC4A6] hover:text-white"
              >
                Respaldo: Organigrama ↗
              </button>
            </div>
          </div>

          {/* Cierre integrador: 4 pilares conectados */}
          <div className="rounded-[6px] border-2 border-[#D6A56C] bg-[#0D2C22] p-[20px]">
            <div className="mb-2.5 flex items-center gap-2 font-mono text-[12px] font-bold tracking-[1.2px] text-[#D6A56C] uppercase">
              <ShieldCheck className="h-4 w-4" />
              Síntesis del proyecto
            </div>

            <div className="grid grid-cols-2 gap-2 text-[14px] font-medium text-[#F6F7F2]">
              {[
                'Corporación territorial ficticia',
                '7 portales bajo 1 instancia',
                'TYPO3 14.3 + Azure + Caddy',
                'IA de apoyo con control humano',
              ].map((pillar) => (
                <div
                  key={pillar}
                  className="flex items-center gap-2 rounded-[4px] bg-[#18493A] px-3 py-2"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#7EC4A6]" />
                  <span>{pillar}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SlideFrame>
  )
}
