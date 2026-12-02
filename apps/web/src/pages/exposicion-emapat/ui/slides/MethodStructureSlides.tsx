import { Cpu, Database, Monitor, Radio } from 'lucide-react'
import { useState } from 'react'
import arquitecturaOriginal from '@/shared/assets/exposiciones/02-emapat-paper/arquitectura-original.png'
import scrumXpOriginal from '@/shared/assets/exposiciones/02-emapat-paper/scrum-xp-original.png'
import sensorCampo from '@/shared/assets/exposiciones/02-emapat-paper/sensor-campo.png'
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
   SLIDE 06 — PATRONES METODOLÓGICOS IDENTIFICADOS (D1–D3, A1–A4)
   ========================================================================== */
interface MethodRefDetail {
  id: 'D1' | 'D2' | 'D3' | 'A1' | 'A2' | 'A3' | 'A4'
  flow: string
  pattern: string
}

const METHOD_REFERENCES: MethodRefDetail[] = [
  {
    id: 'D1',
    flow: 'Datos → Entrenamiento → Procesamiento → Evaluación',
    pattern: 'Caracterización de datos y procedimientos.',
  },
  {
    id: 'D2',
    flow: 'Escenario → Materiales → Monitoreo → Validación',
    pattern: 'Descripción de instrumentos y condiciones.',
  },
  {
    id: 'D3',
    flow: 'Sistema → Montaje experimental → Recolección → Evaluación',
    pattern: 'Separación de desarrollo y evaluación.',
  },
  {
    id: 'A1',
    flow: 'Arquitectura → Hardware → Comunicación → Software → Pruebas',
    pattern: 'Arquitectura técnica y condiciones de prueba.',
  },
  {
    id: 'A2',
    flow: 'Dispositivo → Nube → Aplicación → Pruebas',
    pattern: 'Organización por componentes.',
  },
  {
    id: 'A3',
    flow: 'Requisitos → Arquitectura → Componentes → Funcionamiento',
    pattern: 'Correspondencia entre diseño y funcionamiento.',
  },
  {
    id: 'A4',
    flow: 'Sistema → Adquisición → Preprocesamiento → Estimación → Casos de estudio',
    pattern: 'Descripción de mediciones y comparación.',
  },
]

const PRIORITY_COLUMNS: Array<{
  id: 'D3' | 'A2' | 'A4'
  role: string
  authors: string
  steps: string[]
  accent: string
}> = [
  {
    id: 'D3',
    role: 'Organización general',
    authors: 'Aranda Barrera y Ponce (2025)',
    steps: [
      'Desarrollo del sistema',
      'Configuración experimental',
      'Evaluación',
    ],
    accent: '#354257',
  },
  {
    id: 'A2',
    role: 'Arquitectura tecnológica',
    authors: 'Torres-Gutierrez et al. (2026)',
    steps: ['Dispositivo IoT', 'Servicios en la nube', 'Aplicación'],
    accent: '#007D83',
  },
  {
    id: 'A4',
    role: 'Evaluación científica',
    authors: 'Jamadarkhani et al. (2025)',
    steps: ['Adquisición de datos', 'Procesamiento', 'Comparación'],
    accent: '#B70B24',
  },
]

