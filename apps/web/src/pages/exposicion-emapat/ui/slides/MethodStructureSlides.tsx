import { Cpu, Database, Monitor, Radio } from 'lucide-react'
import { useState } from 'react'
import arquitecturaArticuloFinal from '@/shared/assets/exposiciones/02-emapat-paper/arquitectura-articulo-final.png'
import arquitecturaOriginal from '@/shared/assets/exposiciones/02-emapat-paper/arquitectura-original.png'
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
   SLIDE 06 — REFERENTES PARA ORGANIZAR MÉTODOS (SUSTENTO PREVIO)
   ========================================================================== */
interface MethodPatternDetail {
  id: 'D1' | 'D2' | 'D3' | 'A1' | 'A2' | 'A3' | 'A4'
  label: string
  journalAndDoi: string
  detail: string
  priority?: {
    observed: string
    decision: string
  }
}

const METHOD_PATTERNS: MethodPatternDetail[] = [
  {
    id: 'D3',
    label: 'D3 · Aranda Barrera y Ponce (2025)',
    journalAndDoi: 'Horticulturae · DOI 10.3390/horticulturae11111306',
    detail:
      'Referente del sustento previo que separa desarrollo tecnológico y experimentación. Nos llevó a separar 2.4 (aplicación web) del bloque 2.6 (evaluación), sin adoptar su montaje experimental.',
    priority: {
      observed: 'Desarrollo versus experimentación',
      decision: 'Separar 2.4 del bloque 2.6',
    },
  },
  {
    id: 'A2',
    label: 'A2 · Torres-Gutierrez et al. (2026)',
    journalAndDoi: 'Technologies · DOI 10.3390/technologies14020135',
    detail:
      'Referente que ordena componentes del sistema y verificación. Guió la arquitectura funcional en 2.3 y la evaluación en 2.6, sin trasladar su plataforma móvil ni servicios en nube.',
    priority: {
      observed: 'Componentes del sistema y evaluación',
      decision: 'Arquitectura en 2.3 y verificación en 2.6',
    },
  },
  {
    id: 'A4',
    label: 'A4 · Jamadarkhani et al. (2025)',
    journalAndDoi: 'Frontiers in Water · DOI 10.3389/frwa.2025.1586916',
    detail:
      'Referente que distingue adquisición, procesamiento y evaluación de datos. Fundamentó la secuencia 2.5, 2.6 y 2.7, sin adoptar algoritmos de filtrado o aprendizaje automático ajenos.',
    priority: {
      observed: 'Datos, procesamiento y evaluación',
      decision: 'Organizar 2.5, 2.6 y 2.7',
    },
  },
  {
    id: 'D1',
    label: 'D1 · Sykes et al. (2025)',
    journalAndDoi: 'Applications in Plant Sciences · DOI 10.1002/aps3.70010',
    detail:
      'Referente complementario incluido en el sustento previo para observar cómo se declara la procedencia y organización de conjuntos de datos.',
  },
  {
    id: 'D2',
    label: 'D2 · Herrera-Arroyo et al. (2025)',
    journalAndDoi: 'Applied System Innovation · DOI 10.3390/asi8040110',
    detail:
      'Referente complementario del sustento previo consultado por su secuencia escenario, materiales y condiciones de monitoreo.',
  },
  {
    id: 'A1',
    label: 'A1 · Axiotidis et al. (2025)',
    journalAndDoi:
      'Discover Applied Sciences · DOI 10.1007/s42452-024-06384-1',
    detail:
      'Referente complementario del sustento previo que separa hardware, comunicaciones e interfaz; no se trasladan calibraciones ajenas.',
  },
  {
    id: 'A3',
    label: 'A3 · Mamede et al. (2023)',
    journalAndDoi: 'Sensors · DOI 10.3390/s23094493',
    detail:
      'Referente complementario del sustento previo consultado para vincular arquitectura, componentes y funcionamiento.',
  },
]

const PRIORITY_ROWS = METHOD_PATTERNS.filter((p) => p.priority)
const COMPLEMENTARY_IDS: Array<MethodPatternDetail['id']> = [
  'D1',
  'D2',
  'A1',
  'A3',
]

