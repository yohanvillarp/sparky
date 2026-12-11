import { Cpu, Database, Monitor, Radio } from 'lucide-react'
import { useState } from 'react'
import arquitecturaArticuloFinal from '@/shared/assets/exposiciones/02-emapat-paper/arquitectura-articulo-final.png'
import arquitecturaOriginal from '@/shared/assets/exposiciones/02-emapat-paper/arquitectura-original.png'
import pipelineArticuloFinal from '@/shared/assets/exposiciones/02-emapat-paper/pipeline-articulo-final.png'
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
   SLIDE 06 — PATRONES QUE SUSTENTAN LA METODOLOGÍA (MATRIZ EDITORIAL)
   ========================================================================== */
interface MethodPatternDetail {
  id: 'D1' | 'D2' | 'D3' | 'A1' | 'A2' | 'A3' | 'A4'
  label: string
  sequence: string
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
    sequence: 'Sección 3: sistema y desarrollo → Sección 4: experimentos',
    detail:
      'Separar desarrollo tecnológico y evaluación científica. No adoptar el montaje experimental hidropónico.',
    priority: {
      observed: 'Desarrollo → Experimentos',
      decision: 'Separar construcción y evaluación',
    },
  },
  {
    id: 'A2',
    label: 'A2 · Torres-Gutierrez et al. (2026)',
    sequence: 'Arquitectura → Dispositivo IoT → Nube → Aplicación → Pruebas',
    detail:
      'Organizar los componentes y el recorrido de los datos. No trasladar su plataforma móvil o servicios en nube.',
    priority: {
      observed: 'Dispositivo → Nube → Aplicación',
      decision: 'Organizar por capas funcionales',
    },
  },
  {
    id: 'A4',
    label: 'A4 · Jamadarkhani et al. (2025)',
    sequence:
      'Sistema → Datos → Preprocesamiento → Estimación → Casos de estudio',
    detail:
      'Explicar la comparación y el análisis de mediciones. No adoptar filtrado, estimación ni aprendizaje automático ajenos al estudio.',
    priority: {
      observed: 'Adquisición → Procesamiento → Evaluación',
      decision: 'Describir registros, comparación y análisis',
    },
  },
  {
    id: 'D1',
    label: 'D1 · Sykes et al. (2025)',
    sequence: 'Datos → Entrenamiento y procesamiento → Ampliación → Evaluación',
    detail:
      'Métodos centrados en datos y criterios de evaluación. Adoptamos la descripción de la procedencia y selección de observaciones.',
  },
  {
    id: 'D2',
    label: 'D2 · Herrera-Arroyo et al. (2025)',
    sequence: 'Escenario → Materiales → Monitoreo → Validación y análisis',
    detail:
      'Adoptamos la descripción del escenario, instrumentos y condiciones. No trasladamos el diseño hidropónico ni las pruebas estadísticas ajenas.',
  },
  {
    id: 'A1',
    label: 'A1 · Axiotidis et al. (2025)',
    sequence:
      'Arquitectura y requisitos → Hardware y red → Firmware e interfaz → Evaluación',
    detail:
      'Describir los componentes propios y sus pruebas. No afirmar calibraciones que no consten en la tesis.',
  },
  {
    id: 'A3',
    label: 'A3 · Mamede et al. (2023)',
    sequence: 'Requisitos → Arquitectura → Componentes → Funcionamiento',
    detail:
      'Relacionar los requerimientos con las funciones y comprobaciones documentadas.',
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
      section="2. Materiales y métodos"
      brand={EMAPAT_BRAND}
      title="Referentes metodológicos y criterios de organización"
      footerLeft="M1–M2. Síntesis de la organización de siete artículos; no son encabezados literales."
      footerRightPrefix={EMAPAT_FOOTER_PREFIX}
      dense
      theme={HYDRO_SIGNAL_FRAME_THEME}
    >
      <div className="mb-[14px] flex items-center justify-between gap-4">
        <p className="m-0 text-[19px] leading-[1.3] text-[#52656A]">
          Los patrones de organización se adoptaron por su función científica;
          no se copiaron métodos de otros estudios.
        </p>
        <span className="shrink-0 rounded-[4px] border border-[#BDC9C5] bg-white px-3.5 py-1.5 font-mono text-[14px] font-semibold text-[#102D38]">
          7 artículos analizados · 3 referentes prioritarios
        </span>
      </div>

      {/* Matriz editorial de 3 filas principales */}
      <div className="rounded-[6px] border border-[#BDC9C5] bg-white px-[22px] py-[14px]">
        <div className="grid grid-cols-[350px_420px_1fr] gap-[20px] border-b-2 border-[#102D38] pb-[10px] font-mono text-[13px] font-bold tracking-[1px] text-[#52656A] uppercase">
          <span>Referente prioritario</span>
          <span>Patrón observado</span>
          <span>Decisión para EMAPAT</span>
        </div>

        <div className="divide-y divide-[#BDC9C5]">
          {PRIORITY_ROWS.map((row) => {
            const isSelected = selectedId === row.id
            return (
              <button
                key={row.id}
                type="button"
                onClick={() => setSelectedId(isSelected ? null : row.id)}
                className={`grid w-full cursor-pointer grid-cols-[350px_420px_1fr] items-center gap-[20px] px-2 py-[18px] text-left transition-colors ${
                  isSelected
                    ? 'bg-[#DDE9E7] text-[#102D38]'
                    : 'hover:bg-[#F5F4EF]'
                }`}
              >
                <span className="text-[19px] font-semibold text-[#102D38]">
                  <b className="mr-2 font-mono text-[#007D83]">{row.id}</b>
                  {row.label.replace(`${row.id} · `, '')}
                </span>
                <span className="text-[19px] font-medium text-[#26333D]">
                  {row.priority?.observed}
                </span>
                <span className="text-[19px] font-semibold text-[#007D83]">
                  → {row.priority?.decision}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Franja inferior para los 4 complementarios + tesis de cierre */}
      <div className="mt-[14px] flex items-center justify-between gap-4 rounded-[6px] border border-[#BDC9C5] bg-white px-[20px] py-[12px]">
        <div className="flex items-center gap-2">
          <span className="mr-1 font-mono text-[13px] font-semibold tracking-[1px] text-[#52656A] uppercase">
            Complementarios:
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
          Adoptamos estructuras; no protocolos experimentales ajenos.
        </span>
      </div>

      {/* Panel fijo inferior (cerrado inicialmente, sin desplazar el pie) */}
      <div className="mt-auto pt-[14px]">
        {active ? (
          <div className="flex items-center justify-between gap-5 rounded-[6px] border-l-[4px] border-[#007D83] bg-[#102D38] px-[22px] py-[14px] text-[#F5F4EF]">
            <div className="min-w-0">
              <div className="flex flex-wrap items-baseline gap-3">
                <b className="font-mono text-[15px] text-[#74B8BC]">
                  {active.label}
                </b>
                <span className="font-mono text-[13px] text-[#B9D4D5]">
                  {active.sequence}
                </span>
              </div>
              <p className="mt-1 mb-0 text-[16px] leading-[1.38] text-[#F5F4EF]">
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
            Selecciona cualquiera de los siete referentes (D3, A2, A4, D1, D2,
            A1, A3) para consultar su secuencia sintetizada y aporte.
          </div>
        )}
      </div>
    </SlideFrame>
  )
}

/* ==========================================================================
   SLIDE 07 — DOS FLUJOS, DOS FUNCIONES (FONDO OSCURO + FIGURA 1 AMPLIABLE)
   ========================================================================== */
interface ElaborationNode {
  id: 'ref' | 'evid' | 'dis' | 'red' | 'adap'
  label: string
  code: string
  detail: string
}

const ELABORATION_NODES: ElaborationNode[] = [
  {
    id: 'ref',
    label: 'Referentes',
    code: 'M1–M2',
    detail:
      'M1: análisis estructural de 7 artículos. M2: comparación de macroflujos, microflujos y flujo técnico.',
  },
  {
    id: 'evid',
    label: 'Evidencia',
    code: 'M3',
    detail:
      'M3: auditoría de la tesis y sus anexos. Identificación de procedimientos, registros y restricciones.',
  },
  {
    id: 'dis',
    label: 'Diseño',
    code: 'M4–M5',
    detail:
      'M4: flujo propio. M5: respaldo científico y técnico de instrumentos, comunicación y análisis.',
  },
  {
    id: 'red',
    label: 'Redacción',
    code: 'M6–M7',
    detail:
      'M6: borrador de Materiales y métodos. M7: revisión crítica y versión consolidada.',
  },
  {
    id: 'adap',
    label: 'Adaptación',
    code: 'M8 · D1–D5',
    detail:
      'M8: plantilla RAD, pipeline y revisión bibliográfica. D1–D5: separación de la sustentación y el texto científico.',
  },
]

export function Slide07TwoFlows({ onZoom }: SlideRenderContext) {
  const [selectedNode, setSelectedNode] = useState<
    ElaborationNode['id'] | null
  >(null)
  const active = selectedNode
    ? ELABORATION_NODES.find((n) => n.id === selectedNode) ?? null
    : null

  return (
    <SlideFrame
      slideNumber={7}
      totalSlides={EMAPAT_TOTAL_SLIDES}
      section="2. Materiales y métodos"
      brand={EMAPAT_BRAND}
      title="Flujo metodológico de la investigación y elaboración del manuscrito"
      footerLeft="Figura 1 del manuscrito depurado; tesis, pp. 18–21, 22–43, 54–57 y anexo 3."
      footerRightPrefix={EMAPAT_FOOTER_PREFIX}
      variant="dark"
      dense
      theme={HYDRO_SIGNAL_FRAME_THEME}
    >
      <div className="mb-[12px] flex items-center justify-between gap-4">
        <p className="m-0 text-[18px] leading-[1.3] text-[#B9D4D5]">
          El proceso de elaboración justifica la estructura, mientras que el
          pipeline del artículo representa los procedimientos de investigación.
        </p>
        <span className="shrink-0 rounded-[4px] border border-[#C58A48] bg-[#143744] px-3.5 py-1 font-mono text-[13px] font-bold text-[#F1E4D4]">
          No son el mismo flujo.
        </span>
      </div>

      <div className="grid min-h-0 flex-1 grid-cols-[1.45fr_0.55fr] items-stretch gap-[20px]">
        {/* Columna izquierda: dos bandas horizontales claramente diferenciadas */}
        <div className="flex flex-col justify-between gap-[12px]">
          {/* BANDA SUPERIOR: SUSTENTACIÓN (5 nodos clicables) */}
          <div className="rounded-[6px] border border-[#42616A] bg-[#143744] p-[16px]">
            <div className="mb-[10px] flex items-center justify-between">
              <span className="font-mono text-[13px] font-bold tracking-[1.2px] text-[#74B8BC] uppercase">
                SUSTENTACIÓN · Cómo construimos el artículo
              </span>
              <span className="font-mono text-[11px] text-[#B9D4D5]">
                Clic en cada nodo para detalle
              </span>
            </div>

            <div className="grid grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr_auto_1fr] items-center gap-1.5">
              {ELABORATION_NODES.map((node, idx) => {
                const isSelected = selectedNode === node.id
                return (
                  <div key={node.id} className="contents">
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedNode(isSelected ? null : node.id)
                      }
                      className={`cursor-pointer rounded-[4px] border px-2.5 py-2.5 text-center transition-colors ${
                        isSelected
                          ? 'border-[#74B8BC] bg-[#007D83] text-[#F5F4EF]'
                          : 'border-[#42616A] bg-[#102D38] text-[#F5F4EF] hover:border-[#74B8BC]'
                      }`}
                    >
                      <span className="block text-[15px] font-semibold">
                        {node.label}
                      </span>
                      <span className="mt-0.5 block font-mono text-[11px] text-[#74B8BC]">
                        {node.code}
                      </span>
                    </button>
                    {idx < ELABORATION_NODES.length - 1 && (
                      <span className="font-mono text-[15px] text-[#74B8BC]">
                        →
                      </span>
                    )}
                  </div>
                )
              })}
            </div>

            {/* Panel de detalle fijo para los 5 nodos */}
            {active && (
              <div className="mt-[10px] flex items-center justify-between gap-3 rounded-[4px] border-l-[3px] border-[#74B8BC] bg-[#0B222B] px-3.5 py-2 text-[14px] text-[#F5F4EF]">
                <span>
                  <b className="text-[#74B8BC]">{active.label}:</b>{' '}
                  {active.detail}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedNode(null)}
                  className="shrink-0 cursor-pointer font-mono text-[11px] text-[#B9D4D5] hover:text-white"
                >
                  ×
                </button>
              </div>
            )}
          </div>

          {/* BANDA INFERIOR: ARTÍCULO (3 fases + 3 ramas con trazo continuo vs discontinuo) */}
          <div className="flex flex-1 flex-col justify-between rounded-[6px] border border-[#007D83] bg-[#0B222B] p-[16px]">
            <span className="mb-[10px] block font-mono text-[13px] font-bold tracking-[1.2px] text-[#F5F4EF] uppercase">
              ARTÍCULO · Cómo se desarrolló y evaluó el sistema
            </span>

            <div className="grid grid-cols-[175px_auto_195px_auto_1fr] items-center gap-2">
              <div className="rounded-[4px] border border-[#74B8BC] bg-[#102D38] px-3 py-3 text-center">
                <span className="block font-mono text-[11px] text-[#74B8BC]">
                  FASE I
                </span>
                <b className="text-[16px] text-[#F5F4EF]">Delimitación</b>
              </div>

              <span className="font-mono text-[18px] text-[#74B8BC]">→</span>

              <div className="rounded-[4px] border border-[#74B8BC] bg-[#102D38] px-3 py-3 text-center">
                <span className="block font-mono text-[11px] text-[#74B8BC]">
                  FASE II
                </span>
                <b className="text-[16px] text-[#F5F4EF]">
                  Desarrollo tecnológico
                </b>
              </div>

              <span className="font-mono text-[18px] text-[#74B8BC]">→</span>

              {/* Fase III: Adquisición y evaluación con 3 ramas separadas */}
              <div className="rounded-[4px] border border-[#42616A] bg-[#102D38] p-2.5">
                <span className="mb-2 block font-mono text-[11px] font-bold text-[#74B8BC] uppercase">
                  FASE III · Adquisición y evaluación
                </span>
                <div className="space-y-1.5 text-[13px]">
                  <div className="flex items-center gap-2">
                    <span className="rounded-[3px] border border-[#74B8BC] bg-[#143744] px-2.5 py-1 font-medium text-[#F5F4EF]">
                      Pruebas de comunicación
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="rounded-[3px] border border-[#74B8BC] bg-[#143744] px-2.5 py-1 font-medium text-[#F5F4EF]">
                      Reporte IoT
                    </span>
                    <span
                      aria-hidden="true"
                      className="inline-block w-7 border-t-2 border-dashed border-[#C58A48]"
                    />
                    <span className="rounded-[3px] border border-dashed border-[#C58A48] bg-[#102D38] px-2.5 py-1 font-medium text-[#F1E4D4]">
                      A · Análisis temporal
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="rounded-[3px] border border-[#74B8BC] bg-[#143744] px-2.5 py-1 font-medium text-[#F5F4EF]">
                      Ficha comparativa
                    </span>
                    <span
                      aria-hidden="true"
                      className="inline-block w-7 border-t-2 border-dashed border-[#C58A48]"
                    />
                    <span className="rounded-[3px] border border-dashed border-[#C58A48] bg-[#102D38] px-2.5 py-1 font-medium text-[#F1E4D4]">
                      B · Recálculo descriptivo
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Leyenda explícita del diagrama */}
            <div className="mt-[10px] flex flex-wrap items-center gap-6 border-t border-[#42616A] pt-[8px] font-mono text-[12px] text-[#B9D4D5]">
              <span className="inline-flex items-center gap-2">
                <span className="inline-block w-6 border-t-2 border-[#74B8BC]" />
                Línea continua: procedimientos originales reportados
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="inline-block w-6 border-t-2 border-dashed border-[#C58A48]" />
                Línea discontinua: análisis documental complementario
              </span>
            </div>
          </div>
        </div>

        {/* Columna derecha: acceso a la Figura 1 real del artículo */}
        <div className="flex flex-col justify-center rounded-[6px] border border-[#42616A] bg-[#143744] p-[14px]">
          <ZoomableFigure
            src={pipelineArticuloFinal}
            alt="Figura 1. Flujo metodológico del desarrollo y evaluación del sistema de medición inteligente del agua."
            caption="Ver Figura 1 del artículo"
            onZoom={onZoom}
            maxHeightClass="max-h-[340px]"
            tone="dark"
          />
        </div>
      </div>
    </SlideFrame>
  )
}

