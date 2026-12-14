import escudoUnamad from '@/shared/assets/exposiciones/01-siga-ha/escudo-unamad.png'
import fachadaIestha from '@/shared/assets/exposiciones/01-siga-ha/fachada-iestha.jpeg'
import fig1MapaFuncional from '@/shared/assets/exposiciones/01-siga-ha/fig-1-mapa-funcional.png'
import fig2AltasCambiosBajas from '@/shared/assets/exposiciones/01-siga-ha/fig-2-altas-cambios-bajas.png'
import fig3VerificacionRestauracion from '@/shared/assets/exposiciones/01-siga-ha/fig-3-verificacion-restauracion.png'
import fig4ContingenciaRecuperacion from '@/shared/assets/exposiciones/01-siga-ha/fig-4-contingencia-recuperacion.png'
import fig5Trazabilidad from '@/shared/assets/exposiciones/01-siga-ha/fig-5-trazabilidad.png'
import figA1Organigrama from '@/shared/assets/exposiciones/01-siga-ha/fig-a1-organigrama.png'
import emapatArquitecturaArticuloFinal from '@/shared/assets/exposiciones/02-emapat-paper/arquitectura-articulo-final.png'
import emapatArquitecturaOriginal from '@/shared/assets/exposiciones/02-emapat-paper/arquitectura-original.png'
import emapatReporteIotExtracto from '@/shared/assets/exposiciones/02-emapat-paper/reporte-iot-extracto.png'
import emapatScrumXpOriginal from '@/shared/assets/exposiciones/02-emapat-paper/scrum-xp-original.png'
import emapatSensorCampo from '@/shared/assets/exposiciones/02-emapat-paper/sensor-campo.png'
import emapatTabla26Pares from '@/shared/assets/exposiciones/02-emapat-paper/tabla26-pares.png'
import cauceArquitecturaInforme from '@/shared/assets/exposiciones/03-cauce-typo3/arquitectura-informe.png'
import cauceLogo from '@/shared/assets/exposiciones/03-cauce-typo3/cauce-logo.png'
import cauceMetaBrand from '@/shared/assets/exposiciones/03-cauce-typo3/meta-brand-official.svg'
import cauceOpenaiBlossom from '@/shared/assets/exposiciones/03-cauce-typo3/openai-blossom-white.svg'
import cauceOrganigramaInforme from '@/shared/assets/exposiciones/03-cauce-typo3/organigrama-informe.png'
import cauceUnamadEscudo from '@/shared/assets/exposiciones/03-cauce-typo3/unamad-escudo.jpg'
import type {
  CreativeDirection,
  PresentationProject,
  SourceAsset,
} from './types'

export const PRESENTATIONS: PresentationProject[] = [
  {
    id: 'auditoria-siga-ha',
    title:
      'Auditoría de los controles de acceso, respaldo y continuidad operativa',
    subtitle: 'Sistema Integrado de Gestión Académica (SIGA-HA) · IESTHA',
    author: 'Yohan Nikel Villar Presentación',
    date: 'Noviembre 2026',
    slidesCount: 16,
    aspectRatio: '16:9',
    directionId: 'editorial-academico',
    implementationMode: 'codigo',
    cover: {
      eyebrow: 'Informe académico · 2026',
      title:
        'Auditoría de los controles de acceso, respaldo y continuidad operativa',
      subtitle: 'SIGA-HA · IESTHA',
      organization: 'UNAMAD',
      crestSrc: escudoUnamad,
      canvasBg: '#143d32',
      inkColor: '#f9f8f1',
      accentColor: '#b9d3b9',
      dividerColor: '#628577',
    },
  },
  {
    id: '02-emapat-paper',
    title: 'De la tesis al artículo científico',
    subtitle:
      'Cómo elaboramos la Introducción y Materiales y métodos · Caso EPS EMAPAT S.A.',
    author:
      'Yohan Nikel Villar Presentación y Gian Franco Andree Yupanqui Zapana',
    date: 'Diciembre 2026',
    slidesCount: 14,
    aspectRatio: '16:9',
    directionId: 'hydro-signal-editorial',
    implementationMode: 'codigo',
    cover: {
      eyebrow: 'Trabajo de investigación · 2026',
      title: 'De la tesis al artículo científico',
      subtitle:
        'Introducción y Materiales y métodos · LoRaWAN y monitoreo web en Puerto Maldonado',
      organization: 'UNAMAD · Ing. de Sistemas',
      canvasBg: '#102D38',
      inkColor: '#F5F4EF',
      accentColor: '#74B8BC',
      dividerColor: '#42616A',
    },
  },
  {
    id: '03-cauce-typo3',
    title: 'Corporaciones y portales gubernamentales',
    subtitle: 'Implementación de TYPO3 CMS en Cauce · Gerencia de TI (Unidad II)',
    author:
      'Villar Presentación, Yupanqui Zapana, Panduro Sangama, Mamani Mamani y Rojas Auccacusi',
    date: 'Diciembre 2026',
    slidesCount: 7,
    aspectRatio: '16:9',
    directionId: 'cauce-civic-editorial',
    implementationMode: 'codigo',
    cover: {
      eyebrow: 'Gerencia de TI · Unidad II',
      title: 'Corporaciones y portales gubernamentales',
      subtitle: 'Implementación de TYPO3 CMS en Cauce · 7 portales + Azure + IA',
      organization: 'UNAMAD · Ing. de Sistemas',
      crestSrc: cauceUnamadEscudo,
      canvasBg: '#11382C',
      inkColor: '#F6F7F2',
      accentColor: '#7EC4A6',
      dividerColor: '#356656',
    },
  },
]