export function Slide06MethodReferences() {
  const [selectedRef, setSelectedRef] = useState<MethodRefDetail['id'] | null>(
    null,
  )
  const active = selectedRef
    ? METHOD_REFERENCES.find((r) => r.id === selectedRef) ?? null
    : null

  return (
    <SlideFrame
      slideNumber={6}
      totalSlides={EMAPAT_TOTAL_SLIDES}
      section="Metodología / Análisis de referentes"
      brand={EMAPAT_BRAND}
      title="Patrones metodológicos identificados"
      footerLeft="Análisis metodológico M1 y M2 de siete artículos científicos."
      footerRightPrefix={EMAPAT_FOOTER_PREFIX}
      dense
      theme={HYDRO_SIGNAL_FRAME_THEME}
    >
      <div className="mb-[16px] flex items-center justify-between gap-4">
        <p className="m-0 text-[20px] leading-[1.3] text-[#52656A]">
          La estructura metodológica integra tres patrones: organización
          científica, arquitectura tecnológica y evaluación de mediciones.
        </p>
        <span className="shrink-0 rounded-[4px] border border-[#BDC9C5] bg-white px-3.5 py-1.5 font-mono text-[15px] font-semibold text-[#102D38]">
          7 artículos analizados · 3 referentes prioritarios
        </span>
      </div>

      {/* Tres columnas editoriales prioritarias */}
      <div className="grid grid-cols-3 gap-[22px]">
        {PRIORITY_COLUMNS.map((col) => {
          const isSelected = selectedRef === col.id
          return (
            <button
              key={col.id}
              type="button"
              onClick={() => setSelectedRef(isSelected ? null : col.id)}
              style={{ borderTopColor: col.accent }}
              className={`flex cursor-pointer flex-col rounded-[6px] border border-t-[4px] p-[22px] text-left transition-colors ${
                isSelected
                  ? 'border-[#007D83] bg-[#DDE9E7]'
                  : 'border-[#BDC9C5] bg-white hover:border-[#007D83]'
              }`}
            >
              <div className="mb-[14px] flex items-baseline justify-between gap-2">
                <span
                  style={{ color: col.accent }}
                  className="font-mono text-[34px] leading-none font-bold"
                >
                  {col.id}
                </span>
                <span className="text-[14px] text-[#52656A]">
                  {col.authors}
                </span>
              </div>

              <b
                style={{ fontFamily: HYDRO_SIGNAL_FRAME_THEME.fontDisplay }}
                className="mb-[16px] text-[22px] font-semibold text-[#102D38]"
              >
                {col.role}
              </b>

              <div className="flex flex-col gap-[8px]">
                {col.steps.map((step, idx) => (
                  <div key={step} className="flex items-center gap-3">
                    <span className="inline-flex h-[24px] w-[24px] shrink-0 items-center justify-center rounded-full bg-[#F5F4EF] font-mono text-[12px] font-semibold text-[#007D83]">
                      {idx + 1}
                    </span>
                    <span className="text-[19px] font-medium text-[#26333D]">
                      {step}
                    </span>
                  </div>
                ))}
              </div>
            </button>
          )
        })}
      </div>

      {/* Franja inferior con selector de los 7 referentes */}
      <div className="mt-auto pt-[16px]">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-[6px] border border-[#BDC9C5] bg-white px-[20px] py-[12px]">
          <div className="flex items-center gap-2">
            <span className="mr-2 font-mono text-[13px] font-semibold tracking-[1px] text-[#52656A] uppercase">
              Referentes:
            </span>
            {METHOD_REFERENCES.map((item) => {
              const isSelected = selectedRef === item.id
              const isComp = ['D1', 'D2', 'A1', 'A3'].includes(item.id)
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedRef(isSelected ? null : item.id)}
                  className={`cursor-pointer rounded-[4px] border px-3 py-1 font-mono text-[14px] font-semibold transition-colors ${
                    isSelected
                      ? 'border-[#007D83] bg-[#102D38] text-[#74B8BC]'
                      : isComp
                        ? 'border-[#BDC9C5] bg-[#F5F4EF] text-[#52656A] hover:border-[#007D83] hover:text-[#102D38]'
                        : 'border-[#007D83]/50 bg-[#DDE9E7] text-[#102D38] hover:border-[#007D83]'
                  }`}
                >
                  {item.id}
                </button>
              )
            })}
          </div>

          <span className="text-[14px] text-[#52656A]">
            Complementarios: <b className="font-mono text-[#26333D]">D1 · D2 · A1 · A3</b>
          </span>
        </div>

        {active && (
          <div className="mt-[10px] grid grid-cols-[1.35fr_0.85fr] items-center gap-5 rounded-[4px] border-l-[4px] border-[#007D83] bg-[#102D38] px-[20px] py-[12px] text-[#F5F4EF]">
            <p className="m-0 text-[16px]">
              <b className="mr-2 font-mono text-[#74B8BC]">{active.id}</b>
              {active.flow}
            </p>
            <p className="m-0 border-l border-[#42616A] pl-4 text-[16px] text-[#B9D4D5]">
              <b className="text-[#F5F4EF]">Patrón adoptado:</b> {active.pattern}
            </p>
          </div>
        )}
      </div>
    </SlideFrame>
  )
}