/* ==========================================================================
   SLIDE 08 — CADA SUBSECCIÓN CUMPLE UNA FUNCIÓN (NUEVA · 2.1–2.7)
   ========================================================================== */
interface SubsectionRow {
  code: '2.1' | '2.2' | '2.3' | '2.4' | '2.5' | '2.6' | '2.7'
  phase: 'I. Delimitación' | 'II. Desarrollo' | 'III. Evaluación'
  phaseColor: string
  heading: string
  functionText: string
  detail: string
}

const SUBSECTION_ROWS: SubsectionRow[] = [
  {
    code: '2.1',
    phase: 'I. Delimitación',
    phaseColor: '#354257',
    heading: '2.1 Diseño y delimitación del estudio',
    functionText: 'Diseño, escenario y unidades de observación',
    detail:
      'Delimita el diseño aplicado, cuantitativo y descriptivo comparativo, el punto de monitoreo y las observaciones. Tesis, pp. 18–19 y 56; anexos 2 y 3.',
  },
  {
    code: '2.2',
    phase: 'I. Delimitación',
    phaseColor: '#354257',
    heading: '2.2 Materiales, instrumentos y variables',
    functionText: 'Equipos, tecnologías y magnitudes',
    detail:
      'Identifica SW3L, medidor convencional, comunicación, software y magnitudes observadas. Tesis, pp. 15–20, 31, 43 y 55; anexo 4.',
  },
  {
    code: '2.3',
    phase: 'II. Desarrollo',
    phaseColor: '#007D83',
    heading: '2.3 Diseño de la arquitectura IoT',
    functionText: 'Integración de cuatro capas',
    detail:
      'Explica adquisición, comunicación, almacenamiento y visualización sin asumir el mecanismo de ingestión no documentado. Tesis, pp. 19–20, 40–43, 55 y 58.',
  },
  {
    code: '2.4',
    phase: 'II. Desarrollo',
    phaseColor: '#007D83',
    heading: '2.4 Desarrollo e implementación del sistema',
    functionText: 'Requerimientos y Scrum-XP',
    detail:
      'Describe reuniones, historias de usuario, diseño, implementación y despliegue. Tesis, pp. 22–43.',
  },
  {
    code: '2.5',
    phase: 'III. Evaluación',
    phaseColor: '#102D38',
    heading: '2.5 Adquisición y preparación de datos',
    functionText: 'Procedencia y tratamiento de registros',
    detail:
      'Distingue reporte y ficha; describe transcripción, unidades, ordenamiento y tratamiento sin unión de las fuentes. Tesis, pp. 18–21; tabla 26 y anexo 3; recálculo complementario.',
  },
  {
    code: '2.6',
    phase: 'III. Evaluación',
    phaseColor: '#102D38',
    heading: '2.6 Evaluación del sistema',
    functionText:
      '2.6.1 Comunicación LoRaWAN / 2.6.2 Comparación de las mediciones',
    detail:
      '2.6.1 Evaluación de la comunicación LoRaWAN: pruebas reportadas, pp. 54–56. 2.6.2 Comparación de las mediciones: diez pares consignados por fecha, p. 56 y anexo 3.',
  },
  {
    code: '2.7',
    phase: 'III. Evaluación',
    phaseColor: '#102D38',
    heading: '2.7 Procesamiento y análisis estadístico',
    functionText: 'Estadística descriptiva y recálculos',
    detail:
      'Estadística original, pp. 56–57, y análisis complementario en Python 3.13.5: intervalos y estadística descriptiva.',
  },
]