export const SOURCE_ASSETS: SourceAsset[] = [
  {
    id: 'src-organigrama',
    presentationId: 'auditoria-siga-ha',
    title: 'Figura A1 · Organigrama institucional',
    reference: 'Informe original, anexo A (p. 59)',
    origin: 'original',
    kind: 'diagrama',
    src: figA1Organigrama,
    usedInSlides: [2],
    notes: 'Estructura orgánica de Dirección, Secretaría Académica y TI.',
  },
  {
    id: 'src-mapa-funcional',
    presentationId: 'auditoria-siga-ha',
    title: 'Figura 1 · Mapa funcional del SIGA-HA',
    reference: 'Informe original, sección 1.2 (p. 16)',
    origin: 'original',
    kind: 'diagrama',
    src: fig1MapaFuncional,
    usedInSlides: [3],
    notes: 'Relación entre módulos de matrícula, notas, asistencia y actas.',
  },
  {
    id: 'src-trazabilidad',
    presentationId: 'auditoria-siga-ha',
    title: 'Figura 5 / F4 · Cadena de trazabilidad',
    reference: 'Informe original, pp. 44 y 76',
    origin: 'original',
    kind: 'diagrama',
    src: fig5Trazabilidad,
    usedInSlides: [5],
    notes: 'Vínculo entre criterios normativos, procedimientos y evidencias.',
  },
  {
    id: 'src-altas-bajas',
    presentationId: 'auditoria-siga-ha',
    title: 'Figura 2 / F1 · Altas, cambios y bajas',
    reference: 'Informe original, pp. 39 y 73',
    origin: 'original',
    kind: 'diagrama',
    src: fig2AltasCambiosBajas,
    usedInSlides: [9],
    notes: 'Flujo de gestión del ciclo de vida de cuentas y segregación.',
  },
  {
    id: 'src-verificacion-respaldo',
    presentationId: 'auditoria-siga-ha',
    title: 'Figura 3 / F2 · Verificación y restauración',
    reference: 'Informe original, pp. 40 y 74',
    origin: 'original',
    kind: 'diagrama',
    src: fig3VerificacionRestauracion,
    usedInSlides: [10],
    notes: 'Procedimiento de comprobación de integridad y ensayo aislado.',
  },
  {
    id: 'src-contingencia',
    presentationId: 'auditoria-siga-ha',
    title: 'Figura 4 / F3 · Contingencia y recuperación',
    reference: 'Informe original, pp. 41 y 75',
    origin: 'original',
    kind: 'diagrama',
    src: fig4ContingenciaRecuperacion,
    usedInSlides: [12],
    notes: 'Activación de continuidad operativa, roles y restablecimiento.',
  },
  {
    id: 'src-escudo-unamad',
    presentationId: 'auditoria-siga-ha',
    title: 'Escudo institucional UNAMAD',
    reference: 'Identidad institucional · Portada',
    origin: 'original',
    kind: 'identidad',
    src: escudoUnamad,
    usedInSlides: [1],
    notes: 'Emblema institucional utilizado en la apertura del informe.',
  },
  {
    id: 'src-fachada-iestha',
    presentationId: 'auditoria-siga-ha',
    title: 'Fachada referencial IESTHA',
    reference: 'Recurso visual ilustrativo · Caso simulado',
    origin: 'generated',
    kind: 'imagen',
    src: fachadaIestha,
    usedInSlides: [2],
    notes:
      'Imagen referencial generada para ilustrar la sede ficticia del caso académico.',
  },
  {
    id: 'emapat-arquitectura-articulo-final',
    presentationId: '02-emapat-paper',
    title:
      'Figura 1. Arquitectura funcional del sistema de medición inteligente del agua',
    reference: 'Artículo vigente, subsección 2.3 (única figura publicada)',
    origin: 'modified',
    kind: 'diagrama',
    src: emapatArquitecturaArticuloFinal,
    usedInSlides: [9],
    notes:
      'Extracción directa del Word vigente (ARTICULO_VIGENTE_EMAPAT.docx); adapta la arquitectura de la tesis incorporando la línea discontinua entre TTN y PostgreSQL.',
  },
  {
    id: 'emapat-arquitectura-original',
    presentationId: '02-emapat-paper',
    title: 'Figura 1. Arquitectura del sistema basado en IoT',
    reference: 'Tesis original, p. 20 (PDF p. 36)',
    origin: 'original',
    kind: 'diagrama',
    src: emapatArquitecturaOriginal,
    usedInSlides: [9],
    notes: 'Arquitectura original de la tesis basada en sensores Dragino, LoRaWAN, TTN y PostgreSQL.',
  },
  {
    id: 'emapat-scrum-xp-original',
    presentationId: '02-emapat-paper',
    title: 'Figura 2. Ciclo de trabajo de la metodología híbrida XP-Scrum',
    reference: 'Tesis original, p. 23 (PDF p. 39)',
    origin: 'original',
    kind: 'diagrama',
    src: emapatScrumXpOriginal,
    usedInSlides: [10],
    notes: 'Modelo híbrido Scrum-XP declarado en la tesis para el desarrollo del software.',
  },
  {
    id: 'emapat-sensor-campo',
    presentationId: '02-emapat-paper',
    title: 'Instalación del sensor Dragino SW3L en campo',
    reference: 'Anexo 4, ilustración 2 (PDF p. 93)',
    origin: 'modified',
    kind: 'imagen',
    src: emapatSensorCampo,
    usedInSlides: [9],
    notes: 'Fotografía recortada con etiqueta identificadora cubierta. No es figura del manuscrito final.',
  },
  {
    id: 'emapat-reporte-iot-extracto',
    presentationId: '02-emapat-paper',
    title: 'Extracto del reporte IoT (8 primeras filas)',
    reference: 'Anexo 3, reporte IoT (PDF p. 87)',
    origin: 'modified',
    kind: 'tabla',
    src: emapatReporteIotExtracto,
    usedInSlides: [11],
    notes: 'Extracto de columnas de fecha, hora y volumen sin identificadores personales.',
  },
  {
    id: 'emapat-tabla26-pares',
    presentationId: '02-emapat-paper',
    title: 'Tabla 26. Comparación de valores de medición de consumo de agua',
    reference: 'Tesis original, p. 56 (PDF p. 72)',
    origin: 'original',
    kind: 'tabla',
    src: emapatTabla26Pares,
    usedInSlides: [11, 12],
    notes: 'Diez pares de lecturas comparativas entre medidor convencional e IoT.',
  },
  {
    id: 'cauce-logo',
    presentationId: '03-cauce-typo3',
    title: 'Logotipo institucional de Cauce',
    reference: 'Informe Cauce TYPO3 · Identidad de marca',
    origin: 'original',
    kind: 'identidad',
    src: cauceLogo,
    usedInSlides: [1],
    notes: 'Marca gráfica de la empresa ficticia de gestión territorial Cauce.',
  },
  {
    id: 'cauce-unamad-escudo',
    presentationId: '03-cauce-typo3',
    title: 'Escudo UNAMAD (edición Cauce)',
    reference: 'Informe Cauce TYPO3 · Carátula académica',
    origin: 'original',
    kind: 'identidad',
    src: cauceUnamadEscudo,
    usedInSlides: [1],
    notes: 'Escudo de la Universidad Nacional Amazónica de Madre de Dios.',
  },
  {
    id: 'cauce-organigrama-informe',
    presentationId: '03-cauce-typo3',
    title: 'Figura 1. Organigrama funcional propuesto para Cauce',
    reference: 'Informe Cauce TYPO3, sección 2',
    origin: 'original',
    kind: 'diagrama',
    src: cauceOrganigramaInforme,
    usedInSlides: [3, 7],
    notes: 'Dirección general y cuatro áreas funcionales vinculadas al gobierno editorial en TYPO3.',
  },
  {
    id: 'cauce-arquitectura-informe',
    presentationId: '03-cauce-typo3',
    title: 'Figura 2. Arquitectura simplificada de producción en Azure',
    reference: 'Informe Cauce TYPO3, sección 3.3',
    origin: 'original',
    kind: 'diagrama',
    src: cauceArquitecturaInforme,
    usedInSlides: [5, 7],
    notes: 'Cloudflare DNS, Caddy HTTPS, TYPO3 14.3 (PHP 8.4/Nginx) y MariaDB 11.8 en VM Ubuntu 24.04 LTS.',
  },
  {
    id: 'cauce-meta-brand',
    presentationId: '03-cauce-typo3',
    title: 'Símbolo corporativo oficial de Meta',
    reference: 'Meta Brand Resource Center (about.meta.com/brand/resources/meta/company-brand/)',
    origin: 'original',
    kind: 'identidad',
    src: cauceMetaBrand,
    usedInSlides: [6],
    notes: 'Uso estrictamente informativo para identificar al proveedor Meta (sin patrocinio ni asociación).',
  },
  {
    id: 'cauce-openai-brand',
    presentationId: '03-cauce-typo3',
    title: 'Identidad oficial de OpenAI (Blossom + Wordmark)',
    reference: 'OpenAI Brand Guidelines (openai.com/brand/ · cdn.openai.com/brand/openai-logos.zip)',
    origin: 'original',
    kind: 'identidad',
    src: cauceOpenaiBlossom,
    usedInSlides: [6],
    notes: 'Uso estrictamente informativo para identificar al proveedor OpenAI (sin patrocinio ni asociación).',
  },
]