/* ==========================================================================
   SLIDE 07 — NUESTRO FLUJO METODOLÓGICO (3 FASES · 8 BLOQUES · 2.1–2.7)
   ========================================================================== */
interface MethodBlock {
  num: string
  title: string
  subsection: string
  detail: string
}

const METHOD_PHASES: Array<{
  phase: string
  accent: string
  blocks: MethodBlock[]
}> = [
  {
    phase: 'I. Delimitación',
    accent: '#354257',
    blocks: [
      {
        num: '01',
        title: 'Diseño de investigación',
        subsection: '2.1',
        detail:
          'Investigación aplicada, enfoque cuantitativo y diseño descriptivo comparativo.',
      },
      {
        num: '02',
        title: 'Escenario y unidades de observación',
        subsection: '2.1',
        detail:
          'Un punto de monitoreo en Puerto Maldonado. Lecturas comparativas del 15 al 24 de abril de 2025.',
      },
    ],
  },
  {
    phase: 'II. Desarrollo tecnológico',
    accent: '#007D83',
    blocks: [
      {
        num: '03',
        title: 'Materiales e instrumentos',
        subsection: '2.2',
        detail:
          'Sensor Dragino SW3L, medidor convencional, gateway, TTN y tecnologías web.',
      },
      {
        num: '04',
        title: 'Arquitectura IoT',
        subsection: '2.3',
        detail:
          'Cuatro capas: adquisición, comunicación, almacenamiento y visualización.',
      },
      {
        num: '05',
        title: 'Desarrollo e implementación',
        subsection: '2.4',
        detail:
          'Adaptación híbrida Scrum-XP para el desarrollo de la aplicación.',
      },
    ],
  },
  {
    phase: 'III. Evaluación científica',
    accent: '#102D38',
    blocks: [
      {
        num: '06',
        title: 'Adquisición de datos',
        subsection: '2.5',
        detail:
          'Reporte de 122 filas visibles y ficha de diez pares de lecturas.',
      },
      {
        num: '07',
        title: 'Evaluación de transmisión y mediciones',
        subsection: '2.6',
        detail:
          'Pruebas de comunicación reportadas y comparación descriptiva entre instrumentos.',
      },
      {
        num: '08',
        title: 'Procesamiento y análisis',
        subsection: '2.7',
        detail:
          'Estadística descriptiva y recálculos documentales durante la conversión a artículo.',
      },
    ],
  },
]

const ALL_METHOD_BLOCKS = METHOD_PHASES.flatMap((p) => p.blocks)

