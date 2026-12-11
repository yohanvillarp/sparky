import { useState } from 'react'
import {
  SlideFrame,
  type SlideRenderContext,
} from '@/widgets/presentation-viewer'
import {
  EMAPAT_BRAND,
  EMAPAT_FOOTER_PREFIX,
  EMAPAT_TOTAL_SLIDES,
  HYDRO_SIGNAL_FRAME_THEME,
} from '../../model/theme'

/* ==========================================================================
   SLIDE 01 — PORTADA EDITORIAL ASIMÉTRICA (60% TEXTO / 40% SVG AGUA-IoT)
   ========================================================================== */
export function Slide01Cover() {
  return (
    <SlideFrame
      slideNumber={1}
      totalSlides={EMAPAT_TOTAL_SLIDES}
      section="Trabajo de investigación"
      brand={EMAPAT_BRAND}
      title="De la tesis al artículo científico"
      footerLeft="Autores consignados en el manuscrito: Bonifacio Fernández, Quispe Alvaro, Villar Presentación y Yupanqui Zapana (distintos de los dos expositores de clase)."
      footerRightPrefix={EMAPAT_FOOTER_PREFIX}
      variant="cover"
      theme={HYDRO_SIGNAL_FRAME_THEME}
    >
      <div className="grid grid-cols-[1.4fr_0.9fr] items-center gap-[40px]">
        <div className="min-w-0">
          <div className="mb-[16px] inline-flex items-center gap-3 border border-[#42616A] bg-[#143744] px-[14px] py-[6px] font-mono text-[13px] tracking-[1.4px] text-[#74B8BC] uppercase">
            <span>1. INTRODUCCIÓN · 2. MATERIALES Y MÉTODOS</span>
          </div>

          <h1
            style={{ fontFamily: HYDRO_SIGNAL_FRAME_THEME.fontDisplay }}
            className="mt-0 mb-[14px] text-[52px] leading-[1.08] font-semibold tracking-[-1.2px] text-[#F5F4EF]"
          >
            De la tesis al artículo científico
          </h1>

          <p className="mb-[18px] text-[22px] leading-[1.32] font-medium text-[#74B8BC]">
            Cómo elaboramos la Introducción y Materiales y métodos
          </p>

          <div className="mb-[24px] border-l-2 border-[#74B8BC] bg-[#143744]/85 px-4 py-3">
            <span className="mb-1 block font-mono text-[11px] tracking-[1.3px] text-[#74B8BC] uppercase">
              Manuscrito de referencia
            </span>
            <p className="m-0 text-[18px] leading-[1.36] font-medium text-[#F5F4EF]">
              «Sistema de medición inteligente del consumo de agua mediante
              LoRaWAN y monitoreo web en Puerto Maldonado»
            </p>
          </div>

          <div className="border-t border-[#42616A] pt-[20px]">
            <div className="grid grid-cols-[1.15fr_0.85fr] gap-[28px]">
              <div>
                <span className="mb-[6px] block font-mono text-[12px] tracking-[1.5px] text-[#74B8BC] uppercase">
                  Expositores
                </span>
                <p className="m-0 text-[18px] leading-[1.42] font-medium text-[#F5F4EF]">
                  Yohan Nikel Villar Presentación
                  <br />
                  Gian Franco Andree Yupanqui Zapana
                </p>
              </div>
              <div>
                <span className="mb-[6px] block font-mono text-[12px] tracking-[1.5px] text-[#74B8BC] uppercase">
                  Institución
                </span>
                <p className="m-0 text-[17px] leading-[1.42] text-[#B9D4D5]">
                  Universidad Nacional Amazónica de Madre de Dios
                  <br />
                  <span className="font-mono text-[13px] text-[#74B8BC]">
                    Trabajo de investigación · Diciembre de 2026
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Ilustración vectorial agua-IoT (nativa SVG) */}
        <div className="flex items-center justify-center">
          <svg
            viewBox="0 0 460 460"
            className="h-[430px] w-[430px]"
            role="img"
            aria-label="Ilustración vectorial agua conectada a señal IoT"
          >
            <circle
              cx="220"
              cy="228"
              r="182"
              fill="none"
              stroke="#42616A"
              strokeWidth="1"
              strokeDasharray="4 6"
            />
            <circle
              cx="220"
              cy="228"
              r="134"
              fill="none"
              stroke="#42616A"
              strokeWidth="1.2"
            />
            <circle
              cx="220"
              cy="228"
              r="88"
              fill="none"
              stroke="#74B8BC"
              strokeOpacity="0.45"
              strokeWidth="1.5"
            />

            <g
              fill="none"
              stroke="#74B8BC"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="donut-appear"
            >
              <path d="M 272 190 L 336 132 L 404 132" />
              <path d="M 284 236 L 354 236 L 414 236" />
              <path d="M 270 282 L 332 338 L 398 338" />
              <path d="M 164 236 L 96 236 L 56 196" stroke="#42616A" />
              <path d="M 176 286 L 116 346 L 68 346" stroke="#42616A" />
            </g>

            <circle cx="404" cy="132" r="7" fill="#74B8BC" />
            <circle
              cx="414"
              cy="236"
              r="8"
              fill="#007D83"
              stroke="#F5F4EF"
              strokeWidth="2"
            />
            <circle cx="398" cy="338" r="7" fill="#C58A48" />
            <circle cx="56" cy="196" r="5" fill="#42616A" />
            <circle cx="68" cy="346" r="5" fill="#42616A" />

            <text
              x="352"
              y="118"
              fill="#B9D4D5"
              fontSize="12"
              fontFamily="IBM Plex Mono, monospace"
            >
              LoRaWAN
            </text>
            <text
              x="362"
              y="220"
              fill="#F5F4EF"
              fontSize="12"
              fontFamily="IBM Plex Mono, monospace"
            >
              DATOS
            </text>
            <text
              x="342"
              y="324"
              fill="#C58A48"
              fontSize="12"
              fontFamily="IBM Plex Mono, monospace"
            >
              APA 7
            </text>

            <path
              d="M 220 116 C 220 116 146 202 146 254 C 146 296 179 330 220 330 C 261 330 294 296 294 254 C 294 202 220 116 220 116 Z"
              fill="#007D83"
              fillOpacity="0.22"
              stroke="#74B8BC"
              strokeWidth="2.8"
            />
            <path
              d="M 220 154 C 220 154 172 215 172 252 C 172 280 193 302 220 302 C 247 302 268 280 268 252 C 268 215 220 154 220 154 Z"
              fill="#007D83"
              fillOpacity="0.45"
              stroke="#F5F4EF"
              strokeOpacity="0.7"
              strokeWidth="1.4"
            />
            <path
              d="M 186 256 L 204 256 L 213 232 L 225 274 L 236 248 L 254 248"
              fill="none"
              stroke="#F5F4EF"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </SlideFrame>
  )
}