export const CREATIVE_DIRECTIONS: CreativeDirection[] = [
  {
    id: 'editorial-academico',
    name: 'Editorial Académico',
    summary:
      'Claridad documental, citas trazables y contraste sobrio entre apertura oscura y láminas de lectura sobre papel cálido.',
    composition:
      'Dos columnas asimétricas (1.05 / 0.95) con figuras ampliables a la derecha y síntesis estructurada a la izquierda.',
    density:
      'Media-alta controlada: admite tablas normativas, matrices de riesgo y evidencia verificable sin saturación.',
    rhythm:
      'Alternancia entre contexto visual, evidencia detallada y síntesis de cierre con pausas tipográficas.',
    graphicTreatment:
      'Líneas divisorias finas de 1 px, acentos por bloque lateral, diagramas técnicos enmarcados en blanco limpio.',
    motion:
      'Entrada lineal contenida y crecimiento progresivo de barras y contadores únicamente al activar la lámina.',
    narrativeHierarchy:
      'Encabezado de sección → Tesis principal → Evidencia o diagrama → Pie con trazabilidad al documento.',
    palettePreview: {
      canvas: '#f8f7f2',
      surface: '#143d32',
      ink: '#163a30',
      accent: '#377a63',
    },
    layoutScheme: 'academic-split',
    appliedToProjectIds: ['auditoria-siga-ha'],
  },
  {
    id: 'hydro-signal-editorial',
    name: 'Hydro Signal — Scientific Editorial',
    summary:
      'Del flujo del agua al flujo de los datos y a la evidencia científica: identidad editorial técnica con contraste petróleo, turquesa y papel cálido.',
    composition:
      'Asimetría controlada, diagramas de flujo convergentes, comparación documental y esquemas tecnológicos en SVG nativo.',
    density:
      'Media controlada: alterna síntesis editorial, flujos interactivos y evidencia cuantitativa sin sobrecarga.',
    rhythm:
      'Alternancia entre láminas claras de lectura y láminas oscuras de alto contraste en portada, arquitectura y cierre.',
    graphicTreatment:
      'Líneas de conexión turquesa, acento verde azulado para propuestas propias y ámbar para limitaciones o contradicciones.',
    motion:
      'Entrada contenida, trazos de señal en portada y contadores animados una sola vez respetando prefers-reduced-motion.',
    narrativeHierarchy:
      'Sección científica → Tesis principal → Flujo o esquema nativo → Evidencia documental trazable.',
    palettePreview: {
      canvas: '#F5F4EF',
      surface: '#102D38',
      ink: '#26333D',
      accent: '#007D83',
    },
    layoutScheme: 'technical-modular',
    appliedToProjectIds: ['02-emapat-paper'],
  },
  {
    id: 'cauce-civic-editorial',
    name: 'Cauce — Amazonian Civic Editorial',
    summary:
      'Identidad territorial sobria inspirada en el verde amazónico profundo de Cauce, papel natural y acentos tierra para arquitectura de portales y gobierno digital.',
    composition:
      'Alternancia intencional entre láminas oscuras de arquitectura/ecosistema y láminas claras de estructura organizacional, con diagramas nativos en React/SVG.',
    density:
      'Baja a media: un mensaje memorable por lámina, síntesis ejecutiva para exposición de 5 a 8 minutos con demo funcional en vivo.',
    rhythm:
      'Portada oscura → contexto y organigrama claros → ecosistema multisitio oscuro → despliegue Azure claro → IA y puente de demo oscuros.',
    graphicTreatment:
      'Verde bosque profundo (#11382C), verde marca (#164E3E), salvia fluvial (#7EC4A6) y acento tierra (#A9743D / #D6A56C) sin gradientes ni ornamentos.',
    motion:
      'Entrada editorial contenida y selección interactiva de áreas, portales, módulos TYPO3 y pasos de validación de IA.',
    narrativeHierarchy:
      'Sección → Tesis visual única → Diagrama interactivo o flujo → Evidencia ampliable o cierre de control.',
    palettePreview: {
      canvas: '#F6F7F2',
      surface: '#11382C',
      ink: '#172B24',
      accent: '#A9743D',
    },
    layoutScheme: 'asymmetric-editorial',
    appliedToProjectIds: ['03-cauce-typo3'],
  },
  {
    id: 'editorial-motion',
    name: 'Editorial Motion',
    summary:
      'Dirección contemporánea de inspiración suiza con bloques asimétricos, espacio negativo amplio y foco en una idea por lámina.',
    composition:
      'Grilla editorial abierta con titulares desplazados, columnas de aire intencional y visualización protagónica.',
    density:
      'Baja a media: prioriza síntesis verbal, cifras clave y relaciones visuales directas.',
    rhythm:
      'Cadencia contrastada entre láminas de impacto tipográfico y láminas analíticas de calma.',
    graphicTreatment:
      'Planos ortogonales limpios, contraste alto entre carbón y papel puro, acento puntual para foco y selección.',
    motion:
      'Transiciones espaciales con desaceleración editorial (cubic-bezier 0.22, 1, 0.36, 1) sin rebotes.',
    narrativeHierarchy:
      'Tesis visual dominante → Dato o esquema interactivo → Nota contextual breve.',
    palettePreview: {
      canvas: '#f3f2ec',
      surface: '#171916',
      ink: '#171916',
      accent: '#c8fa54',
    },
    layoutScheme: 'asymmetric-editorial',
    appliedToProjectIds: [],
  },
  {
    id: 'sintesis-tecnica',
    name: 'Síntesis Técnica',
    summary:
      'Pensada para arquitectura de sistemas, flujogramas interactivos, comparativas y decisiones de ingeniería.',
    composition:
      'Bloques modulares alineados con espacio reservado para diagramas de flujo, estados y trazabilidad.',
    density:
      'Media: equilibrio entre esquema interactivo central y anotaciones precisas de arquitectura.',
    rhythm:
      'Secuencial paso a paso, permitiendo aislar nodos, comparar escenarios y recorrer procesos.',
    graphicTreatment:
      'Trazos técnicos precisos, estados activos bien diferenciados y tipografía monoespaciada solo para códigos o métricas.',
    motion:
      'Cambios de estado inmediatos y resaltado cruzado entre tablas, grafos y líneas de tiempo.',
    narrativeHierarchy:
      'Problema técnico → Arquitectura o flujo interactivo → Implicación operativa.',
    palettePreview: {
      canvas: '#fcfcf8',
      surface: '#252822',
      ink: '#171916',
      accent: '#585c52',
    },
    layoutScheme: 'technical-modular',
    appliedToProjectIds: [],
  },
]

export function getPresentationById(
  id: string | undefined,
): PresentationProject | undefined {
  return PRESENTATIONS.find((item) => item.id === id)
}
