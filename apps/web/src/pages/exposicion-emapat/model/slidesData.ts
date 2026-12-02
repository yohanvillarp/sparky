import type { SlideMeta } from '@/entities/exposicion'

export const EMAPAT_SLIDES_META: SlideMeta[] = [
  {
    id: 1,
    section: 'Trabajo de investigación',
    title: 'De la tesis al artículo científico',
    notes:
      'Presentamos el proceso de conversión de una tesis sobre medición inteligente del agua en EMAPAT. Nuestro trabajo se ha concentrado en elaborar dos secciones del artículo científico: la introducción y la metodología. (Tiempo estimado: 15 s)',
  },
  {
    id: 2,
    section: 'Apertura / Proceso general',
    title: 'Dos secciones, un proceso científico',
    notes:
      'Organizamos el trabajo en diez etapas para la introducción y siete para la metodología. En ambos casos partimos del análisis de publicaciones científicas y terminamos con una redacción revisada, adaptada a las características de nuestra tesis. (Tiempo estimado: 15 s)',
  },
  {
    id: 3,
    section: 'Introducción / Análisis de referentes',
    title: 'Cómo se construye una introducción científica',
    notes:
      'Analizamos cuatro artículos relacionados con la medición inteligente del agua, identificando la función de sus veintiséis párrafos. Encontramos diferentes formas de organizar el contenido, pero una progresión común hacia el propósito de investigación. Seleccionamos especialmente el cuarto artículo por su relación explícita entre estado del arte, limitaciones y brecha. (Tiempo estimado: 30 s)',
  },
  {
    id: 4,
    section: 'Introducción / Estructura propia',
    title: 'Nuestro flujo argumentativo',
    notes:
      'A partir de los patrones identificados construimos nuestro propio flujo argumentativo. La introducción contiene ocho bloques distribuidos en siete párrafos, comenzando por el contexto tecnológico y terminando en el propósito del estudio. El quinto párrafo integra el estado del arte y sus limitaciones, mientras que el sexto delimita la necesidad de evaluación contextual. (Tiempo estimado: 30 s)',
  },
  {
    id: 5,
    section: 'Introducción / Coherencia científica',
    title: 'Del problema a la contribución científica',
    notes:
      'La revisión bibliográfica mostró que ya existen sistemas similares de medición inteligente. Por ello, nuestra brecha no afirma una ausencia universal de investigaciones, sino la necesidad de evaluar la solución en el escenario específico de EMAPAT. El propósito y la contribución se delimitaron de acuerdo con esa necesidad y con la evidencia disponible. (Tiempo estimado: 30 s)',
  },
  {
    id: 6,
    section: 'Metodología / Análisis de referentes',
    title: 'Patrones metodológicos identificados',
    notes:
      'Para la metodología analizamos siete artículos, incluyendo los proporcionados por el docente. Seleccionamos tres referentes principales: uno para separar el desarrollo de la evaluación, otro para organizar la arquitectura IoT y el tercero para estructurar la comparación de mediciones. Adoptamos sus patrones de exposición, no sus experimentos particulares. (Tiempo estimado: 30 s)',
  },
  {
    id: 7,
    section: 'Metodología / Estructura propia',
    title: 'Nuestro flujo metodológico',
    notes:
      'Diseñamos un flujo metodológico propio de ocho bloques organizados en tres fases. Primero delimitamos el estudio, luego explicamos la construcción tecnológica y finalmente describimos la adquisición, evaluación y análisis de los datos. Esta estructura se convirtió en las siete subsecciones definitivas de Materiales y métodos. (Tiempo estimado: 30 s)',
  },
  {
    id: 8,
    section: 'Metodología / Arquitectura tecnológica',
    title: 'Arquitectura del sistema IoT',
    notes:
      'La arquitectura se organiza en cuatro capas funcionales. El sensor Dragino adquiere las mediciones, la comunicación LoRaWAN las transmite mediante un gateway y TTN, PostgreSQL conserva los registros y la aplicación web permite consultarlos. El esquema representa la arquitectura documentada; algunos detalles de integración todavía requieren confirmación. (Tiempo estimado: 30 s)',
  },
  {
    id: 9,
    section: 'Metodología / Diseño y desarrollo',
    title: 'Construir no es lo mismo que evaluar',
    notes:
      'Una decisión importante fue diferenciar la metodología de desarrollo del diseño científico. Scrum-XP describe cómo se construyó el software, mientras que el diseño descriptivo comparativo define cómo se examinó su funcionamiento y se compararon las mediciones. (Tiempo estimado: 25 s)',
  },
  {
    id: 10,
    section: 'Metodología / Trazabilidad documental',
    title: 'Auditoría de los datos disponibles',
    notes:
      'La auditoría fue fundamental para evitar trasladar automáticamente las inconsistencias de la tesis al artículo. Identificamos ciento veintidós filas visibles en el reporte IoT y diez pares en la ficha comparativa. Como no pudimos comprobar su correspondencia ni la integridad de la base original, mantuvimos ambos conjuntos separados y delimitamos el alcance del análisis. (Tiempo estimado: 35 s)',
  },
  {
    id: 11,
    section: 'Metodología / Coherencia científica',
    title: 'Objetivos y procedimientos de evaluación',
    notes:
      'Finalmente, verificamos la correspondencia entre los tres objetivos de la introducción y los procedimientos metodológicos. El desarrollo se sustenta en la arquitectura y Scrum-XP; la comunicación, en las pruebas reportadas; y la comparación, en los diez pares publicados. El análisis se mantiene descriptivo y distingue los procedimientos originales de nuestros recálculos. (Tiempo estimado: 30 s)',
  },
  {
    id: 12,
    section: 'Cierre / Producto académico',
    title: 'Dos secciones científicas terminadas',
    notes:
      'Como resultado de las diecisiete etapas, obtuvimos una introducción de novecientas treinta y ocho palabras y una metodología de mil trescientas sesenta y seis palabras, ambas en APA séptima edición. Las secciones mantienen coherencia entre los objetivos, los procedimientos y la evidencia disponible. (Tiempo estimado: 20 s)',
  },
  {
    id: 13,
    section: 'Cierre / Fuentes',
    title: 'Referencias científicas y documentales',
    notes:
      'Estas son las principales referencias utilizadas para el análisis estructural y la fundamentación de las dos secciones. La bibliografía completa se encuentra en los documentos definitivos, con formato APA séptima edición. (Diapositiva de consulta; fuera de los 5 min 20 s)',
  },
]