/* ==========================================================================
   SLIDE 02 — QUÉ ELABORAMOS Y CON QUÉ MATERIALES (3 BLOQUES + RUTA SECUNDARIA)
   ========================================================================== */
interface SourceBlock {
  id: 'tesis' | 'literatura' | 'producto'
  step: string
  title: string
  summary: string
  bullets: string[]
  accent?: boolean
}

const SCOPE_BLOCKS: SourceBlock[] = [
  {
    id: 'tesis',
    step: '01',
    title: 'Tesis original',
    summary:
      'Fuente primaria de hechos, arquitectura, desarrollo y registros documentados.',
    bullets: [
      'Estudio base de Bonifacio Fernández y Quispe Alvaro (2025).',
      'Delimitación del escenario domiciliario en Puerto Maldonado.',
      'Revisión crítica de anexos y límites empíricos.',
    ],
  },
  {
    id: 'literatura',
    step: '02',
    title: 'Literatura y criterios editoriales',
    summary:
      'Publicaciones pertinentes, referentes estructurales y plantilla UNAMAD.',
    bullets: [
      '30 referencias vigentes en APA 7 (26 artículos de 2022–2026).',
      'Referentes previos de organización para Introducción y Métodos.',
      'Formato y criterios de la plantilla editorial UNAMAD.',
    ],
  },
  {
    id: 'producto',
    step: '03',
    title: 'Dos secciones en el artículo',
    summary:
      'Producto redactado y depurado en el documento vigente (sin resultados).',
    bullets: [
      '1. Introducción: 8 párrafos argumentativos.',
      '2. Materiales y métodos: 7 subsecciones (2.1–2.7) y 2 subdivisiones.',
      '1 figura de arquitectura, 2 tablas editables y 1 ecuación.',
    ],
    accent: true,
  },
]

const HISTORICAL_ROUTE = [
  'Etapas de trabajo por sección: análisis de referentes, diseño estructural y redacción para Introducción y Materiales y métodos.',
  'Adecuación a la plantilla UNAMAD, revisión de citación y consolidación bibliográfica en APA 7 (30 referencias).',
  'Alcance de la entrega: secciones 1 y 2 redactadas; no incluye Resultados, Discusión ni Conclusiones.',
]

