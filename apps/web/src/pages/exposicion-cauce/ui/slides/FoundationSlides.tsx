import {
  Building2,
  Compass,
  Cpu,
  FileSearch,
  Globe,
  Leaf,
  MapPin,
  MessageSquareHeart,
  ShieldCheck,
  Users,
} from 'lucide-react'
import { useState } from 'react'
import cauceLogo from '@/shared/assets/exposiciones/03-cauce-typo3/cauce-logo.png'
import organigramaInforme from '@/shared/assets/exposiciones/03-cauce-typo3/organigrama-informe.png'
import unamadEscudo from '@/shared/assets/exposiciones/03-cauce-typo3/unamad-escudo.jpg'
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
   SLIDE 01 — CARÁTULA CORPORATIVA Y ACADÉMICA
   ========================================================================== */
const TEAM_MEMBERS = [
  'Yohan Nikel Villar Presentación',
  'Yupanqui Zapana Gian Franco Andree',
  'Panduro Sangama German',
  'Mamani Mamani Angel Damian',
  'Rojas Auccacusi Jhonel',
]

export function Slide01Cover() {
  return (
    <SlideFrame
      slideNumber={1}
      totalSlides={CAUCE_TOTAL_SLIDES}
      section="Gerencia de TI · Unidad II"
      brand={CAUCE_BRAND}
      title="Corporaciones y portales gubernamentales"
      footerLeft="Universidad Nacional Amazónica de Madre de Dios · Facultad de Ingeniería · Escuela Profesional de Ingeniería de Sistemas e Informática"
      footerRightPrefix="PUERTO MALDONADO, PERÚ · 2026"
      variant="cover"
      theme={CAUCE_FRAME_THEME}
    >
      <div className="grid grid-cols-[1.42fr_0.88fr] items-center gap-[40px]">
        <div className="min-w-0">
          {/* Franja de identidad institucional y marca Cauce sin deformación */}
          <div className="mb-[20px] flex items-center gap-4">
            <div className="flex h-[54px] w-[54px] shrink-0 items-center justify-center overflow-hidden rounded-[4px] border border-[#356656] bg-white p-1">
              <img
                src={unamadEscudo}
                alt="Escudo UNAMAD"
                className="max-h-full max-w-full object-contain"
              />
            </div>
            <div className="h-[34px] w-px bg-[#356656]" />
            <div className="flex h-[54px] items-center rounded-[4px] border border-[#356656] bg-white px-3.5 py-1.5">
              <img
                src={cauceLogo}
                alt="Logotipo Cauce"
                className="h-[34px] w-auto object-contain"
              />
            </div>
            <span className="ml-1 rounded-[3px] border border-[#356656] bg-[#18493A] px-3 py-1 font-mono text-[12px] font-semibold tracking-[1.3px] text-[#D6A56C] uppercase">
              Gerencia de TI · Unidad II
            </span>
          </div>

          <h1
            style={{ fontFamily: CAUCE_FRAME_THEME.fontDisplay }}
            className="mt-0 mb-[10px] text-[48px] leading-[1.08] font-semibold tracking-[-1.2px] text-[#F6F7F2]"
          >
            Corporaciones y portales gubernamentales
          </h1>

          <p className="mt-0 mb-[24px] border-l-[3px] border-[#D6A56C] pl-4 text-[24px] leading-[1.3] font-medium text-[#7EC4A6]">
            Implementación de TYPO3 CMS en Cauce
          </p>

          <div className="grid grid-cols-[0.72fr_1.28fr] gap-[28px] border-t border-[#356656] pt-[18px]">
            <div>
              <span className="mb-[6px] block font-mono text-[11px] font-semibold tracking-[1.4px] text-[#D6A56C] uppercase">
                Docente
              </span>
              <p className="m-0 text-[18px] leading-[1.38] font-medium text-[#F6F7F2]">
                Vilchez Navarro Junior
              </p>

              <span className="mt-[18px] mb-[4px] block font-mono text-[11px] font-semibold tracking-[1.4px] text-[#7EC4A6] uppercase">
                Sede y año
              </span>
              <p className="m-0 font-mono text-[13px] text-[#BBD1C7]">
                Puerto Maldonado, Perú | 2026
              </p>
            </div>

            <div>
              <span className="mb-[6px] block font-mono text-[11px] font-semibold tracking-[1.4px] text-[#D6A56C] uppercase">
                Integrantes
              </span>
              <ul className="m-0 list-none space-y-[4px] p-0 text-[16px] leading-[1.35] text-[#F6F7F2]">
                {TEAM_MEMBERS.map((member) => (
                  <li key={member} className="flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#7EC4A6]"
                    />
                    <span>{member}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Ilustración SVG editorial: cauce fluvial y ecosistema de 7 nodos */}
        <div className="flex items-center justify-center">
          <svg
            viewBox="0 0 460 460"
            className="h-[430px] w-[430px]"
            role="img"
            aria-label="Esquema vectorial del ecosistema Cauce y sus siete portales"
          >
            {/* Retícula cartográfica sutil */}
            <circle
              cx="230"
              cy="230"
              r="186"
              fill="none"
              stroke="#356656"
              strokeWidth="1"
              strokeDasharray="4 6"
            />
            <circle
              cx="230"
              cy="230"
              r="128"
              fill="none"
              stroke="#356656"
              strokeWidth="1.2"
            />

            {/* Cauce fluvial curvo (referencia directa al isotipo de Cauce) */}
            <g
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="donut-appear"
            >
              <path
                d="M 78 296 C 142 296, 178 200, 240 196 C 296 192, 330 144, 386 144"
                stroke="#7EC4A6"
                strokeWidth="3.5"
              />
              <path
                d="M 88 260 C 156 260, 186 226, 250 226 C 304 226, 336 184, 384 184"
                stroke="#D6A56C"
                strokeWidth="2.2"
                strokeDasharray="6 6"
              />
            </g>

            {/* Conexiones hacia los 6 portales temáticos */}
            <g stroke="#356656" strokeWidth="1.5">
              <line x1="230" y1="226" x2="122" y2="126" />
              <line x1="230" y1="226" x2="230" y2="92" />
              <line x1="230" y1="226" x2="348" y2="126" />
              <line x1="230" y1="226" x2="112" y2="332" />
              <line x1="230" y1="226" x2="230" y2="372" />
              <line x1="230" y1="226" x2="352" y2="328" />
            </g>

            {/* 6 nodos satélite */}
            {[
              { cx: 122, cy: 126, label: 'TAMBOPATA' },
              { cx: 230, cy: 92, label: 'PARTICIPACIÓN' },
              { cx: 348, cy: 126, label: 'TRANSPARENCIA' },
              { cx: 112, cy: 332, label: 'SERVICIOS' },
              { cx: 230, cy: 372, label: 'TURISMO' },
              { cx: 352, cy: 328, label: 'AMBIENTE' },
            ].map((node) => (
              <g key={node.label}>
                <circle
                  cx={node.cx}
                  cy={node.cy}
                  r="8"
                  fill="#18493A"
                  stroke="#7EC4A6"
                  strokeWidth="2"
                />
                <text
                  x={node.cx}
                  y={node.cy < 200 ? node.cy - 16 : node.cy + 24}
                  textAnchor="middle"
                  fill="#BBD1C7"
                  fontSize="11"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  {node.label}
                </text>
              </g>
            ))}

            {/* Núcleo central: CAUCE / TYPO3 14.3 */}
            <circle
              cx="230"
              cy="226"
              r="52"
              fill="#164E3E"
              stroke="#D6A56C"
              strokeWidth="2.5"
            />
            <text
              x="230"
              y="222"
              textAnchor="middle"
              fill="#F6F7F2"
              fontSize="18"
              fontWeight="700"
              fontFamily="Space Grotesk, sans-serif"
            >
              CAUCE
            </text>
            <text
              x="230"
              y="242"
              textAnchor="middle"
              fill="#D6A56C"
              fontSize="11"
              fontFamily="IBM Plex Mono, monospace"
            >
              TYPO3 14.3
            </text>
          </svg>
        </div>
      </div>
    </SlideFrame>
  )
}

/* ==========================================================================
   SLIDE 02 — QUÉ ES CAUCE: PROPÓSITO, NECESIDAD, MISIÓN Y VISIÓN
   ========================================================================== */
interface ActionLine {
  id: 'territorio' | 'participacion' | 'transparencia' | 'innovacion'
  title: string
  short: string
  detail: string
  audience: string
}

const ACTION_LINES: ActionLine[] = [
  {
    id: 'territorio',
    title: 'Gestión territorial y turismo',
    short: 'Desarrollo local, información de Tambopata y promoción turística.',
    detail:
      'Reúne información territorial, agenda local, atractivos y planificación en una navegación común, evitando sitios dispersos.',
    audience: 'Residentes y visitantes',
  },
  {
    id: 'participacion',
    title: 'Participación y servicios',
    short: 'Seguimiento de incidencias ciudadanas y orientación sobre trámites.',
    detail:
      'Facilita reportar incidencias locales, consultar su estado y acceder a orientación clara sobre servicios de interés público.',
    audience: 'Ciudadanía y organizaciones',
  },
  {
    id: 'transparencia',
    title: 'Transparencia y ambiente',
    short: 'Acceso a documentos, indicadores públicos y gestión ambiental.',
    detail:
      'Centraliza documentos y programas con su procedencia, reduciendo la duplicación de contenidos y agilizando actualizaciones.',
    audience: 'Público general y entidades',
  },
  {
    id: 'innovacion',
    title: 'Innovación e IA responsable',
    short: 'Uso eficiente de datos, CMS multisitio e IA con control humano.',
    detail:
      'Integra un portal corporativo y portales ciudadanos bajo TYPO3 con herramientas de apoyo editorial y consulta asistida.',
    audience: 'Equipos de gestión digital',
  },
]

export function Slide02AboutCauce() {
  const [selectedLine, setSelectedLine] =
    useState<ActionLine['id']>('territorio')
  const active =
    ACTION_LINES.find((l) => l.id === selectedLine) ?? ACTION_LINES[0]

  return (
    <SlideFrame
      slideNumber={2}
      totalSlides={CAUCE_TOTAL_SLIDES}
      section="La organización"
      brand={CAUCE_BRAND}
      title="Cauce: gestión territorial unificada para Madre de Dios"
      footerLeft="Caso académico ficticio (Informe Cauce, §1). No constituye una entidad estatal ni sustituye procedimientos oficiales."
      footerRightPrefix={CAUCE_FOOTER_PREFIX}
      theme={CAUCE_FRAME_THEME}
    >
      <div className="grid min-h-0 flex-1 grid-cols-[1.22fr_0.98fr] items-stretch gap-[34px]">
        {/* Columna izquierda: propósito territorial, misión y visión */}
        <div className="flex flex-col justify-between">
          <div>
            <p className="mt-0 mb-[20px] text-[21px] leading-[1.38] text-[#172B24]">
              Empresa ficticia de desarrollo y gestión territorial que supera la{' '}
              <b className="text-[#164E3E]">dispersión de canales</b> reuniendo
              información, orientación y participación en un solo ecosistema.
            </p>

            {/* Ámbito territorial (diagrama lineal compacto) */}
            <div className="mb-[22px] rounded-[6px] border border-[#C7D6CE] bg-white px-[20px] py-[14px]">
              <span className="mb-2 block font-mono text-[11px] font-bold tracking-[1.2px] text-[#A9743D] uppercase">
                Ámbito territorial en Madre de Dios
              </span>
              <div className="grid grid-cols-[1.2fr_auto_1fr] items-center gap-3">
                <div className="rounded-[4px] border-l-[4px] border-[#164E3E] bg-[#E8F0EB] px-3.5 py-2">
                  <b className="block text-[17px] text-[#11382C]">
                    Tambopata · Puerto Maldonado
                  </b>
                  <span className="text-[13px] text-[#4F665D]">
                    Ámbito inicial de operación
                  </span>
                </div>
                <span className="font-mono text-[18px] font-bold text-[#A9743D]">
                  →
                </span>
                <div className="rounded-[4px] border border-dashed border-[#C7D6CE] bg-[#F6F7F2] px-3.5 py-2">
                  <b className="block text-[17px] text-[#172B24]">
                    Manu y Tahuamanu
                  </b>
                  <span className="text-[13px] text-[#4F665D]">
                    Perspectiva de expansión
                  </span>
                </div>
              </div>
            </div>

            {/* Misión y Visión con jerarquía editorial limpia */}
            <div className="grid grid-cols-2 gap-[20px]">
              <div className="border-t-2 border-[#164E3E] pt-[12px]">
                <span className="font-mono text-[12px] font-bold tracking-[1.2px] text-[#164E3E] uppercase">
                  Misión
                </span>
                <p className="mt-1.5 mb-0 text-[16px] leading-[1.44] text-[#172B24]">
                  Conectar a las personas con su territorio mediante información
                  confiable y herramientas de participación y acceso a recursos
                  de interés público.
                </p>
              </div>

              <div className="border-t-2 border-[#A9743D] pt-[12px]">
                <span className="font-mono text-[12px] font-bold tracking-[1.2px] text-[#A9743D] uppercase">
                  Visión
                </span>
                <p className="mt-1.5 mb-0 text-[16px] leading-[1.44] text-[#172B24]">
                  Consolidarse como referente en innovación territorial y
                  gestión sostenible en Madre de Dios, articulando ciudadanía,
                  organizaciones e instituciones.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-[16px] rounded-[4px] border-l-[4px] border-[#A9743D] bg-[#F4EAE0] px-[16px] py-[10px] text-[14px] font-medium text-[#6E481F]">
            Combina un <b>portal corporativo</b> con{' '}
            <b>portales de orientación ciudadana</b> (información pública,
            trámites, transparencia y participación).
          </div>
        </div>

        {/* Columna derecha: 4 líneas de actuación interactivas */}
        <aside className="flex flex-col justify-between rounded-[6px] border border-[#C7D6CE] bg-white p-[22px]">
          <div>
            <div className="mb-[14px] flex items-center justify-between border-b border-[#C7D6CE] pb-[10px]">
              <span className="font-mono text-[12px] font-bold tracking-[1.2px] text-[#164E3E] uppercase">
                Líneas de actuación
              </span>
              <span className="font-mono text-[11px] text-[#4F665D]">
                4 ejes seleccionables
              </span>
            </div>

            <div className="space-y-[8px]">
              {ACTION_LINES.map((line, idx) => {
                const isSelected = selectedLine === line.id
                return (
                  <button
                    key={line.id}
                    type="button"
                    onClick={() => setSelectedLine(line.id)}
                    className={`flex w-full cursor-pointer items-start gap-3 rounded-[4px] border px-3.5 py-2.5 text-left transition-colors ${
                      isSelected
                        ? 'border-[#164E3E] bg-[#11382C] text-[#F6F7F2]'
                        : 'border-[#C7D6CE] bg-[#F6F7F2] text-[#172B24] hover:border-[#164E3E]'
                    }`}
                  >
                    <span
                      className={`mt-0.5 font-mono text-[12px] font-bold ${
                        isSelected ? 'text-[#D6A56C]' : 'text-[#164E3E]'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <div className="min-w-0">
                      <b className="block text-[16px] font-semibold">
                        {line.title}
                      </b>
                      <span
                        className={`block text-[13px] leading-[1.35] ${
                          isSelected ? 'text-[#BBD1C7]' : 'text-[#4F665D]'
                        }`}
                      >
                        {line.short}
                      </span>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="mt-[14px] rounded-[4px] border-l-[4px] border-[#164E3E] bg-[#E8F0EB] px-[16px] py-[12px]">
            <div className="mb-1 flex items-center justify-between font-mono text-[11px] font-bold text-[#164E3E] uppercase">
              <span>Propuesta de valor</span>
              <span className="text-[#A9743D]">{active.audience}</span>
            </div>
            <p className="m-0 text-[14px] leading-[1.4] text-[#172B24]">
              {active.detail}
            </p>
          </div>
        </aside>
      </div>
    </SlideFrame>
  )
}

/* ==========================================================================
   SLIDE 03 — ORGANIGRAMA FUNCIONAL Y GOBIERNO EDITORIAL EN TYPO3
   ========================================================================== */
interface OrgArea {
  id: 'direccion' | 'territorial' | 'participacion' | 'transparencia' | 'innovacion'
  title: string
  role: string
  portals: string
}

const ORG_AREAS: OrgArea[] = [
  {
    id: 'direccion',
    title: 'Dirección general',
    role: 'Define prioridades institucionales, coordina las cuatro áreas y supervisa el cumplimiento de objetivos.',
    portals: 'Gobierno global del ecosistema Cauce',
  },
  {
    id: 'territorial',
    title: 'Gestión territorial y desarrollo sostenible',
    role: 'Organiza información territorial de Tambopata, contenidos de turismo y programas de gestión ambiental.',
    portals: 'Tambopata · Turismo · Ambiente',
  },
  {
    id: 'participacion',
    title: 'Participación y atención ciudadana',
    role: 'Orienta consultas de servicios, revisa reportes ciudadanos con permisos de moderación y coordina seguimiento.',
    portals: 'Participación · Servicios',
  },
  {
    id: 'transparencia',
    title: 'Transparencia e información',
    role: 'Gestiona documentos públicos, indicadores, publicaciones y la procedencia verificable de fuentes.',
    portals: 'Transparencia · Cauce',
  },
  {
    id: 'innovacion',
    title: 'Innovación y gestión digital',
    role: 'Administra TYPO3 CMS, infraestructura en Azure, seguridad, cuentas de usuario e integraciones de IA.',
    portals: 'Plataforma TYPO3 14.3 · Azure · APIs',
  },
]

export function Slide03OrgChart({ onZoom }: SlideRenderContext) {
  const [selectedId, setSelectedId] = useState<OrgArea['id']>('innovacion')
  const active = ORG_AREAS.find((a) => a.id === selectedId) ?? ORG_AREAS[4]

  return (
    <SlideFrame
      slideNumber={3}
      totalSlides={CAUCE_TOTAL_SLIDES}
      section="Estructura y gobierno"
      brand={CAUCE_BRAND}
      title="Organigrama funcional y flujo editorial controlado"
      footerLeft="Organigrama funcional propuesto para Cauce (distinto del equipo estudiantil). Fuente: Informe Cauce, §2."
      footerRightPrefix={CAUCE_FOOTER_PREFIX}
      dense
      theme={CAUCE_FRAME_THEME}
    >
      {/* Diagrama nativo interactivo del organigrama */}
      <div className="rounded-[6px] border border-[#C7D6CE] bg-white px-[24px] py-[18px]">
        <div className="flex flex-col items-center">
          <button
            type="button"
            onClick={() => setSelectedId('direccion')}
            className={`cursor-pointer rounded-[4px] border px-8 py-2.5 text-center transition-colors ${
              selectedId === 'direccion'
                ? 'border-[#A9743D] bg-[#11382C] text-[#F6F7F2] ring-2 ring-[#A9743D]/40'
                : 'border-[#164E3E] bg-[#164E3E] text-[#F6F7F2] hover:bg-[#11382C]'
            }`}
          >
            <span className="block font-mono text-[10px] tracking-[1.2px] text-[#7EC4A6] uppercase">
              Nivel directivo
            </span>
            <b className="text-[18px] font-semibold">Dirección general</b>
          </button>

          {/* Conectores geométricos */}
          <div className="h-[16px] w-[2px] bg-[#7EC4A6]" />
          <div className="h-[2px] w-[76%] bg-[#7EC4A6]" />
          <div className="grid w-full grid-cols-4">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="flex justify-center">
                <div className="h-[14px] w-[2px] bg-[#7EC4A6]" />
              </div>
            ))}
          </div>

          {/* 4 áreas funcionales */}
          <div className="grid w-full grid-cols-4 gap-[14px]">
            {ORG_AREAS.slice(1).map((area) => {
              const isSelected = selectedId === area.id
              return (
                <button
                  key={area.id}
                  type="button"
                  onClick={() => setSelectedId(area.id)}
                  className={`cursor-pointer rounded-[4px] border px-3.5 py-3 text-left transition-colors ${
                    isSelected
                      ? 'border-[#164E3E] bg-[#11382C] text-[#F6F7F2]'
                      : 'border-[#C7D6CE] bg-[#E8F0EB]/75 text-[#172B24] hover:border-[#164E3E] hover:bg-[#E8F0EB]'
                  }`}
                >
                  <b className="block text-[15px] leading-snug font-semibold">
                    {area.title}
                  </b>
                  <span
                    className={`mt-1.5 block font-mono text-[11px] ${
                      isSelected ? 'text-[#D6A56C]' : 'text-[#4F665D]'
                    }`}
                  >
                    {area.portals}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Franja de responsabilidad seleccionada */}
        <div className="mt-[14px] flex items-center justify-between gap-4 rounded-[4px] border-l-[4px] border-[#164E3E] bg-[#F6F7F2] px-4 py-2.5">
          <p className="m-0 text-[15px] leading-[1.36] text-[#172B24]">
            <b className="mr-2 text-[#164E3E]">{active.title}:</b>
            {active.role}
          </p>
          <span className="shrink-0 font-mono text-[11px] text-[#A9743D]">
            {active.portals}
          </span>
        </div>
      </div>

      {/* Zona inferior: Flujo editorial en TYPO3 + Figura 1 del informe ampliable */}
      <div className="mt-[14px] grid min-h-0 flex-1 grid-cols-[1.42fr_0.58fr] items-stretch gap-[18px]">
        <div className="flex flex-col justify-between rounded-[6px] bg-[#11382C] px-[22px] py-[16px] text-[#F6F7F2]">
          <div className="flex items-center justify-between gap-3">
            <span className="font-mono text-[12px] font-bold tracking-[1.2px] text-[#7EC4A6] uppercase">
              Gobierno editorial en TYPO3 Workspaces
            </span>
            <span className="rounded-[3px] border border-[#356656] bg-[#18493A] px-2.5 py-0.5 font-mono text-[11px] text-[#D6A56C]">
              Cuentas con permisos diferenciados
            </span>
          </div>

          <div className="my-[10px] grid grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-2.5">
            {[
              {
                step: 'Edición',
                role: 'Editores por portal',
                desc: 'Preparan borradores sin alterar la versión pública',
              },
              {
                step: 'Revisión',
                role: 'Revisores / Moderación',
                desc: 'Verifican calidad, fuentes y reportes ciudadanos',
              },
              {
                step: 'Publicación',
                role: 'Publicadores / Admin',
                desc: 'Autorizan el paso controlado al sitio público',
              },
            ].map((stage, idx) => (
              <div key={stage.step} className="contents">
                <div className="rounded-[4px] border border-[#356656] bg-[#18493A] px-3.5 py-2.5">
                  <b className="block text-[17px] text-[#F6F7F2]">
                    {stage.step}
                  </b>
                  <span className="block font-mono text-[11px] text-[#D6A56C]">
                    {stage.role}
                  </span>
                  <span className="mt-1 block text-[12px] leading-[1.3] text-[#BBD1C7]">
                    {stage.desc}
                  </span>
                </div>
                {idx < 2 && (
                  <span className="font-mono text-[18px] font-bold text-[#7EC4A6]">
                    →
                  </span>
                )}
              </div>
            ))}
          </div>

          <p className="m-0 text-[13px] text-[#BBD1C7]">
            La separación en <b>Workspaces</b> garantiza control y trazabilidad
            antes de publicar en cualquiera de los siete portales.
          </p>
        </div>

        <div className="flex flex-col justify-center rounded-[6px] border border-[#C7D6CE] bg-white p-[12px]">
          <ZoomableFigure
            src={organigramaInforme}
            alt="Figura 1. Organigrama funcional propuesto para Cauce."
            caption="Figura 1 del informe (organigrama)"
            onZoom={onZoom}
            maxHeightClass="max-h-[120px]"
          />
        </div>
      </div>
    </SlideFrame>
  )
}

/* ==========================================================================
   SLIDE 04 — ECOSISTEMA DE SIETE PORTALES BAJO UNA INSTANCIA TYPO3
   ========================================================================== */
interface PortalNode {
  id:
    | 'cauce'
    | 'tambopata'
    | 'participa'
    | 'transparencia'
    | 'servicios'
    | 'turismo'
    | 'ambiente'
  name: string
  domain: string
  summary: string
  area: string
}

const PORTAL_NODES: PortalNode[] = [
  {
    id: 'cauce',
    name: 'Cauce',
    domain: 'cauce.nikelyh.com',
    summary: 'Portal corporativo: identidad institucional y directorio común de los siete portales.',
    area: 'Dirección general · Transparencia',
  },
  {
    id: 'tambopata',
    name: 'Tambopata',
    domain: 'tambopata.cauce.nikelyh.com',
    summary: 'Información territorial, publicaciones locales y agenda de la provincia.',
    area: 'Gestión territorial y desarrollo sostenible',
  },
  {
    id: 'participa',
    name: 'Participación',
    domain: 'participa.cauce.nikelyh.com',
    summary: 'Reportes ciudadanos, seguimiento de incidencias y evidencias antes/después.',
    area: 'Participación y atención ciudadana',
  },
  {
    id: 'transparencia',
    name: 'Transparencia',
    domain: 'transparencia.cauce.nikelyh.com',
    summary: 'Documentos públicos, indicadores operativos y comparación con procedencia.',
    area: 'Transparencia e información',
  },
  {
    id: 'servicios',
    name: 'Servicios',
    domain: 'servicios.cauce.nikelyh.com',
    summary: 'Orientación ciudadana, requisitos y guía estructurada de trámites.',
    area: 'Participación y atención ciudadana',
  },
  {
    id: 'turismo',
    name: 'Turismo',
    domain: 'turismo.cauce.nikelyh.com',
    summary: 'Atractivos de Madre de Dios, mapa referencial y planificación de visitas.',
    area: 'Gestión territorial y desarrollo sostenible',
  },
  {
    id: 'ambiente',
    name: 'Ambiente',
    domain: 'ambiente.cauce.nikelyh.com',
    summary: 'Programas ambientales, publicaciones técnicas e incidencias ecológicas.',
    area: 'Gestión territorial y desarrollo sostenible',
  },
]

function renderPortalIcon(id: PortalNode['id']) {
  const cls = 'h-4 w-4 shrink-0'
  switch (id) {
    case 'cauce':
      return <Building2 className={cls} />
    case 'tambopata':
      return <MapPin className={cls} />
    case 'participa':
      return <MessageSquareHeart className={cls} />
    case 'transparencia':
      return <FileSearch className={cls} />
    case 'servicios':
      return <Users className={cls} />
    case 'turismo':
      return <Compass className={cls} />
    case 'ambiente':
      return <Leaf className={cls} />
  }
}

export function Slide04SevenPortals() {
  const [selectedId, setSelectedId] = useState<PortalNode['id']>('cauce')
  const active =
    PORTAL_NODES.find((p) => p.id === selectedId) ?? PORTAL_NODES[0]

  return (
    <SlideFrame
      slideNumber={4}
      totalSlides={CAUCE_TOTAL_SLIDES}
      section="Ecosistema multisitio"
      brand={CAUCE_BRAND}
      title="Siete portales independientes bajo una sola instancia TYPO3"
      footerLeft="Ecosistema ficticio de gestión territorial (no es una entidad estatal oficial). Fuente: Informe Cauce, §3.1."
      footerRightPrefix={CAUCE_FOOTER_PREFIX}
      variant="dark"
      dense
      theme={CAUCE_FRAME_THEME}
    >
      <div className="mb-[14px] flex items-center justify-between gap-4">
        <p className="m-0 text-[18px] leading-[1.32] text-[#BBD1C7]">
          Una sola instalación de <b>TYPO3 14.3</b> evita mantener siete
          aplicaciones separadas y comparte componentes, medios y seguridad sin
          perder identidad local.
        </p>
        <span className="shrink-0 rounded-[4px] border border-[#D6A56C] bg-[#18493A] px-3.5 py-1 font-mono text-[13px] font-semibold text-[#D6A56C]">
          1 CMS · 7 dominios
        </span>
      </div>

      {/* Diagrama hub-and-spoke nativo: CAUCE arriba -> 6 portales temáticos */}
      <div className="flex min-h-0 flex-1 flex-col justify-between rounded-[6px] border border-[#356656] bg-[#0D2C22] px-[24px] py-[18px]">
        <div className="flex flex-col items-center">
          {/* Hub superior: CAUCE */}
          <button
            type="button"
            onClick={() => setSelectedId('cauce')}
            className={`flex cursor-pointer items-center gap-3.5 rounded-[5px] border px-7 py-3 text-left transition-colors ${
              selectedId === 'cauce'
                ? 'border-[#D6A56C] bg-[#164E3E] text-[#F6F7F2] ring-2 ring-[#D6A56C]/35'
                : 'border-[#356656] bg-[#18493A] text-[#F6F7F2] hover:border-[#7EC4A6]'
            }`}
          >
            <Globe className="h-6 w-6 text-[#D6A56C]" />
            <div>
              <div className="flex items-baseline gap-2.5">
                <b className="text-[20px] font-semibold">CAUCE</b>
                <span className="font-mono text-[12px] text-[#7EC4A6]">
                  cauce.nikelyh.com
                </span>
              </div>
              <span className="block text-[13px] text-[#BBD1C7]">
                Identidad corporativa y punto de entrada común
              </span>
            </div>
          </button>

          {/* Árbol conector SVG limpio */}
          <svg
            viewBox="0 0 1200 48"
            className="h-[38px] w-full"
            aria-hidden="true"
          >
            <path
              d="M 600 0 L 600 22 M 100 22 L 1100 22 M 100 22 L 100 48 M 300 22 L 300 48 M 500 22 L 500 48 M 700 22 L 700 48 M 900 22 L 900 48 M 1100 22 L 1100 48"
              fill="none"
              stroke="#7EC4A6"
              strokeWidth="2"
            />
          </svg>

          {/* 6 portales temáticos */}
          <div className="grid w-full grid-cols-3 gap-[12px]">
            {PORTAL_NODES.slice(1).map((portal) => {
              const isSelected = selectedId === portal.id
              return (
                <button
                  key={portal.id}
                  type="button"
                  onClick={() => setSelectedId(portal.id)}
                  className={`flex cursor-pointer flex-col justify-between rounded-[5px] border px-4 py-3 text-left transition-colors ${
                    isSelected
                      ? 'border-[#D6A56C] bg-[#164E3E] text-[#F6F7F2]'
                      : 'border-[#356656] bg-[#11382C] text-[#F6F7F2] hover:border-[#7EC4A6]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-[17px] font-semibold">
                      <span className="text-[#7EC4A6]">
                        {renderPortalIcon(portal.id)}
                      </span>
                      {portal.name}
                    </span>
                    <span className="font-mono text-[11px] text-[#D6A56C]">
                      {portal.domain.split('.')[0]}
                    </span>
                  </div>
                  <p className="mt-1.5 mb-0 text-[13px] leading-[1.35] text-[#BBD1C7]">
                    {portal.summary}
                  </p>
                </button>
              )
            })}
          </div>
        </div>

        {/* Base común TYPO3 + detalle del portal seleccionado */}
        <div className="mt-[14px] grid grid-cols-[1.35fr_0.65fr] items-center gap-4 border-t border-[#356656] pt-[12px]">
          <div className="flex items-center gap-3">
            <Cpu className="h-5 w-5 shrink-0 text-[#D6A56C]" />
            <p className="m-0 text-[14px] leading-[1.38] text-[#F6F7F2]">
              <b className="font-mono text-[#7EC4A6]">{active.domain}</b> —{' '}
              {active.summary}
            </p>
          </div>
          <div className="flex items-center justify-end gap-2 font-mono text-[11px] text-[#BBD1C7]">
            <ShieldCheck className="h-4 w-4 text-[#7EC4A6]" />
            <span className="truncate">{active.area}</span>
          </div>
        </div>
      </div>
    </SlideFrame>
  )
}
