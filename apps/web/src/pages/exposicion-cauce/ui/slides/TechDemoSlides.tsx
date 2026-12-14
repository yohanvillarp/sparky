import {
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
  UserCheck,
} from 'lucide-react'
import { useState } from 'react'
import arquitecturaInforme from '@/shared/assets/exposiciones/03-cauce-typo3/arquitectura-informe.png'
import metaBrandOfficial from '@/shared/assets/exposiciones/03-cauce-typo3/meta-brand-official.svg'
import openaiBlossomWhite from '@/shared/assets/exposiciones/03-cauce-typo3/openai-blossom-white.svg'
import openaiWordmarkWhite from '@/shared/assets/exposiciones/03-cauce-typo3/openai-wordmark-white.svg'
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
   SLIDE 06 — CUATRO MODELOS DE IA, DOS PROVEEDORES (META Y OPENAI)
   ========================================================================== */
interface AiModelEntry {
  id: 'sam-3.1' | 'muse-spark-1.3' | 'muse-voice-transcribe-1.0' | 'gpt-5.4-mini'
  provider: 'Meta' | 'OpenAI'
  name: string
  techId: string
  shortUse: string
  detail: string
  control: string
}

const AI_MODELS: AiModelEntry[] = [
  {
    id: 'sam-3.1',
    provider: 'Meta',
    name: 'SAM 3.1',
    techId: 'sam-3.1',
    shortUse: 'Segmentación fotográfica por concepto (residuos, baches) en Participación.',
    detail:
      'Segmentación opcional de fotografías ciudadanas para localizar zonas por concepto (p. ej. residuos o baches). No mide dimensiones físicas.',
    control: 'Confirmación ciudadana + revisión del moderador',
  },
  {
    id: 'muse-spark-1.3',
    provider: 'Meta',
    name: 'Muse Spark 1.3',
    techId: 'muse-spark-1.3',
    shortUse: 'Visión en incidencias, extracción PDF, búsqueda ambigua, trámites y comunicados.',
    detail:
      'Clasifica fotos de incidencias, extrae información de PDF, selecciona resultados en búsquedas ambiguas sobre candidatos ya publicados, orienta trámites y apoya borradores de comunicados.',
    control: 'Validación sobre candidatos publicados + código convencional primero',
  },
  {
    id: 'muse-voice-transcribe-1.0',
    provider: 'Meta',
    name: 'Muse Voice Transcribe 1.0',
    techId: 'muse-voice-transcribe-1.0',
    shortUse: 'Transcripción de notas de voz ciudadanas en reportes de Participación.',
    detail:
      'Convierte a texto notas de voz grabadas al reportar incidencias en Participación; el ciudadano revisa y confirma el texto antes de enviarlo.',
    control: 'Revisión y confirmación del ciudadano antes del envío',
  },
  {
    id: 'gpt-5.4-mini',
    provider: 'OpenAI',
    name: 'GPT-5.4 mini',
    techId: 'gpt-5.4-mini',
    shortUse: 'Asistencia editorial en TYPO3: redactar, corregir y resumir textos.',
    detail:
      'Integra la Responses API en el backend de TYPO3 para apoyar redacción, corrección y resúmenes bajo revisión humana. Modelo configurable mediante CAUCE_OPENAI_MODEL.',
    control: 'Revisión editorial obligatoria · nunca publica automáticamente',
  },
]

const META_MODELS = AI_MODELS.filter((m) => m.provider === 'Meta')
const OPENAI_MODEL = AI_MODELS[3]