export function Slide07OwnMethodFlow() {
  const [selectedNum, setSelectedNum] = useState<string | null>(null)
  const active = selectedNum
    ? ALL_METHOD_BLOCKS.find((b) => b.num === selectedNum) ?? null
    : null

  return (
    <SlideFrame
      slideNumber={7}
      totalSlides={EMAPAT_TOTAL_SLIDES}
      section="Metodología / Estructura propia"
      brand={EMAPAT_BRAND}
      title="Nuestro flujo metodológico"
      footerLeft="Materiales y métodos definitivos, M7, subsecciones 2.1–2.7."
      footerRightPrefix={EMAPAT_FOOTER_PREFIX}
      dense
      theme={HYDRO_SIGNAL_FRAME_THEME}
    >
      <div className="mb-[14px] flex items-center justify-between gap-4">
        <p className="m-0 text-[20px] leading-[1.3] text-[#52656A]">
          La metodología diferencia la delimitación del estudio, el desarrollo
          tecnológico y la evaluación científica.
        </p>
        <span className="shrink-0 rounded-[4px] bg-[#102D38] px-3.5 py-1.5 font-mono text-[14px] font-semibold text-[#74B8BC]">
          3 fases · 8 bloques · 7 subsecciones
        </span>
      </div>

      {/* Tres zonas conectadas con 8 bloques numerados */}
      <div className="grid min-h-0 flex-1 grid-cols-3 gap-[20px]">
        {METHOD_PHASES.map((group) => (
          <div
            key={group.phase}
            style={{ borderTopColor: group.accent }}
            className="flex flex-col rounded-[6px] border border-[#BDC9C5] border-t-[4px] bg-white p-[18px]"
          >
            <span
              style={{ color: group.accent }}
              className="mb-[14px] block font-mono text-[14px] font-bold tracking-[1.2px] uppercase"
            >
              {group.phase}
            </span>

            <div className="flex flex-1 flex-col gap-[10px]">
              {group.blocks.map((block) => {
                const isSelected = selectedNum === block.num
                return (
                  <button
                    key={block.num}
                    type="button"
                    onClick={() =>
                      setSelectedNum(isSelected ? null : block.num)
                    }
                    className={`flex flex-1 cursor-pointer items-center justify-between gap-3 rounded-[4px] border px-3.5 py-3 text-left transition-colors ${
                      isSelected
                        ? 'border-[#007D83] bg-[#102D38] text-[#F5F4EF]'
                        : 'border-[#BDC9C5] bg-[#F5F4EF] text-[#26333D] hover:border-[#007D83] hover:bg-[#DDE9E7]/60'
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span
                        className={`shrink-0 font-mono text-[20px] font-bold ${
                          isSelected ? 'text-[#74B8BC]' : 'text-[#007D83]'
                        }`}
                      >
                        {block.num}
                      </span>
                      <span className="text-[18px] leading-[1.25] font-medium">
                        {block.title}
                      </span>
                    </div>
                    <span
                      className={`shrink-0 rounded-[3px] px-2 py-0.5 font-mono text-[12px] font-semibold ${
                        isSelected
                          ? 'bg-[#42616A] text-[#F5F4EF]'
                          : 'bg-white text-[#52656A]'
                      }`}
                    >
                      {block.subsection}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Panel fijo de detalle (altura constante para evitar saltos) */}
      <div className="mt-[14px] flex min-h-[64px] items-center justify-between gap-4 rounded-[4px] border-l-[4px] border-[#007D83] bg-[#DDE9E7] px-[20px] py-[12px]">
        {active ? (
          <p className="m-0 text-[18px] leading-[1.35] text-[#102D38]">
            <b className="mr-2 font-mono text-[#007D83]">
              Bloque {active.num} (subsección {active.subsection} · {active.title}):
            </b>
            {active.detail}
          </p>
        ) : (
          <p className="m-0 text-[17px] text-[#52656A]">
            Selecciona cualquiera de los ocho bloques para inspeccionar su
            alcance dentro de las subsecciones 2.1–2.7.
          </p>
        )}
      </div>
    </SlideFrame>
  )
}

/* ==========================================================================
   SLIDE 08 — ARQUITECTURA DEL SISTEMA IoT (FONDO OSCURO + 4 CAPAS + 2 ZOOMS)
   ========================================================================== */
interface IotLayerNode {
  id: 'acq' | 'comm' | 'store' | 'viz'
  step: string
  name: string
  tech: string
  bullets: Array<{ label: string; value: string; warning?: boolean }>
}

const IOT_LAYERS: IotLayerNode[] = [
  {
    id: 'acq',
    step: '01',
    name: 'Adquisición',
    tech: 'Dragino SW3L',
    bullets: [
      { label: 'Dispositivo', value: 'Dragino SW3L' },
      { label: 'Función', value: 'Adquisición de mediciones de volumen' },
      {
        label: 'Estado',
        value: 'Modelo documentado; configuración efectiva pendiente.',
        warning: true,
      },
    ],
  },
  {
    id: 'comm',
    step: '02',
    name: 'Comunicación',
    tech: 'LoRaWAN · TTN',
    bullets: [
      { label: 'Tecnología', value: 'LoRaWAN' },
      { label: 'Componentes', value: 'Gateway y The Things Network' },
      { label: 'Función', value: 'Recibir y reenviar mensajes' },
      {
        label: 'Estado',
        value: 'Modelo instalado del gateway no corroborado.',
        warning: true,
      },
    ],
  },
  {
    id: 'store',
    step: '03',
    name: 'Almacenamiento',
    tech: 'PostgreSQL',
    bullets: [
      { label: 'Tecnología', value: 'PostgreSQL · Entidad WaterConsumption' },
      {
        label: 'Función',
        value: 'Persistencia de volumen, fecha y hora e identificador del medidor',
      },
      {
        label: 'Estado',
        value: 'Mecanismo detallado de ingestión desde TTN pendiente.',
        warning: true,
      },
    ],
  },
  {
    id: 'viz',
    step: '04',
    name: 'Visualización',
    tech: 'React · Next.js 14',
    bullets: [
      { label: 'Tecnologías', value: 'JavaScript, React y Next.js 14.2.7' },
      { label: 'Despliegue documentado', value: 'Vercel' },
      { label: 'Función', value: 'Consultar registros e históricos de consumo' },
    ],
  },
]

function renderLayerIcon(id: IotLayerNode['id']) {
  const cls = 'h-7 w-7'
  switch (id) {
    case 'acq':
      return <Cpu className={cls} />
    case 'comm':
      return <Radio className={cls} />
    case 'store':
      return <Database className={cls} />
    case 'viz':
      return <Monitor className={cls} />
  }
}

export function Slide08IotArchitecture({ onZoom }: SlideRenderContext) {
  const [selectedLayer, setSelectedLayer] = useState<IotLayerNode['id']>('acq')
  const active =
    IOT_LAYERS.find((l) => l.id === selectedLayer) ?? IOT_LAYERS[0]

  return (
    <SlideFrame
      slideNumber={8}
      totalSlides={EMAPAT_TOTAL_SLIDES}
      section="Metodología / Arquitectura tecnológica"
      brand={EMAPAT_BRAND}
      title="Arquitectura del sistema IoT"
      footerLeft="Bonifacio Fernández y Quispe Alvaro (2025), pp. 19–20 y 55; Dragino (s. f.)."
      footerRightPrefix={EMAPAT_FOOTER_PREFIX}
      variant="dark"
      dense
      theme={HYDRO_SIGNAL_FRAME_THEME}
    >
      <p className="mt-0 mb-[18px] text-[20px] leading-[1.3] text-[#B9D4D5]">
        El sistema integra cuatro capas funcionales para llevar las mediciones
        desde el sensor hasta la aplicación web.
      </p>

      {/* Diagrama horizontal de 4 estaciones circulares conectadas */}
      <div className="relative mb-[20px] rounded-[6px] border border-[#42616A] bg-[#0B222B] px-[32px] py-[22px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[58px] right-[14%] left-[14%] h-[2px] bg-[#74B8BC]/70"
        />
        <div className="relative grid grid-cols-4 gap-5">
          {IOT_LAYERS.map((layer) => {
            const isSelected = selectedLayer === layer.id
            return (
              <button
                key={layer.id}
                type="button"
                onClick={() => setSelectedLayer(layer.id)}
                className="group flex cursor-pointer flex-col items-center text-center"
              >
                <div
                  className={`flex h-[74px] w-[74px] items-center justify-center rounded-full border-2 transition-all ${
                    isSelected
                      ? 'border-[#74B8BC] bg-[#007D83] text-[#F5F4EF]'
                      : 'border-[#42616A] bg-[#102D38] text-[#74B8BC] group-hover:border-[#74B8BC]'
                  }`}
                >
                  {renderLayerIcon(layer.id)}
                </div>
                <span className="mt-2.5 font-mono text-[12px] text-[#74B8BC]">
                  CAPA {layer.step}
                </span>
                <b
                  style={{ fontFamily: HYDRO_SIGNAL_FRAME_THEME.fontDisplay }}
                  className={`text-[21px] font-semibold ${
                    isSelected ? 'text-[#F5F4EF]' : 'text-[#B9D4D5]'
                  }`}
                >
                  {layer.name}
                </b>
                <span className="mt-0.5 font-mono text-[14px] text-[#B9D4D5]">
                  {layer.tech}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Zona inferior: panel técnico del nodo seleccionado + 2 miniaturas documentales ampliables */}
      <div className="grid min-h-0 flex-1 grid-cols-[1.25fr_0.95fr] items-stretch gap-[22px]">
        <div className="flex flex-col justify-between rounded-[6px] border border-[#42616A] bg-[#143744] p-[20px]">
          <div>
            <div className="mb-[12px] flex items-center justify-between border-b border-[#42616A] pb-[8px]">
              <span className="font-mono text-[14px] font-bold tracking-[1.2px] text-[#74B8BC] uppercase">
                Nodo {active.step} — {active.name}
              </span>
              <span className="font-mono text-[13px] text-[#B9D4D5]">
                {active.tech}
              </span>
            </div>

            <ul className="m-0 list-none space-y-[9px] p-0 text-[18px] leading-[1.35]">
              {active.bullets.map((b) => (
                <li
                  key={b.label}
                  className={
                    b.warning
                      ? 'rounded-[4px] border-l-[3px] border-[#C58A48] bg-[#102D38] px-3 py-1.5 text-[#F1E4D4]'
                      : 'text-[#F5F4EF]'
                  }
                >
                  <b className={b.warning ? 'text-[#C58A48]' : 'text-[#74B8BC]'}>
                    {b.label}:
                  </b>{' '}
                  {b.value}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Evidencias documentales ampliables (también detectadas por el control remoto) */}
        <div className="grid grid-cols-2 gap-[14px]">
          <ZoomableFigure
            src={arquitecturaOriginal}
            alt="Ver arquitectura original (tesis, p. 20)"
            caption="Ver arquitectura original · p. 20"
            onZoom={onZoom}
            maxHeightClass="max-h-[155px]"
            tone="dark"
          />
          <ZoomableFigure
            src={sensorCampo}
            alt="Ver instalación en campo (Dragino SW3L)"
            caption="Ver instalación en campo · Anexo 4"
            onZoom={onZoom}
            maxHeightClass="max-h-[155px]"
            tone="dark"
          />
        </div>
      </div>
    </SlideFrame>
  )
}

/* ==========================================================================
   SLIDE 09 — CONSTRUIR NO ES LO MISMO QUE EVALUAR (60/40 SCRUM-XP vs DISEÑO)
   ========================================================================== */
const SCRUM_PHASES = [
  {
    id: 'exploracion',
    label: 'Exploración',
    desc: 'Identificación de necesidades y requerimientos.',
  },
  {
    id: 'planificacion',
    label: 'Planificación',
    desc: 'Organización de roles e historias de usuario.',
  },
  {
    id: 'desarrollo',
    label: 'Desarrollo',
    desc: 'Diseño, programación e integración tecnológica.',
  },
  {
    id: 'produccion',
    label: 'Producción',
    desc: 'Despliegue de la aplicación.',
  },
] as const

export function Slide09BuildVsEvaluate({ onZoom }: SlideRenderContext) {
  const [selectedPhase, setSelectedPhase] = useState<
    (typeof SCRUM_PHASES)[number]['id'] | null
  >(null)
  const activePhase = selectedPhase
    ? SCRUM_PHASES.find((p) => p.id === selectedPhase) ?? null
    : null

  return (
    <SlideFrame
      slideNumber={9}
      totalSlides={EMAPAT_TOTAL_SLIDES}
      section="Metodología / Diseño y desarrollo"
      brand={EMAPAT_BRAND}
      title="Construir no es lo mismo que evaluar"
      footerLeft="Bonifacio Fernández y Quispe Alvaro (2025), pp. 18–19 y 22–43; Beck (1999); Schwaber y Sutherland (2020)."
      footerRightPrefix={EMAPAT_FOOTER_PREFIX}
      dense
      theme={HYDRO_SIGNAL_FRAME_THEME}
    >
      <p className="mt-0 mb-[16px] text-[20px] leading-[1.3] text-[#52656A]">
        Scrum-XP organiza el desarrollo del software, mientras que el diseño
        descriptivo comparativo organiza la investigación.
      </p>

      {/* División asimétrica 60 / 40 */}
      <div className="grid min-h-0 flex-1 grid-cols-[1.45fr_0.95fr] items-stretch gap-[28px]">
        {/* Izquierda (60%): Ciclo de desarrollo Scrum + XP + evidencia original ampliable */}
        <div className="flex flex-col justify-between rounded-[6px] border border-[#BDC9C5] bg-white p-[22px]">
          <div>
            <div className="mb-[14px] flex items-center justify-between">
              <div>
                <span className="block font-mono text-[12px] font-bold tracking-[1.2px] text-[#007D83] uppercase">
                  Desarrollo tecnológico
                </span>
                <b
                  style={{ fontFamily: HYDRO_SIGNAL_FRAME_THEME.fontDisplay }}
                  className="text-[26px] font-semibold text-[#102D38]"
                >
                  SCRUM + XP
                </b>
              </div>
              <span className="rounded-[4px] bg-[#F5F4EF] px-3 py-1 font-mono text-[12px] text-[#52656A]">
                Síntesis del modelo declarado
              </span>
            </div>

            {/* Ciclo interactivo de 4 fases */}
            <div className="grid grid-cols-2 gap-[12px]">
              {SCRUM_PHASES.map((phase, idx) => {
                const isSelected = selectedPhase === phase.id
                return (
                  <button
                    key={phase.id}
                    type="button"
                    onClick={() =>
                      setSelectedPhase(isSelected ? null : phase.id)
                    }
                    className={`flex cursor-pointer items-center gap-3 rounded-[4px] border p-[14px] text-left transition-colors ${
                      isSelected
                        ? 'border-[#007D83] bg-[#102D38] text-[#F5F4EF]'
                        : 'border-[#BDC9C5] bg-[#F5F4EF] text-[#26333D] hover:border-[#007D83]'
                    }`}
                  >
                    <span
                      className={`inline-flex h-[32px] w-[32px] shrink-0 items-center justify-center rounded-full font-mono text-[14px] font-bold ${
                        isSelected
                          ? 'bg-[#007D83] text-white'
                          : 'bg-[#DDE9E7] text-[#007D83]'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <span className="text-[19px] font-semibold">
                      {phase.label}
                    </span>
                  </button>
                )
              })}
            </div>

            <div className="mt-[12px] min-h-[54px] rounded-[4px] border-l-[4px] border-[#007D83] bg-[#DDE9E7] px-4 py-2.5 text-[16px] text-[#102D38]">
              {activePhase ? (
                <>
                  <b className="text-[#007D83]">{activePhase.label}:</b>{' '}
                  {activePhase.desc}
                </>
              ) : (
                <span className="text-[#52656A]">
                  El ciclo representa una síntesis del modelo declarado, no una
                  reconstrucción exacta de todas las iteraciones ejecutadas.
                </span>
              )}
            </div>
          </div>

          <div className="mt-[12px] grid grid-cols-[1fr_210px] items-center gap-4 border-t border-[#BDC9C5] pt-[12px]">
            <p className="m-0 text-[15px] font-medium text-[#26333D]">
              <b>Conclusión:</b> dos dimensiones metodológicas complementarias.
            </p>
            <ZoomableFigure
              src={scrumXpOriginal}
              alt="Ver modelo original XP-Scrum (tesis, p. 23)"
              caption="Ver modelo original · p. 23"
              onZoom={onZoom}
              maxHeightClass="max-h-[96px]"
            />
          </div>
        </div>

        {/* Derecha (40%): Diseño de investigación sobre fondo contrastante */}
        <aside className="flex flex-col justify-between rounded-[6px] bg-[#102D38] p-[28px] text-[#F5F4EF]">
          <div>
            <span className="block font-mono text-[13px] font-bold tracking-[1.4px] text-[#74B8BC] uppercase">
              Evaluación científica
            </span>
            <h3
              style={{ fontFamily: HYDRO_SIGNAL_FRAME_THEME.fontDisplay }}
              className="mt-1 mb-[24px] text-[28px] leading-[1.15] font-semibold text-[#F5F4EF]"
            >
              Diseño de investigación
            </h3>

            <div className="flex flex-col gap-[20px]">
              {[
                { label: 'Tipo de investigación', value: 'Aplicada' },
                { label: 'Enfoque', value: 'Cuantitativa' },
                { label: 'Diseño', value: 'Descriptiva comparativa' },
              ].map((item) => (
                <div
                  key={item.label}
                  className="border-l-[3px] border-[#74B8BC] pl-4"
                >
                  <span className="block font-mono text-[13px] tracking-[1px] text-[#B9D4D5] uppercase">
                    {item.label}
                  </span>
                  <b
                    style={{ fontFamily: HYDRO_SIGNAL_FRAME_THEME.fontDisplay }}
                    className="mt-1 block text-[28px] leading-[1.15] font-semibold text-[#F5F4EF]"
                  >
                    {item.value}
                  </b>
                </div>
              ))}
            </div>
          </div>

          <p className="m-0 border-t border-[#42616A] pt-[14px] text-[15px] leading-[1.4] text-[#B9D4D5]">
            Define cómo se examinó el funcionamiento del sistema y cómo se
            compararon las mediciones con rigor descriptivo.
          </p>
        </aside>
      </div>
    </SlideFrame>
  )
}