export function Slide08SubsectionsCorrespondence({
  onZoom,
}: SlideRenderContext) {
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
      section="2. Materiales y métodos"
      brand={EMAPAT_BRAND}
      title="Estructura de Materiales y métodos (subsecciones 2.1–2.7)"
      footerLeft="Materiales y métodos depurados, 2.1–2.7; matriz de correspondencia del sustento estructural."
      footerRightPrefix={EMAPAT_FOOTER_PREFIX}
      dense
      theme={HYDRO_SIGNAL_FRAME_THEME}
    >
      <div className="mb-[12px] flex items-center justify-between gap-4">
        <p className="m-0 text-[18px] leading-[1.3] text-[#52656A]">
          Las siete subsecciones materializan las fases del pipeline y permiten
          rastrear cada procedimiento.
        </p>
        <div className="flex shrink-0 items-center gap-3">
          <span className="rounded-[4px] bg-[#102D38] px-3 py-1 font-mono text-[13px] font-semibold text-[#74B8BC]">
            3 fases · 7 subsecciones · 2 divisiones de evaluación
          </span>
        </div>
      </div>

      <div className="grid min-h-0 flex-1 grid-cols-[1fr_240px] items-stretch gap-[18px]">
        {/* Matriz editorial de 7 subsecciones con 3 bandas de fase */}
        <div className="flex flex-col justify-between">
          <div className="rounded-[6px] border border-[#BDC9C5] bg-white px-[16px] py-[8px]">
            <div className="grid grid-cols-[165px_365px_1fr] gap-3 border-b border-[#102D38] pb-1.5 font-mono text-[12px] font-bold tracking-[1px] text-[#52656A] uppercase">
              <span>Fase</span>
              <span>Subsección</span>
              <span>Función científica</span>
            </div>

            <div className="divide-y divide-[#BDC9C5]">
              {SUBSECTION_ROWS.map((row) => {
                const isSelected = selectedCode === row.code
                return (
                  <button
                    key={row.code}
                    type="button"
                    onClick={() =>
                      setSelectedCode(isSelected ? null : row.code)
                    }
                    className={`grid w-full cursor-pointer grid-cols-[165px_365px_1fr] items-center gap-3 px-2 py-[9px] text-left transition-colors ${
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

          {/* Panel fijo de evidencia (sin desplazar el pie) */}
          <div className="mt-[10px] flex min-h-[66px] items-center rounded-[4px] border-l-[4px] border-[#007D83] bg-[#DDE9E7] px-[18px] py-[10px]">
            {active ? (
              <p className="m-0 text-[15px] leading-[1.35] text-[#102D38]">
                <b className="mr-2 font-mono text-[#007D83]">
                  {active.heading}:
                </b>
                {active.detail}
              </p>
            ) : (
              <p className="m-0 text-[15px] text-[#52656A]">
                Selecciona cualquier fila (2.1–2.7) para ver su respaldo
                documental en la tesis y las divisiones de evaluación 2.6.1 y
                2.6.2.
              </p>
            )}
          </div>
        </div>

        {/* Acceso directo ampliable a la Figura 1 */}
        <div className="flex flex-col justify-center rounded-[6px] border border-[#BDC9C5] bg-white p-[12px]">
          <ZoomableFigure
            src={pipelineArticuloFinal}
            alt="Figura 1. Flujo metodológico del desarrollo y evaluación del sistema de medición inteligente del agua."
            caption="Ver pipeline publicado · Fig. 1"
            onZoom={onZoom}
            maxHeightClass="max-h-[340px]"
          />
        </div>
      </div>
    </SlideFrame>
  )
}

/* ==========================================================================
   SLIDE 09 — ARQUITECTURA: DEL SENSOR A LA CONSULTA (FONDO OSCURO + FIGURA 2)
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
      'SW3L: registro de volumen. Configuración efectiva, variante y firmware no confirmados.',
  },
  {
    id: 'comm',
    step: '02',
    name: 'Comunicación',
    tech: 'LoRaWAN / gateway / TTN',
    detail:
      'Gateway LoRaWAN y TTN: recepción y reenvío de mensajes. Modelo instalado del gateway no corroborado.',
  },
  {
    id: 'store',
    step: '03',
    name: 'Almacenamiento',
    tech: 'PostgreSQL',
    detail:
      'PostgreSQL; entidad WaterConsumption con volumen, fecha, hora e identificador. Mecanismo de integración TTN–PostgreSQL y papel de TagoIO no detallados.',
  },
  {
    id: 'viz',
    step: '04',
    name: 'Visualización',
    tech: 'React / Next.js',
    detail:
      'JavaScript, React y Next.js 14.2.7. Vercel para despliegue; consulta de históricos mediante tablas y gráficos.',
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
      title="2.3 Diseño de la arquitectura IoT"
      footerLeft="Figura 2 del manuscrito; tesis, pp. 19–20, 40–43, 55 y 58; patrón A2."
      footerRightPrefix={EMAPAT_FOOTER_PREFIX}
      variant="dark"
      dense
      theme={HYDRO_SIGNAL_FRAME_THEME}
    >
      <div className="mb-[14px] flex items-center justify-between gap-4">
        <p className="m-0 text-[19px] leading-[1.3] text-[#B9D4D5]">
          La arquitectura por componentes explica la integración tecnológica y
          sustenta la subsección 2.3.
        </p>
        <span className="shrink-0 rounded-[4px] border border-[#42616A] bg-[#143744] px-3 py-1 font-mono text-[13px] font-semibold text-[#74B8BC]">
          2.3 Diseño de la arquitectura IoT · Cuatro capas funcionales
        </span>
      </div>

      {/* Diagrama horizontal de 4 nodos circulares con trazo discontinuo entre 02 y 03 */}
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
            Trazo discontinuo: integración TTN–PostgreSQL no detallada
          </span>
          <button
            type="button"
            onClick={() =>
              onZoom({
                src: sensorCampo,
                alt: 'Instalación del sensor; identificador cubierto. No es figura del manuscrito final.',
                caption:
                  'Instalación del sensor Dragino SW3L (consulta opcional; identificador cubierto).',
              })
            }
            className="cursor-pointer text-[#B9D4D5] underline underline-offset-2 hover:text-[#F5F4EF]"
          >
            Consulta opcional: foto de sensor en campo ↗
          </button>
        </div>
      </div>

      {/* Zona inferior: panel técnico del nodo + Figura 2 del artículo y arquitectura original */}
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
            alt="Figura 2. Arquitectura funcional del sistema IoT."
            caption="Ver Figura 2 del artículo"
            onZoom={onZoom}
            maxHeightClass="max-h-[145px]"
            tone="dark"
          />
          <ZoomableFigure
            src={arquitecturaOriginal}
            alt="Arquitectura original de la tesis, p. 20."
            caption="Ver arquitectura de la tesis"
            onZoom={onZoom}
            maxHeightClass="max-h-[145px]"
            tone="dark"
          />
        </div>
      </div>
    </SlideFrame>
  )
}