export function Slide06AiIntegration() {
  const [selectedModel, setSelectedModel] = useState<AiModelEntry['id'] | null>(
    null,
  )
  const active = selectedModel
    ? AI_MODELS.find((m) => m.id === selectedModel) ?? null
    : null

  return (
    <SlideFrame
      slideNumber={6}
      totalSlides={CAUCE_TOTAL_SLIDES}
      section="Inteligencia artificial"
      brand={CAUCE_BRAND}
      title="Cuatro modelos de IA, dos proveedores"
      footerLeft="Informe Cauce (§4). Logos oficiales de Meta y OpenAI usados solo para identificar proveedores (sin patrocinio ni asociación)."
      footerRightPrefix={CAUCE_FOOTER_PREFIX}
      variant="dark"
      dense
      theme={CAUCE_FRAME_THEME}
    >
      {/* Idea central siempre visible */}
      <div className="mb-[14px] flex items-center justify-between gap-4">
        <p className="m-0 text-[18px] leading-[1.32] text-[#F6F7F2]">
          <b>Código y búsqueda convencional primero;</b> IA bajo demanda solo
          cuando aporta valor y siempre con supervisión humana.
        </p>
        <span className="shrink-0 rounded-[4px] border border-[#D6A56C] bg-[#18493A] px-3.5 py-1 font-mono text-[12px] font-semibold text-[#D6A56C]">
          2 proveedores · 4 modelos
        </span>
      </div>

      {/* Dos áreas visuales por proveedor: Meta (3 modelos) y OpenAI (1 modelo) */}
      <div className="grid min-h-0 flex-1 grid-cols-[1.52fr_0.88fr] items-stretch gap-[20px]">
        {/* BLOQUE META (3 modelos) */}
        <div className="flex flex-col justify-between rounded-[6px] border border-[#356656] bg-[#0D2C22] p-[20px]">
          <div className="mb-[12px] flex items-center justify-between border-b border-[#356656] pb-[12px]">
            <div className="flex items-center gap-3">
              <div className="flex h-[38px] w-[38px] items-center justify-center rounded-[4px] bg-white p-1.5">
                <img
                  src={metaBrandOfficial}
                  alt="Logo oficial de Meta"
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <b
                  style={{ fontFamily: CAUCE_FRAME_THEME.fontDisplay }}
                  className="block text-[22px] leading-none font-semibold text-[#F6F7F2]"
                >
                  Meta
                </b>
                <span className="font-mono text-[11px] text-[#7EC4A6]">
                  Consulta ciudadana y reportes multimodales
                </span>
              </div>
            </div>
            <span className="rounded-[3px] border border-[#356656] bg-[#11382C] px-2.5 py-0.5 font-mono text-[11px] text-[#BBD1C7]">
              3 modelos
            </span>
          </div>

          <div className="flex flex-1 flex-col justify-between gap-[10px]">
            {META_MODELS.map((model) => {
              const isSelected = selectedModel === model.id
              return (
                <button
                  key={model.id}
                  type="button"
                  onClick={() =>
                    setSelectedModel(isSelected ? null : model.id)
                  }
                  className={`grid w-full cursor-pointer grid-cols-[245px_1fr] items-center gap-4 rounded-[5px] border px-4 py-3 text-left transition-colors ${
                    isSelected
                      ? 'border-[#D6A56C] bg-[#164E3E] text-[#F6F7F2] ring-1 ring-[#D6A56C]'
                      : 'border-[#356656] bg-[#11382C] text-[#F6F7F2] hover:border-[#7EC4A6]'
                  }`}
                >
                  <div className="min-w-0">
                    <b className="block text-[18px] leading-tight font-semibold text-[#F6F7F2]">
                      {model.name}
                    </b>
                    <span className="mt-1 inline-block font-mono text-[12px] text-[#7EC4A6]">
                      {model.techId}
                    </span>
                  </div>
                  <p className="m-0 text-[15px] leading-[1.38] text-[#BBD1C7]">
                    {model.shortUse}
                  </p>
                </button>
              )
            })}
          </div>
        </div>

        {/* BLOQUE OPENAI (1 modelo) */}
        <div className="flex flex-col justify-between rounded-[6px] border border-[#356656] bg-[#18493A] p-[20px]">
          <div className="mb-[12px] flex items-center justify-between border-b border-[#356656] pb-[12px]">
            <div className="flex items-center gap-2.5">
              <img
                src={openaiBlossomWhite}
                alt="Símbolo oficial de OpenAI"
                className="h-[26px] w-[26px] object-contain"
              />
              <img
                src={openaiWordmarkWhite}
                alt="OpenAI"
                className="h-[22px] w-auto object-contain"
              />
            </div>
            <span className="rounded-[3px] border border-[#356656] bg-[#11382C] px-2.5 py-0.5 font-mono text-[11px] text-[#D6A56C]">
              1 modelo
            </span>
          </div>

          <button
            type="button"
            onClick={() =>
              setSelectedModel(
                selectedModel === OPENAI_MODEL.id ? null : OPENAI_MODEL.id,
              )
            }
            className={`flex flex-1 cursor-pointer flex-col justify-between rounded-[5px] border p-4 text-left transition-colors ${
              selectedModel === OPENAI_MODEL.id
                ? 'border-[#D6A56C] bg-[#11382C] text-[#F6F7F2] ring-1 ring-[#D6A56C]'
                : 'border-[#356656] bg-[#11382C]/80 text-[#F6F7F2] hover:border-[#D6A56C]'
            }`}
          >
            <div>
              <span className="font-mono text-[11px] font-semibold tracking-[1px] text-[#D6A56C] uppercase">
                Backend editorial · TYPO3
              </span>
              <b
                style={{ fontFamily: CAUCE_FRAME_THEME.fontDisplay }}
                className="mt-1.5 block text-[26px] leading-tight font-semibold text-[#F6F7F2]"
              >
                {OPENAI_MODEL.name}
              </b>
              <span className="mt-1 inline-block font-mono text-[13px] text-[#7EC4A6]">
                {OPENAI_MODEL.techId}
              </span>

              <ul className="mt-4 mb-0 list-none space-y-2 p-0 text-[15px] leading-[1.38] text-[#BBD1C7]">
                <li className="border-l-2 border-[#D6A56C] pl-3">
                  Redacción, corrección y resumen de textos editoriales.
                </li>
                <li className="border-l-2 border-[#D6A56C] pl-3">
                  Integrado vía <b>Responses API</b> con revisión humana
                  obligatoria.
                </li>
              </ul>
            </div>

            <div className="mt-4 rounded-[4px] border border-[#356656] bg-[#0D2C22] px-3 py-2 font-mono text-[12px] text-[#BBD1C7]">
              <span className="block text-[10px] text-[#7EC4A6] uppercase">
                Modelo configurable por entorno
              </span>
              CAUCE_OPENAI_MODEL
            </div>
          </button>
        </div>
      </div>

      {/* Franja inferior: detalle del modelo seleccionado o principio de control */}
      <div className="mt-[14px] flex min-h-[58px] items-center justify-between gap-4 rounded-[4px] border-l-[4px] border-[#D6A56C] bg-[#0D2C22] px-[18px] py-[10px]">
        {active ? (
          <div className="flex w-full items-center justify-between gap-4">
            <p className="m-0 text-[14px] leading-[1.38] text-[#F6F7F2]">
              <b className="mr-2 font-mono text-[#D6A56C]">
                {active.provider} · {active.name}:
              </b>
              {active.detail}
            </p>
            <span className="shrink-0 rounded-[3px] border border-[#356656] bg-[#11382C] px-2.5 py-1 font-mono text-[11px] text-[#7EC4A6]">
              {active.control}
            </span>
          </div>
        ) : (
          <div className="flex w-full items-center justify-between gap-4">
            <span className="inline-flex items-center gap-2.5 text-[15px] font-medium text-[#F6F7F2]">
              <UserCheck className="h-4 w-4 shrink-0 text-[#D6A56C]" />
              No son cuatro proveedores: son cuatro modelos de dos proveedores.
              Los modelos no publican ni modifican permisos.
            </span>
            <span className="shrink-0 font-mono text-[11px] text-[#BBD1C7]">
              Servidor · caché · límites · fallback
            </span>
          </div>
        )}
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