export function Slide02Process() {
  const [showRoute, setShowRoute] = useState(false)

  return (
    <SlideFrame
      slideNumber={2}
      totalSlides={EMAPAT_TOTAL_SLIDES}
      section="Alcance y fuentes"
      brand={EMAPAT_BRAND}
      title="Qué elaboramos y con qué materiales"
      footerLeft="Trabajo académico parcial; no se completaron resultados, discusión ni conclusiones."
      footerRightPrefix={EMAPAT_FOOTER_PREFIX}
      theme={HYDRO_SIGNAL_FRAME_THEME}
    >
      <div className="mb-[18px] flex items-baseline justify-between gap-6">
        <p className="m-0 max-w-[920px] text-[21px] leading-[1.35] text-[#52656A]">
          Tres insumos guiaron la redacción de un manuscrito parcial centrado
          exclusivamente en <b>Introducción</b> y <b>Materiales y métodos</b>.
        </p>
        <button
          type="button"
          onClick={() => setShowRoute((prev) => !prev)}
          className="shrink-0 cursor-pointer rounded-[4px] border border-[#007D83] bg-white px-3.5 py-2 font-mono text-[12px] font-semibold text-[#102D38] transition-colors hover:bg-[#102D38] hover:text-[#F5F4EF]"
        >
          {showRoute ? 'Ocultar etapas' : 'Ver etapas de elaboración'}
        </button>
      </div>

      {/* Flujo principal de 3 bloques */}
      <div className="grid min-h-0 flex-1 grid-cols-[1fr_auto_1fr_auto_1.08fr] items-stretch gap-3.5">
        {SCOPE_BLOCKS.map((block, idx) => (
          <div key={block.id} className="contents">
            <div
              className={`flex flex-col justify-between rounded-[6px] border p-[22px] ${
                block.accent
                  ? 'border-[#007D83] bg-[#102D38] text-[#F5F4EF]'
                  : 'border-[#BDC9C5] bg-white text-[#26333D]'
              }`}
            >
              <div>
                <div className="mb-3 flex items-baseline justify-between gap-2">
                  <span
                    className={`font-mono text-[13px] font-bold tracking-[1.2px] uppercase ${
                      block.accent ? 'text-[#74B8BC]' : 'text-[#007D83]'
                    }`}
                  >
                    Bloque {block.step}
                  </span>
                  {block.accent && (
                    <span className="rounded-[3px] border border-[#42616A] bg-[#143744] px-2 py-0.5 font-mono text-[11px] text-[#74B8BC]">
                      PRODUCTO VIGENTE
                    </span>
                  )}
                </div>

                <h3
                  style={{ fontFamily: HYDRO_SIGNAL_FRAME_THEME.fontDisplay }}
                  className={`mt-0 mb-2.5 text-[24px] leading-[1.2] font-semibold ${
                    block.accent ? 'text-[#F5F4EF]' : 'text-[#102D38]'
                  }`}
                >
                  {block.title}
                </h3>

                <p
                  className={`mt-0 mb-4 text-[16px] leading-[1.4] ${
                    block.accent ? 'text-[#B9D4D5]' : 'text-[#52656A]'
                  }`}
                >
                  {block.summary}
                </p>

                <ul className="m-0 list-none space-y-2.5 p-0 text-[15px] leading-[1.38]">
                  {block.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className={`border-l-[3px] pl-3 ${
                        block.accent
                          ? 'border-[#74B8BC] text-[#F5F4EF]'
                          : 'border-[#007D83] text-[#26333D]'
                      }`}
                    >
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {idx < SCOPE_BLOCKS.length - 1 && (
              <div className="flex items-center justify-center">
                <span className="font-mono text-[24px] font-bold text-[#007D83]">
                  →
                </span>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Franja inferior: delimitación de alcance o ruta histórica secundaria */}
      <div className="mt-[16px] rounded-[4px] border-l-[5px] border-[#C58A48] bg-[#F1E4D4] px-[20px] py-[12px] text-[#8A4C1D]">
        {showRoute ? (
          <div className="grid grid-cols-3 gap-5 text-[14px] leading-[1.35]">
            {HISTORICAL_ROUTE.map((item) => (
              <p key={item} className="m-0">
                {item}
              </p>
            ))}
          </div>
        ) : (
          <p className="m-0 text-[16px] font-semibold">
            Alcance de la exposición: explicamos cómo redactamos y justificamos
            las secciones 1 y 2; no exponemos resultados ni defensa del
            prototipo IoT.
          </p>
        )}
      </div>
    </SlideFrame>
  )
}

/* ==========================================================================
   SLIDE 03 — CÓMO CONSTRUIMOS LA INTRODUCCIÓN (4 DECISIONES · 8 PÁRRAFOS)
   ========================================================================== */
interface IntroDecision {
  id: 'D1' | 'D2' | 'D3' | 'D4'
  step: string
  title: string
  summary: string
  detail: string
  paragraphs: string
}

const INTRO_DECISIONS: IntroDecision[] = [
  {
    id: 'D1',
    step: '01',
    title: 'Establecer el problema de lectura y monitoreo',
    summary:
      'Abrir desde la telemedición como problema de ingeniería y las restricciones de las lecturas presenciales.',
    detail:
      'Se plantearon primero las limitaciones de resolución temporal y el alcance real de la información al usuario, evitando prometer ahorro automático de agua.',
    paragraphs: 'P1 – P3',
  },
  {
    id: 'D2',
    step: '02',
    title: 'Seleccionar publicaciones por contribución',
    summary:
      'Integrar fuentes por función argumentativa en lugar de listar autores o insertar una cita por oración.',
    detail:
      'Cada publicación responde a una pregunta concreta: modalidades de medición, resolución temporal, comportamiento/privacidad, arquitecturas IoT y LoRaWAN.',
    paragraphs: 'Corpus vigente',
  },
  {
    id: 'D3',
    step: '03',
    title: 'Sintetizar por temas tecnológicos y límites',
    summary:
      'Agrupar arquitectura IoT, comunicación LoRaWAN y experiencias aplicadas señalando límites de extrapolación.',
    detail:
      'Las publicaciones consultadas muestran configuraciones y entornos distintos; por ello se explica que sus resultados no acreditan automáticamente otra instalación.',
    paragraphs: 'P4 – P6',
  },
  {
    id: 'D4',
    step: '04',
    title: 'Cerrar con contexto local, objetivo y aporte delimitado',
    summary:
      'Conectar Puerto Maldonado y EPS EMAPAT S.A. con un objetivo verificable y sin generalizaciones.',
    detail:
      'Se distingue el índice de micromedición (97,39 %) de la automatización y se delimita el aporte a describir la integración y comparar lecturas documentadas.',
    paragraphs: 'P7 – P8',
  },
]

export function Slide03IntroReferences() {
  const [selectedId, setSelectedId] = useState<IntroDecision['id'] | null>(null)
  const active = selectedId
    ? INTRO_DECISIONS.find((d) => d.id === selectedId) ?? null
    : null

  return (
    <SlideFrame
      slideNumber={3}
      totalSlides={EMAPAT_TOTAL_SLIDES}
      section="1. Introducción · Elaboración"
      brand={EMAPAT_BRAND}
      title="Cómo construimos la introducción"
      footerLeft="Mapa de escritura basado en el Word vigente (8 párrafos) y el corpus bibliográfico actual (30 referencias totales en el manuscrito)."
      footerRightPrefix={EMAPAT_FOOTER_PREFIX}
      dense
      theme={HYDRO_SIGNAL_FRAME_THEME}
    >
      <div className="mb-[14px] flex items-center justify-between gap-4">
        <p className="m-0 text-[19px] leading-[1.3] text-[#52656A]">
          Organizamos las fuentes alrededor de preguntas concretas de redacción,
          no como un catálogo de autores ni como experimentos propios.
        </p>
        <span className="shrink-0 rounded-[4px] border border-[#007D83] bg-[#102D38] px-3.5 py-1.5 font-mono text-[14px] font-semibold text-[#74B8BC]">
          8 párrafos en el Word vigente
        </span>
      </div>

      <div className="grid min-h-0 flex-1 grid-cols-2 gap-[14px]">
        {INTRO_DECISIONS.map((item) => {
          const isSelected = selectedId === item.id
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedId(isSelected ? null : item.id)}
              className={`flex cursor-pointer flex-col justify-between rounded-[6px] border border-l-[5px] p-[18px] text-left transition-colors ${
                isSelected
                  ? 'border-[#007D83] bg-[#DDE9E7]'
                  : 'border-[#BDC9C5] border-l-[#007D83] bg-white hover:border-[#007D83]'
              }`}
            >
              <div>
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="font-mono text-[13px] font-bold text-[#007D83] uppercase">
                    Decisión {item.step}
                  </span>
                  <span className="rounded-[3px] bg-[#F5F4EF] px-2.5 py-0.5 font-mono text-[12px] font-semibold text-[#102D38]">
                    {item.paragraphs}
                  </span>
                </div>

                <h3
                  style={{ fontFamily: HYDRO_SIGNAL_FRAME_THEME.fontDisplay }}
                  className="mt-0 mb-2 text-[21px] leading-[1.22] font-semibold text-[#102D38]"
                >
                  {item.title}
                </h3>

                <p className="m-0 text-[16px] leading-[1.4] text-[#26333D]">
                  {item.summary}
                </p>
              </div>

              <span className="mt-3 block font-mono text-[12px] text-[#007D83]">
                {isSelected ? 'Ocultar criterio' : 'Ver criterio editorial →'}
              </span>
            </button>
          )
        })}
      </div>

      {/* Panel inferior de detalle */}
      <div className="mt-[14px] rounded-[4px] border-l-[4px] border-[#007D83] bg-[#DDE9E7] px-[20px] py-[13px]">
        {active ? (
          <p className="m-0 text-[16px] leading-[1.38] text-[#102D38]">
            <b className="mr-2 font-mono text-[#007D83]">
              Decisión {active.step} ({active.paragraphs}):
            </b>
            {active.detail}
          </p>
        ) : (
          <p className="m-0 text-[16px] font-medium text-[#102D38]">
            Las investigaciones de IoT citadas sustentan el marco temático; no
            se presentan como ensayos realizados por nuestro equipo.{' '}
            <span className="text-[14px] font-normal text-[#52656A]">
              (Haz clic en cualquier decisión para ampliar el criterio.)
            </span>
          </p>
        )}
      </div>
    </SlideFrame>
  )
}

/* ==========================================================================
   SLIDE 04 — NUESTRO FLUJO ARGUMENTATIVO (8 PÁRRAFOS DEL WORD VIGENTE)
   ========================================================================== */
interface IntroParagraphNode {
  id: 'P1' | 'P2' | 'P3' | 'P4' | 'P5' | 'P6' | 'P7' | 'P8'
  block: string
  role: string
  summary: string
  sourcesNote: string
  tone?: 'default' | 'warning' | 'accent'
}

const OWN_INTRO_FLOW: IntroParagraphNode[] = [
  {
    id: 'P1',
    block: 'Bloque 1 · Contexto',
    role: 'Telemedición como contexto de ingeniería',
    summary:
      'Ubica la medición inteligente en la intersección de ingeniería hidráulica, sistemas de información e IoT, reconociendo diversidad de modalidades.',
    sourcesNote:
      'Zapata-Sierra et al. (2024); Chávez-Flores et al. (2026); Ahmed et al. (2025); Chakir y Aaroud (2026).',
  },
  {
    id: 'P2',
    block: 'Bloque 1 · Contexto',
    role: 'Limitaciones de lecturas presenciales y resolución temporal',
    summary:
      'Explica qué no describen las lecturas periódicas y cómo la resolución temporal condiciona cualquier análisis posterior.',
    sourcesNote:
      'Heydari et al. (2022); Cristiano et al. (2024); Obaid et al. (2024); Nguyen et al. (2025); Fang et al. (2026).',
  },
  {
    id: 'P3',
    block: 'Bloque 2 · Cautela y alcance',
    role: 'Información de consumo y cautela sobre ahorro no garantizado',
    summary:
      'Advierte que instalar un medidor inteligente no garantiza ahorro por sí solo y que los registros domiciliarios implican consideraciones de privacidad.',
    sourcesNote:
      'Rupiper et al. (2024); Clò et al. (2024); Wang et al. (2025); Cardell-Oliver et al. (2024).',
  },
  {
    id: 'P4',
    block: 'Bloque 2 · Cautela y alcance',
    role: 'Integración IoT de sensor, comunicaciones y plataforma',
    summary:
      'Sintetiza cómo se articulan sensores, comunicaciones, almacenamiento e interfaz, exigiendo correspondencia entre diseño e instrumentación real.',
    sourcesNote:
      'Andrić et al. (2022); Mamede et al. (2023); Jamadarkhani et al. (2025); Axiotidis et al. (2025).',
  },
  {
    id: 'P5',
    block: 'Bloque 3 · LoRaWAN y límites',
    role: 'LoRaWAN y condiciones de operación',
    summary:
      'Justifica LoRaWAN como comunicación de bajo consumo, precisando que alcance, continuidad y energía dependen de condiciones locales medibles.',
    sourcesNote:
      'Khairullah et al. (2025); Alghamdi et al. (2022); Al-Sammak et al. (2025); Inga et al. (2025); Bexiga et al. (2026).',
  },
  {
    id: 'P6',
    block: 'Bloque 3 · LoRaWAN y límites',
    role: 'Experiencias aplicadas y límites de extrapolación',
    summary:
      'Reúne implementaciones reales y aclara por qué sus resultados no acreditan automáticamente el rendimiento de otra instalación.',
    sourcesNote:
      'Morales-Alvarez et al. (2023); Yauri et al. (2023); Torres-Gutierrez et al. (2026); Marar y Marar (2024).',
    tone: 'warning',
  },
  {
    id: 'P7',
    block: 'Bloque 4 · Escenario y cierre',
    role: 'Contexto Puerto Maldonado / EMAPAT y micromedición ≠ automatización',
    summary:
      'Sitúa la prestación de EPS EMAPAT S.A. (24 566 conexiones; 97,39 % de micromedición) y aclara que el estudio observa una conexión domiciliaria.',
    sourcesNote: 'EPS EMAPAT S.A. (2023).',
    tone: 'warning',
  },
  {
    id: 'P8',
    block: 'Bloque 4 · Escenario y cierre',
    role: 'Objetivo y contribución delimitada del artículo',
    summary:
      'Formula el objetivo de desarrollo, transmisión LoRaWAN y comparación descriptiva, delimitado a la información documentada sin generalización.',
    sourcesNote: 'Formulación propia del manuscrito vigente.',
    tone: 'accent',
  },
]

export function Slide04OwnIntroFlow() {
  const [selectedId, setSelectedId] = useState<IntroParagraphNode['id']>('P8')
  const active =
    OWN_INTRO_FLOW.find((item) => item.id === selectedId) ?? OWN_INTRO_FLOW[7]

  return (
    <SlideFrame
      slideNumber={4}
      totalSlides={EMAPAT_TOTAL_SLIDES}
      section="1. Introducción · 8 párrafos"
      brand={EMAPAT_BRAND}
      title="Nuestro flujo argumentativo"
      footerLeft="Esto muestra por qué cada párrafo está en la Introducción, no sus resultados. Fuente: ARTICULO_VIGENTE_EMAPAT.docx."
      footerRightPrefix={EMAPAT_FOOTER_PREFIX}
      dense
      theme={HYDRO_SIGNAL_FRAME_THEME}
    >
      <div className="grid min-h-0 flex-1 grid-cols-[1.38fr_0.82fr] items-stretch gap-[28px]">
        {/* Secuencia de 8 párrafos en 4 bloques */}
        <div className="flex flex-col justify-between gap-[6px]">
          {OWN_INTRO_FLOW.map((node, idx) => {
            const isSelected = selectedId === node.id
            const insetPx = Math.floor(idx / 2) * 14
            return (
              <div
                key={node.id}
                style={{
                  paddingLeft: `${insetPx}px`,
                  paddingRight: `${insetPx}px`,
                }}
              >
                <button
                  type="button"
                  onClick={() => setSelectedId(node.id)}
                  className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-[4px] border px-3.5 py-[8px] text-left transition-all ${
                    isSelected
                      ? node.tone === 'warning'
                        ? 'border-[#C58A48] bg-[#F1E4D4] text-[#8A4C1D]'
                        : 'border-[#007D83] bg-[#102D38] text-[#F5F4EF]'
                      : node.tone === 'accent'
                        ? 'border-[#007D83] bg-[#DDE9E7] text-[#102D38] hover:bg-[#cde0dd]'
                        : node.tone === 'warning'
                          ? 'border-[#C58A48] bg-[#F1E4D4]/75 text-[#8A4C1D] hover:bg-[#F1E4D4]'
                          : 'border-[#BDC9C5] bg-white text-[#26333D] hover:border-[#007D83]'
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      className={`shrink-0 font-mono text-[14px] font-bold ${
                        isSelected && node.tone !== 'warning'
                          ? 'text-[#74B8BC]'
                          : node.tone === 'warning'
                            ? 'text-[#8A4C1D]'
                            : 'text-[#007D83]'
                      }`}
                    >
                      {node.id}
                    </span>
                    <span className="truncate text-[16px] font-medium">
                      {node.role}
                    </span>
                  </div>
                  <span
                    className={`shrink-0 font-mono text-[11px] ${
                      isSelected && node.tone !== 'warning'
                        ? 'text-[#B9D4D5]'
                        : 'text-[#52656A]'
                    }`}
                  >
                    {node.block.split(' · ')[0]}
                  </span>
                </button>
              </div>
            )
          })}
        </div>

        {/* Panel lateral dinámico */}
        <aside className="flex flex-col justify-between rounded-[6px] border border-[#BDC9C5] bg-white p-[24px]">
          <div>
            <div className="mb-[12px] flex items-center justify-between gap-2">
              <span className="font-mono text-[13px] font-bold tracking-[1.2px] text-[#007D83] uppercase">
                Párrafo seleccionado · {active.id}
              </span>
              <span className="rounded-[4px] bg-[#DDE9E7] px-2.5 py-0.5 font-mono text-[12px] font-semibold text-[#102D38]">
                {active.block}
              </span>
            </div>

            <h3
              style={{ fontFamily: HYDRO_SIGNAL_FRAME_THEME.fontDisplay }}
              className="mt-0 mb-[14px] text-[23px] leading-[1.22] font-semibold text-[#102D38]"
            >
              {active.role}
            </h3>

            <p className="m-0 text-[18px] leading-[1.45] text-[#26333D]">
              {active.summary}
            </p>

            <div className="mt-[20px] border-t border-[#BDC9C5] pt-[14px]">
              <span className="mb-1 block font-mono text-[11px] font-bold tracking-[1px] text-[#52656A] uppercase">
                Fuentes articuladas en {active.id}
              </span>
              <p className="m-0 text-[14px] leading-[1.4] text-[#52656A]">
                {active.sourcesNote}
              </p>
            </div>
          </div>

          <div className="rounded-[4px] bg-[#102D38] px-4 py-3 text-[13px] leading-[1.38] text-[#F5F4EF]">
            <b className="font-mono text-[#74B8BC]">8 párrafos · 4 bloques:</b>{' '}
            cada párrafo cumple una función argumentativa hasta delimitar el
            objetivo en P8.
          </div>
        </aside>
      </div>
    </SlideFrame>
  )
}

/* ==========================================================================
   SLIDE 05 — DEL PROBLEMA AL OBJETIVO DEL ARTÍCULO (CONTRASTE Y LÍMITES)
   ========================================================================== */
interface CoherenceStation {
  num: string
  label: string
  text: string
  quote: string
  source: string
  tone: 'default' | 'warning' | 'accent'
}

const COHERENCE_STATIONS: CoherenceStation[] = [
  {
    num: '01',
    label: 'Contexto local',
    text: 'EPS EMAPAT S.A. presta servicio en Puerto Maldonado; 24 566 conexiones y 97,39 % de micromedición.',
    quote:
      '«Este indicador expresa la proporción de conexiones con medidor leído por la empresa, no la presencia de sistemas de telemedición (EPS EMAPAT S.A., 2023).»',
    source: 'Introducción, P7',
    tone: 'default',
  },
  {
    num: '02',
    label: 'Problema identificado',
    text: 'Las lecturas presenciales no describen variaciones intermedias y los antecedentes no acreditan otra instalación.',
    quote:
      '«Aunque estas experiencias sirven como referencia, sus resultados no acreditan el rendimiento ni la concordancia de mediciones de otra instalación con dispositivos y condiciones diferentes.»',
    source: 'Introducción, P2 y P6',
    tone: 'warning',
  },
  {
    num: '03',
    label: 'Objetivo',
    text: 'Desarrollar la aplicación web IoT, implementar LoRaWAN y comparar descriptivamente lecturas de volumen.',
    quote:
      '«Desarrollar una aplicación web basada en IoT [...] implementar la transmisión de lecturas mediante LoRaWAN y comparar descriptivamente las indicaciones de un sensor de flujo con las de un medidor convencional.»',
    source: 'Introducción, P8',
    tone: 'accent',
  },
  {
    num: '04',
    label: 'Alcance del estudio',
    text: 'Una conexión domiciliaria en Puerto Maldonado; análisis delimitado a la información documentada.',
    quote:
      '«El análisis se delimitó a la información documentada, sin presuponer equivalencia metrológica ni generalización a otras conexiones.»',
    source: 'Introducción, P7 y P8',
    tone: 'default',
  },
]

export function Slide05Coherence(_ctx: SlideRenderContext) {
  const [selectedNum, setSelectedNum] = useState<string | null>(null)
  const active = selectedNum
    ? COHERENCE_STATIONS.find((s) => s.num === selectedNum) ?? null
    : null

  return (
    <SlideFrame
      slideNumber={5}
      totalSlides={EMAPAT_TOTAL_SLIDES}
      section="1. Introducción · Delimitación"
      brand={EMAPAT_BRAND}
      title="Del problema al objetivo del artículo"
      footerLeft="EPS EMAPAT S.A. (2023); ARTICULO_VIGENTE_EMAPAT.docx, P2 y P6–P8."
      footerRightPrefix={EMAPAT_FOOTER_PREFIX}
      theme={HYDRO_SIGNAL_FRAME_THEME}
    >
      <p className="mt-0 mb-[22px] max-w-[1160px] text-[20px] leading-[1.36] text-[#52656A]">
        La Introducción conecta el escenario de EPS EMAPAT S.A. con el problema
        identificado, el objetivo de investigación y un alcance delimitado a la
        evidencia documentada.
      </p>

      {/* Secuencia horizontal de 4 estaciones conectadas */}
      <div className="relative">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[34px] right-[12%] left-[12%] h-[2px] bg-[#74B8BC]"
        />

        <div className="relative grid grid-cols-4 gap-[20px]">
          {COHERENCE_STATIONS.map((station) => {
            const isSelected = selectedNum === station.num
            const isWarning = station.tone === 'warning'
            const isAccent = station.tone === 'accent'
            return (
              <button
                key={station.num}
                type="button"
                onClick={() =>
                  setSelectedNum(isSelected ? null : station.num)
                }
                className={`flex cursor-pointer flex-col items-start rounded-[6px] border p-[20px] text-left transition-all ${
                  isSelected
                    ? isWarning
                      ? 'border-[#8A4C1D] bg-[#F1E4D4]'
                      : 'border-[#007D83] bg-[#DDE9E7]'
                    : isWarning
                      ? 'border-[#C58A48] bg-[#F1E4D4]/65 hover:bg-[#F1E4D4]'
                      : 'border-[#BDC9C5] bg-white hover:border-[#007D83]'
                }`}
              >
                <div className="mb-[12px] flex items-center gap-3">
                  <span
                    className={`inline-flex h-[34px] w-[34px] items-center justify-center rounded-full font-mono text-[14px] font-bold ${
                      isWarning
                        ? 'bg-[#C58A48] text-white'
                        : isAccent
                          ? 'bg-[#007D83] text-white'
                          : 'bg-[#102D38] text-[#F5F4EF]'
                    }`}
                  >
                    {station.num}
                  </span>
                  <b
                    style={{ fontFamily: HYDRO_SIGNAL_FRAME_THEME.fontDisplay }}
                    className={`text-[20px] font-semibold ${
                      isWarning ? 'text-[#8A4C1D]' : 'text-[#102D38]'
                    }`}
                  >
                    {station.label}
                  </b>
                </div>

                <p className="m-0 text-[17px] leading-[1.4] text-[#26333D]">
                  {station.text}
                </p>

                <span className="mt-auto pt-[14px] font-mono text-[12px] text-[#007D83]">
                  {isSelected ? 'Ocultar cita' : 'Ver respaldo textual →'}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Fragmento de respaldo o contexto institucional EMAPAT */}
      <div className="mt-auto pt-[20px]">
        {active ? (
          <div
            className={`rounded-[6px] border-l-[5px] px-[22px] py-[16px] ${
              active.tone === 'warning'
                ? 'border-[#C58A48] bg-[#F1E4D4] text-[#8A4C1D]'
                : 'border-[#007D83] bg-[#102D38] text-[#F5F4EF]'
            }`}
          >
            <span
              className={`mb-1 block font-mono text-[12px] font-semibold tracking-[1.2px] uppercase ${
                active.tone === 'warning' ? 'text-[#8A4C1D]' : 'text-[#74B8BC]'
              }`}
            >
              Respaldo textual · {active.label} ({active.source})
            </span>
            <p className="m-0 text-[18px] leading-[1.4] italic">
              {active.quote}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-[1.2fr_1fr] items-center gap-[24px] rounded-[6px] border border-[#BDC9C5] bg-white px-[24px] py-[16px]">
            <div className="flex items-center gap-[28px]">
              <div>
                <b className="block font-mono text-[32px] leading-none text-[#102D38] tabular-nums">
                  24 566
                </b>
                <span className="mt-1 block text-[14px] text-[#52656A]">
                  conexiones de agua potable (2023)
                </span>
              </div>
              <div className="h-[40px] w-px bg-[#BDC9C5]" />
              <div>
                <b className="block font-mono text-[32px] leading-none text-[#007D83] tabular-nums">
                  97,39 %
                </b>
                <span className="mt-1 block text-[14px] text-[#52656A]">
                  micromedición (EPS EMAPAT S.A.)
                </span>
              </div>
            </div>
            <p className="m-0 border-l-[3px] border-[#C58A48] pl-4 text-[15px] leading-[1.38] text-[#8A4C1D]">
              <b>Nota documental:</b> la micromedición indica conexiones con
              medidor leído por la empresa, no sistemas de telemedición.
            </p>
          </div>
        )}
      </div>
    </SlideFrame>
  )
}