export function Slide06MethodPatterns() {
  const [selectedId, setSelectedId] = useState<
    MethodPatternDetail['id'] | null
  >(null)
  const active = selectedId
    ? METHOD_PATTERNS.find((p) => p.id === selectedId) ?? null
    : null

  return (
    <SlideFrame
      slideNumber={6}
      totalSlides={EMAPAT_TOTAL_SLIDES}
      section="2. Materiales y métodos · Organización"
      brand={EMAPAT_BRAND}
      title="Referentes para organizar métodos"
      footerLeft="Referentes del sustento previo de organización (no equivalen a las 30 referencias del manuscrito ni a estudios de EMAPAT)."
      footerRightPrefix={EMAPAT_FOOTER_PREFIX}
      dense
      theme={HYDRO_SIGNAL_FRAME_THEME}
    >
      <div className="mb-[14px] flex items-center justify-between gap-4">
        <p className="m-0 text-[19px] leading-[1.3] text-[#52656A]">
          Revisamos cómo otros artículos organizan sus métodos para definir la
          estructura propia, sin importar sus experimentos.
        </p>
        <span className="shrink-0 rounded-[4px] border border-[#BDC9C5] bg-white px-3.5 py-1.5 font-mono text-[13px] font-semibold text-[#102D38]">
          7 referentes del sustento previo · 3 prioritarios
        </span>
      </div>

      {/* Matriz editorial de 3 filas prioritarias */}
      <div className="rounded-[6px] border border-[#BDC9C5] bg-white px-[22px] py-[14px]">
        <div className="grid grid-cols-[360px_380px_1fr] gap-[20px] border-b-2 border-[#102D38] pb-[10px] font-mono text-[12px] font-bold tracking-[1px] text-[#52656A] uppercase">
          <span>Referente del sustento previo</span>
          <span>Organización observada</span>
          <span>Decisión editorial</span>
        </div>

        <div className="divide-y divide-[#BDC9C5]">
          {PRIORITY_ROWS.map((row) => {
            const isSelected = selectedId === row.id
            return (
              <button
                key={row.id}
                type="button"
                onClick={() => setSelectedId(isSelected ? null : row.id)}
                className={`grid w-full cursor-pointer grid-cols-[360px_380px_1fr] items-center gap-[20px] px-2 py-[16px] text-left transition-colors ${
                  isSelected
                    ? 'bg-[#DDE9E7] text-[#102D38]'
                    : 'hover:bg-[#F5F4EF]'
                }`}
              >
                <div>
                  <span className="block text-[18px] font-semibold text-[#102D38]">
                    <b className="mr-2 font-mono text-[#007D83]">{row.id}</b>
                    {row.label.replace(`${row.id} · `, '')}
                  </span>
                  <span className="mt-0.5 block font-mono text-[11px] text-[#52656A]">
                    {row.journalAndDoi}
                  </span>
                </div>
                <span className="text-[18px] font-medium text-[#26333D]">
                  {row.priority?.observed}
                </span>
                <span className="text-[18px] font-semibold text-[#007D83]">
                  → {row.priority?.decision}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Franja inferior para los 4 complementarios + principio clave */}
      <div className="mt-[14px] flex items-center justify-between gap-4 rounded-[6px] border border-[#BDC9C5] bg-white px-[20px] py-[12px]">
        <div className="flex items-center gap-2">
          <span className="mr-1 font-mono text-[12px] font-semibold tracking-[1px] text-[#52656A] uppercase">
            Complementarios (sustento previo):
          </span>
          {COMPLEMENTARY_IDS.map((code) => {
            const isSelected = selectedId === code
            return (
              <button
                key={code}
                type="button"
                onClick={() => setSelectedId(isSelected ? null : code)}
                className={`cursor-pointer rounded-[4px] border px-3 py-1 font-mono text-[14px] font-semibold transition-colors ${
                  isSelected
                    ? 'border-[#007D83] bg-[#102D38] text-[#74B8BC]'
                    : 'border-[#BDC9C5] bg-[#F5F4EF] text-[#26333D] hover:border-[#007D83]'
                }`}
              >
                {code}
              </button>
            )
          })}
        </div>
        <span className="text-[17px] font-semibold text-[#102D38]">
          Tomamos principios de organización, no sus experimentos.
        </span>
      </div>

      {/* Panel fijo inferior */}
      <div className="mt-auto pt-[14px]">
        {active ? (
          <div className="flex items-center justify-between gap-5 rounded-[6px] border-l-[4px] border-[#007D83] bg-[#102D38] px-[22px] py-[14px] text-[#F5F4EF]">
            <div className="min-w-0">
              <div className="flex flex-wrap items-baseline gap-3">
                <b className="font-mono text-[15px] text-[#74B8BC]">
                  {active.label}
                </b>
                <span className="font-mono text-[12px] text-[#B9D4D5]">
                  {active.journalAndDoi}
                </span>
              </div>
              <p className="mt-1 mb-0 text-[15px] leading-[1.38] text-[#F5F4EF]">
                {active.detail}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSelectedId(null)}
              className="shrink-0 cursor-pointer rounded-[4px] border border-[#42616A] bg-[#143744] px-3 py-1.5 font-mono text-[12px] text-[#B9D4D5] hover:border-[#74B8BC] hover:text-white"
            >
              Cerrar detalle
            </button>
          </div>
        ) : (
          <div className="rounded-[4px] border border-dashed border-[#BDC9C5] px-[18px] py-[10px] text-[15px] text-[#52656A]">
            Selecciona cualquiera de los referentes (D3, A2, A4 o
            complementarios D1, D2, A1, A3) para consultar su criterio de
            organización.
          </div>
        )}
      </div>
    </SlideFrame>
  )
}

/* ==========================================================================
   SLIDE 07 — DOS FLUJOS DISTINTOS (DIAGRAMA NATIVO DE LA EXPOSICIÓN)
   ========================================================================== */
interface EditorialFlowNode {
  id: 'insumos' | 'auditoria' | 'estructura' | 'redaccion' | 'citas' | 'biblio'
  label: string
  detail: string
}

const EDITORIAL_FLOW_NODES: EditorialFlowNode[] = [
  {
    id: 'insumos',
    label: 'Literatura / tesis / plantilla',
    detail:
      'Reunión de la tesis original, publicaciones científicas relacionadas y criterios de la plantilla editorial UNAMAD.',
  },
  {
    id: 'auditoria',
    label: 'Selección y auditoría',
    detail:
      'Verificación de qué procedimientos, componentes y registros constaban documentalmente y qué límites debían declararse.',
  },
  {
    id: 'estructura',
    label: 'Estructura',
    detail:
      'Definición de los 8 párrafos de Introducción y las 7 subsecciones (2.1–2.7) de Materiales y métodos.',
  },
  {
    id: 'redaccion',
    label: 'Redacción',
    detail:
      'Redacción técnica directa de los procedimientos del estudio en las subsecciones 2.1 a 2.7.',
  },
  {
    id: 'citas',
    label: 'Citación en APA 7',
    detail:
      'Atribución de metodologías externas y documentación técnica pertinente junto con el reconocimiento de procedencia de la tesis.',
  },
  {
    id: 'biblio',
    label: 'Revisión bibliográfica',
    detail:
      'Consolidación del repertorio vigente en APA 7: 30 referencias en el documento (26 artículos de 2022–2026).',
  },
]

const STUDY_FLOW_STEPS = [
  {
    step: '01',
    title: 'Instalación y desarrollo del sistema',
    sub: 'Conexión domiciliaria, SW3L, arquitectura y aplicación web (2.1–2.4)',
  },
  {
    step: '02',
    title: 'Adquisición y comunicación',
    sub: 'Transmisión LoRaWAN / TTN y almacenamiento en PostgreSQL (2.3, 2.5)',
  },
  {
    step: '03',
    title: 'Organización de registros',
    sub: 'Conjunto A (122 filas) y Conjunto B (10 pares) sin fusión (2.5)',
  },
  {
    step: '04',
    title: 'Comparación descriptiva',
    sub: 'Comunicación, diferencias dᵢ y estadística descriptiva (2.6–2.7)',
  },
]

export function Slide07TwoFlows(_ctx: SlideRenderContext) {
  const [selectedNode, setSelectedNode] = useState<
    EditorialFlowNode['id'] | null
  >(null)
  const active = selectedNode
    ? EDITORIAL_FLOW_NODES.find((n) => n.id === selectedNode) ?? null
    : null

  return (
    <SlideFrame
      slideNumber={7}
      totalSlides={EMAPAT_TOTAL_SLIDES}
      section="2. Materiales y métodos · Delimitación"
      brand={EMAPAT_BRAND}
      title="Dos flujos distintos"
      footerLeft="Diagrama propio de la exposición (NO figura en el Word vigente). El artículo actual contiene solo 1 figura (Figura 1: arquitectura)."
      footerRightPrefix={EMAPAT_FOOTER_PREFIX}
      variant="dark"
      dense
      theme={HYDRO_SIGNAL_FRAME_THEME}
    >
      <div className="mb-[14px] flex items-center justify-between gap-4">
        <p className="m-0 text-[18px] leading-[1.3] text-[#B9D4D5]">
          Diferenciamos el proceso de preparación del manuscrito (Flujo A) de
          los procedimientos descritos en Materiales y métodos (Flujo B).
        </p>
        <span className="shrink-0 rounded-[4px] border border-[#C58A48] bg-[#143744] px-3.5 py-1 font-mono text-[13px] font-bold text-[#F1E4D4]">
          Diagrama de la exposición ≠ Figura del artículo
        </span>
      </div>

      <div className="flex min-h-0 flex-1 flex-col justify-between gap-[14px]">
        {/* FLUJO A: PREPARACIÓN EDITORIAL (DIAGRAMA DE LA EXPOSICIÓN) */}
        <div className="rounded-[6px] border border-[#42616A] bg-[#143744] p-[18px]">
          <div className="mb-[12px] flex items-center justify-between gap-3">
            <span className="font-mono text-[13px] font-bold tracking-[1.2px] text-[#74B8BC] uppercase">
              Flujo A · Preparación editorial de nuestro artículo (diagrama de
              la exposición)
            </span>
            <span className="font-mono text-[11px] text-[#B9D4D5]">
              Clic en cada paso para detalle
            </span>
          </div>

          <div className="grid grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr_auto_1fr_auto_1fr] items-center gap-1.5">
            {EDITORIAL_FLOW_NODES.map((node, idx) => {
              const isSelected = selectedNode === node.id
              return (
                <div key={node.id} className="contents">
                  <button
                    type="button"
                    onClick={() => setSelectedNode(isSelected ? null : node.id)}
                    className={`min-h-[66px] cursor-pointer rounded-[4px] border px-2.5 py-2 text-center transition-colors ${
                      isSelected
                        ? 'border-[#74B8BC] bg-[#007D83] text-[#F5F4EF]'
                        : 'border-[#42616A] bg-[#102D38] text-[#F5F4EF] hover:border-[#74B8BC]'
                    }`}
                  >
                    <span className="block font-mono text-[10px] text-[#74B8BC]">
                      A{idx + 1}
                    </span>
                    <span className="mt-0.5 block text-[14px] leading-snug font-semibold">
                      {node.label}
                    </span>
                  </button>
                  {idx < EDITORIAL_FLOW_NODES.length - 1 && (
                    <span className="font-mono text-[15px] text-[#74B8BC]">
                      →
                    </span>
                  )}
                </div>
              )
            })}
          </div>

          {active && (
            <div className="mt-[12px] flex items-center justify-between gap-3 rounded-[4px] border-l-[3px] border-[#74B8BC] bg-[#0B222B] px-4 py-2.5 text-[14px] text-[#F5F4EF]">
              <span>
                <b className="text-[#74B8BC]">{active.label}:</b>{' '}
                {active.detail}
              </span>
              <button
                type="button"
                onClick={() => setSelectedNode(null)}
                className="shrink-0 cursor-pointer font-mono text-[12px] text-[#B9D4D5] hover:text-white"
              >
                Cerrar ×
              </button>
            </div>
          )}
        </div>

        {/* FLUJO B: PROCEDIMIENTOS QUE DESCRIBE EL ARTÍCULO */}
        <div className="rounded-[6px] border border-[#007D83] bg-[#0B222B] p-[18px]">
          <div className="mb-[12px] flex items-center justify-between gap-3">
            <span className="font-mono text-[13px] font-bold tracking-[1.2px] text-[#F5F4EF] uppercase">
              Flujo B · Procedimientos descritos en el artículo
            </span>
            <span className="font-mono text-[11px] text-[#74B8BC]">
              Sección 2 · Materiales y métodos
            </span>
          </div>

          <div className="grid grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] items-stretch gap-2.5">
            {STUDY_FLOW_STEPS.map((item, idx) => (
              <div key={item.step} className="contents">
                <div className="flex flex-col justify-between rounded-[4px] border border-[#42616A] bg-[#102D38] px-3.5 py-3">
                  <div>
                    <span className="block font-mono text-[11px] font-bold text-[#74B8BC]">
                      PASO {item.step}
                    </span>
                    <b className="mt-1 block text-[16px] leading-snug text-[#F5F4EF]">
                      {item.title}
                    </b>
                  </div>
                  <p className="mt-2 mb-0 text-[13px] leading-[1.35] text-[#B9D4D5]">
                    {item.sub}
                  </p>
                </div>
                {idx < STUDY_FLOW_STEPS.length - 1 && (
                  <div className="flex items-center">
                    <span className="font-mono text-[18px] text-[#74B8BC]">
                      →
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Advertencia editorial explícita sobre la figura única */}
        <div className="flex items-center justify-between gap-4 rounded-[4px] border-l-[5px] border-[#C58A48] bg-[#143744] px-[18px] py-[11px]">
          <p className="m-0 text-[15px] leading-[1.35] text-[#F1E4D4]">
            <b>Aclaración sobre el Word vigente:</b> el Flujo A pertenece a esta
            exposición y no se publicó como figura del manuscrito. El documento
            actual contiene una única figura:{' '}
            <b className="text-[#F5F4EF]">
              Figura 1 (arquitectura funcional del sistema)
            </b>
            .
          </p>
        </div>
      </div>
    </SlideFrame>
  )
}

/* ==========================================================================
   SLIDE 08 — POR QUÉ MATERIALES Y MÉTODOS TIENE SIETE SUBSECCIONES (2.1–2.7)
   ========================================================================== */
interface SubsectionRow {
  code: '2.1' | '2.2' | '2.3' | '2.4' | '2.5' | '2.6' | '2.7'
  phase: 'Delimitación' | 'Construcción' | 'Adquisición / evaluación'
  phaseColor: string
  heading: string
  functionText: string
  detail: string
}

const SUBSECTION_ROWS: SubsectionRow[] = [
  {
    code: '2.1',
    phase: 'Delimitación',
    phaseColor: '#354257',
    heading: '2.1 Área y diseño del estudio',
    functionText: 'Dónde, qué diseño y unidad estudiada',
    detail:
      'Sitúa la conexión domiciliaria en Puerto Maldonado (EPS EMAPAT S.A.), define el estudio aplicado, cuantitativo y descriptivo comparativo, y distingue las dos unidades analíticas (122 registros y 10 pares).',
  },
  {
    code: '2.2',
    phase: 'Delimitación',
    phaseColor: '#354257',
    heading: '2.2 Materiales e instrumentos',
    functionText: 'Con qué equipo y fuentes de registro',
    detail:
      'Reúne en la Tabla 1 el sensor Dragino SW3L, medidor mecánico, gateway LoRaWAN, TTN, PostgreSQL, React/Next.js, Vercel, reporte web y ficha comparativa.',
  },
  {
    code: '2.3',
    phase: 'Construcción',
    phaseColor: '#007D83',
    heading: '2.3 Arquitectura del sistema IoT',
    functionText: 'Cómo se relacionan los componentes',
    detail:
      'Presenta la Figura 1 vigente con las cuatro capas funcionales (adquisición, comunicación, almacenamiento y visualización) y advierte que la integración TTN–PostgreSQL no quedó detallada.',
  },
  {
    code: '2.4',
    phase: 'Construcción',
    phaseColor: '#007D83',
    heading: '2.4 Desarrollo e implementación de la aplicación web',
    functionText: 'Cómo se organizó y programó la solución',
    detail:
      'Describe el desarrollo iterativo con Scrum-XP (exploración, planificación, desarrollo y producción) y el despliegue web, separado del diseño de evaluación científica.',
  },
  {
    code: '2.5',
    phase: 'Adquisición / evaluación',
    phaseColor: '#102D38',
    heading: '2.5 Adquisición y preparación de datos',
    functionText: 'Procedencia y tratamiento de dos fuentes',
    detail:
      'Resume en la Tabla 2 los dos conjuntos documentales (122 filas del reporte IoT y 10 pares de la ficha comparativa) manteniéndolos separados al no acreditarse simultaneidad.',
  },
  {
    code: '2.6',
    phase: 'Adquisición / evaluación',
    phaseColor: '#102D38',
    heading: '2.6 Evaluación del sistema',
    functionText:
      '2.6.1 Comunicación LoRaWAN · 2.6.2 Comparación de indicaciones de volumen',
    detail:
      'Separa la verificación de comunicación (2.6.1) de la comparación de diez pares de volumen (2.6.2) porque responden a procedimientos y evidencias distintas.',
  },
  {
    code: '2.7',
    phase: 'Adquisición / evaluación',
    phaseColor: '#102D38',
    heading: '2.7 Análisis de datos',
    functionText: 'Estadística descriptiva y diferencias entre indicaciones',
    detail:
      'Define la ecuación (1) dᵢ = V(IoT, i) − V(conv, i) en m³ y delimita el tratamiento a estadística descriptiva, sin pruebas de hipótesis ni equivalencia metrológica.',
  },
]

export function Slide08SubsectionsCorrespondence(_ctx: SlideRenderContext) {
  const [selectedCode, setSelectedCode] = useState<
    SubsectionRow['code'] | null
  >(null)
  const active = selectedCode
    ? SUBSECTION_ROWS.find((r) => r.code === selectedCode) ?? null
    : null

  return (
    <SlideFrame
      slideNumber={8}
      totalSlides={EMAPAT_TOTAL_SLIDES}
      section="2. Materiales y métodos · 2.1–2.7"
      brand={EMAPAT_BRAND}
      title="Por qué Materiales y métodos tiene siete subsecciones"
      footerLeft="Encabezados literales de ARTICULO_VIGENTE_EMAPAT.docx (2.1–2.7). Mapa explicativo de decisiones de organización, no prueba de eficiencia."
      footerRightPrefix={EMAPAT_FOOTER_PREFIX}
      dense
      theme={HYDRO_SIGNAL_FRAME_THEME}
    >
      <div className="mb-[12px] flex items-center justify-between gap-4">
        <p className="m-0 text-[18px] leading-[1.3] text-[#52656A]">
          Cada subsección resuelve una necesidad concreta de comprensión y
          trazabilidad dentro del manuscrito vigente.
        </p>
        <span className="shrink-0 rounded-[4px] bg-[#102D38] px-3.5 py-1 font-mono text-[13px] font-semibold text-[#74B8BC]">
          7 subsecciones · 2 subdivisiones (2.6.1 y 2.6.2)
        </span>
      </div>

      {/* Matriz editorial completa de 7 subsecciones */}
      <div className="flex min-h-0 flex-1 flex-col justify-between">
        <div className="rounded-[6px] border border-[#BDC9C5] bg-white px-[20px] py-[10px]">
          <div className="grid grid-cols-[205px_425px_1fr] gap-4 border-b-2 border-[#102D38] pb-2 font-mono text-[12px] font-bold tracking-[1px] text-[#52656A] uppercase">
            <span>Fase conceptual</span>
            <span>Apartado vigente (literal)</span>
            <span>Qué permite explicar</span>
          </div>

          <div className="divide-y divide-[#BDC9C5]">
            {SUBSECTION_ROWS.map((row) => {
              const isSelected = selectedCode === row.code
              return (
                <button
                  key={row.code}
                  type="button"
                  onClick={() => setSelectedCode(isSelected ? null : row.code)}
                  className={`grid w-full cursor-pointer grid-cols-[205px_425px_1fr] items-center gap-4 px-2 py-[10px] text-left transition-colors ${
                    isSelected
                      ? 'bg-[#DDE9E7] text-[#102D38]'
                      : 'hover:bg-[#F5F4EF]'
                  }`}
                >
                  <span
                    style={{ color: row.phaseColor }}
                    className="font-mono text-[13px] font-bold"
                  >
                    {row.phase}
                  </span>
                  <span className="text-[16px] font-semibold text-[#102D38]">
                    {row.heading}
                  </span>
                  <span
                    className={`text-[15px] ${
                      row.code === '2.6'
                        ? 'font-medium text-[#007D83]'
                        : 'text-[#26333D]'
                    }`}
                  >
                    {row.functionText}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Panel fijo de detalle */}
        <div className="mt-[12px] flex min-h-[68px] items-center rounded-[4px] border-l-[4px] border-[#007D83] bg-[#DDE9E7] px-[20px] py-[10px]">
          {active ? (
            <p className="m-0 text-[15px] leading-[1.38] text-[#102D38]">
              <b className="mr-2 font-mono text-[#007D83]">{active.heading}:</b>
              {active.detail}
            </p>
          ) : (
            <p className="m-0 text-[15px] text-[#52656A]">
              Selecciona cualquier subsección (2.1–2.7) para revisar qué decide
              y documenta en el Word vigente.
            </p>
          )}
        </div>
      </div>
    </SlideFrame>
  )
}

/* ==========================================================================
   SLIDE 09 — ARQUITECTURA COMO EVIDENCIA METODOLÓGICA (FIGURA 1 VIGENTE)
   ========================================================================== */
interface IotLayerNode {
  id: 'acq' | 'comm' | 'store' | 'viz'
  step: string
  name: string
  tech: string
  detail: string
}

const IOT_LAYERS: IotLayerNode[] = [
  {
    id: 'acq',
    step: '01',
    name: 'Adquisición',
    tech: 'Dragino SW3L',
    detail:
      'Registro de indicaciones de volumen en la conexión domiciliaria. Configuración efectiva, variante exacta y firmware no confirmados en la documentación.',
  },
  {
    id: 'comm',
    step: '02',
    name: 'Comunicación',
    tech: 'Gateway LoRaWAN / TTN',
    detail:
      'Recepción y reenvío de mensajes mediante red LoRaWAN y The Things Network (TTN). El modelo instalado del gateway no quedó corroborado.',
  },
  {
    id: 'store',
    step: '03',
    name: 'Almacenamiento',
    tech: 'PostgreSQL',
    detail:
      'Base de datos relacional para persistir volumen, fecha y hora. La flecha discontinua advierte que el mecanismo exacto de integración TTN–PostgreSQL no está detallado.',
  },
  {
    id: 'viz',
    step: '04',
    name: 'Visualización',
    tech: 'React / Next.js',
    detail:
      'Aplicación web desplegada para consultar históricos mediante tablas, gráficos y reportes; se documenta como capa funcional, no como resultado de eficacia.',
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

export function Slide09IotArchitecture({ onZoom }: SlideRenderContext) {
  const [selectedLayer, setSelectedLayer] = useState<IotLayerNode['id']>('acq')
  const active =
    IOT_LAYERS.find((l) => l.id === selectedLayer) ?? IOT_LAYERS[0]

  return (
    <SlideFrame
      slideNumber={9}
      totalSlides={EMAPAT_TOTAL_SLIDES}
      section="2. Materiales y métodos · 2.3"
      brand={EMAPAT_BRAND}
      title="Arquitectura como evidencia metodológica"
      footerLeft="Figura 1 del Word vigente (única figura publicada), subsección 2.3 Arquitectura del sistema IoT."
      footerRightPrefix={EMAPAT_FOOTER_PREFIX}
      variant="dark"
      dense
      theme={HYDRO_SIGNAL_FRAME_THEME}
    >
      <div className="mb-[14px] flex items-center justify-between gap-4">
        <p className="m-0 text-[18px] leading-[1.3] text-[#B9D4D5]">
          Conservamos la <b>Figura 1</b> en 2.3 para hacer reproducible el
          recorrido funcional entre capas, no para presentarla como resultado.
        </p>
        <span className="shrink-0 rounded-[4px] border border-[#42616A] bg-[#143744] px-3 py-1 font-mono text-[13px] font-semibold text-[#74B8BC]">
          Figura 1 vigente · 2.3 Arquitectura del sistema IoT
        </span>
      </div>

      {/* Diagrama horizontal de 4 capas con trazo discontinuo entre 02 y 03 */}
      <div className="mb-[16px] rounded-[6px] border border-[#42616A] bg-[#0B222B] px-[28px] py-[20px]">
        <div className="grid grid-cols-[1fr_72px_1fr_72px_1fr_72px_1fr] items-center">
          {IOT_LAYERS.map((layer, idx) => {
            const isSelected = selectedLayer === layer.id
            return (
              <div key={layer.id} className="contents">
                <button
                  type="button"
                  onClick={() => setSelectedLayer(layer.id)}
                  className="group flex cursor-pointer flex-col items-center text-center"
                >
                  <div
                    className={`flex h-[70px] w-[70px] items-center justify-center rounded-full border-2 transition-all ${
                      isSelected
                        ? 'border-[#74B8BC] bg-[#007D83] text-[#F5F4EF]'
                        : 'border-[#42616A] bg-[#102D38] text-[#74B8BC] group-hover:border-[#74B8BC]'
                    }`}
                  >
                    {renderLayerIcon(layer.id)}
                  </div>
                  <span className="mt-2 font-mono text-[12px] text-[#74B8BC]">
                    {layer.step}
                  </span>
                  <b
                    style={{ fontFamily: HYDRO_SIGNAL_FRAME_THEME.fontDisplay }}
                    className={`text-[20px] font-semibold ${
                      isSelected ? 'text-[#F5F4EF]' : 'text-[#B9D4D5]'
                    }`}
                  >
                    {layer.name}
                  </b>
                  <span className="mt-0.5 font-mono text-[13px] text-[#B9D4D5]">
                    {layer.tech}
                  </span>
                </button>

                {idx < IOT_LAYERS.length - 1 && (
                  <div className="flex flex-col items-center pb-10">
                    {idx === 1 ? (
                      <>
                        <div className="w-full border-t-2 border-dashed border-[#C58A48]" />
                        <span className="mt-1 font-mono text-[10px] text-[#C58A48]">
                          ⇢
                        </span>
                      </>
                    ) : (
                      <>
                        <div className="w-full border-t-2 border-[#74B8BC]" />
                        <span className="mt-1 font-mono text-[10px] text-[#74B8BC]">
                          →
                        </span>
                      </>
                    )}
                  </div>
                )}
              </div>
            )
          })}
        </div>

        <div className="mt-[12px] flex items-center justify-between border-t border-[#42616A] pt-[8px] font-mono text-[12px]">
          <span className="inline-flex items-center gap-2 text-[#F1E4D4]">
            <span className="inline-block w-6 border-t-2 border-dashed border-[#C58A48]" />
            Flecha discontinua: integración TTN–PostgreSQL no detallada en la
            documentación
          </span>
          <button
            type="button"
            onClick={() =>
              onZoom({
                src: sensorCampo,
                alt: 'Instalación del sensor; identificador cubierto. Consulta opcional, no es figura del artículo.',
                caption:
                  'Instalación del sensor Dragino SW3L (consulta opcional; identificador cubierto).',
              })
            }
            className="cursor-pointer text-[#B9D4D5] underline underline-offset-2 hover:text-[#F5F4EF]"
          >
            Consulta opcional: foto de sensor ↗
          </button>
        </div>
      </div>

      {/* Zona inferior: panel técnico del nodo + Figura 1 vigente y contraste tesis */}
      <div className="grid min-h-0 flex-1 grid-cols-[1.15fr_1.05fr] items-stretch gap-[20px]">
        <div className="flex flex-col justify-center rounded-[6px] border border-[#42616A] bg-[#143744] p-[20px]">
          <div className="mb-[10px] flex items-center justify-between border-b border-[#42616A] pb-[8px]">
            <span className="font-mono text-[14px] font-bold tracking-[1.2px] text-[#74B8BC] uppercase">
              {active.step} {active.name}
            </span>
            <span className="font-mono text-[13px] text-[#B9D4D5]">
              {active.tech}
            </span>
          </div>
          <p className="m-0 text-[18px] leading-[1.45] text-[#F5F4EF]">
            {active.detail}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-[14px]">
          <ZoomableFigure
            src={arquitecturaArticuloFinal}
            alt="Figura 1. Arquitectura funcional del sistema de medición inteligente del agua."
            caption="Ver Figura 1 del artículo"
            onZoom={onZoom}
            maxHeightClass="max-h-[145px]"
            tone="dark"
          />
          <ZoomableFigure
            src={arquitecturaOriginal}
            alt="Arquitectura original de la tesis (contraste opcional)."
            caption="Contraste: tesis original"
            onZoom={onZoom}
            maxHeightClass="max-h-[145px]"
            tone="dark"
          />
        </div>
      </div>
    </SlideFrame>
  )
}
