import type { SlideMeta } from '@/entities/exposicion'

export const EMAPAT_SLIDES_META: SlideMeta[] = [
  {
    id: 1,
    section: 'Artículo científico',
    title:
      'Sistema de medición inteligente del consumo de agua con LoRaWAN y monitoreo web: desarrollo y evaluación descriptiva',
    notes:
      'Presentamos la estructura y el sustento científico de las secciones de Introducción y Materiales y métodos de nuestro artículo sobre un sistema de medición inteligente del consumo de agua con LoRaWAN y monitoreo web en la EPS EMAPAT S.A. (Tiempo estimado: 15 s)',
  },
  {
    id: 2,
    section: 'Estructura del manuscrito',
    title: 'Organización y fases de elaboración del manuscrito',
    notes:
      'Organizamos el trabajo en diez etapas para la introducción y siete para la metodología, seguidas de la adaptación a la plantilla RAD y la depuración del manuscrito. En ambos casos partimos del análisis de publicaciones científicas y terminamos con una redacción revisada, adaptada al estudio base. (Tiempo estimado: 15 s)',
  },
  {
    id: 3,
    section: '1. Introducción',
    title: 'Antecedentes y estructura de estudios previos (A1–A4)',
    notes:
      'Analizamos cuatro artículos relacionados con la medición inteligente del agua, identificando la función de sus veintiséis párrafos. Encontramos diferentes formas de organizar el contenido, pero una progresión común hacia el propósito de investigación. Seleccionamos especialmente el cuarto artículo por su relación explícita entre estado del arte, limitaciones y brecha. (Tiempo estimado: 30 s)',
  },
  {
    id: 4,
    section: '1. Introducción',
    title: 'Estructura argumentativa de la Introducción',
    notes:
      'A partir de los patrones identificados construimos nuestro propio flujo argumentativo. La introducción contiene ocho bloques distribuidos en siete párrafos, comenzando por el contexto tecnológico y terminando en el propósito del estudio. El quinto párrafo integra el estado del arte y sus limitaciones, mientras que el sexto delimita la necesidad de evaluación contextual. (Tiempo estimado: 30 s)',
  },
  {
    id: 5,
    section: '1. Introducción',
    title: 'Planteamiento del problema, brecha y objetivo del estudio',
    notes:
      'La revisión bibliográfica mostró que ya existen sistemas similares de medición inteligente. Por ello, nuestra brecha no afirma una ausencia universal de investigaciones, sino la necesidad de evaluar la solución en el escenario específico de EMAPAT. El propósito y la contribución se delimitaron de acuerdo con esa necesidad y con la evidencia disponible. (Tiempo estimado: 30 s)',
  },
  {
    id: 6,
    section: '2. Materiales y métodos',
    title: 'Referentes metodológicos y criterios de organización',
    notes:
      'Analizamos siete artículos para identificar cómo organizan sus métodos. Seleccionamos tres patrones prioritarios: separación del desarrollo y la evaluación, descripción por componentes y tratamiento de las mediciones. Adoptamos estas formas de organización, no los experimentos ni los algoritmos de los artículos. (Tiempo estimado: 25 s)',
  },
  {
    id: 7,
    section: '2. Materiales y métodos',
    title: 'Flujo metodológico de la investigación y elaboración del manuscrito',
    notes:
      'Este es el punto central de la sustentación. El flujo superior explica cómo elaboramos la sección. El inferior representa el desarrollo y evaluación de la solución. La figura del artículo distingue los procedimientos originales de nuestro análisis complementario de los registros publicados. (Tiempo estimado: 25 s)',
  },
  {
    id: 8,
    section: '2. Materiales y métodos',
    title: 'Estructura de Materiales y métodos (subsecciones 2.1–2.7)',
    notes:
      'El pipeline no quedó como una imagen aislada. Cada una de sus fases tiene una correspondencia concreta en el texto. Las dos primeras subsecciones delimitan el estudio, las dos siguientes explican el desarrollo y las tres últimas describen adquisición, evaluación y análisis. Dividimos la evaluación en comunicación y comparación porque requieren procedimientos diferentes. (Tiempo estimado: 30 s)',
  },
  {
    id: 9,
    section: '2. Materiales y métodos · 2.3',
    title: '2.3 Diseño de la arquitectura IoT',
    notes:
      'La arquitectura organiza la solución en cuatro capas, desde el sensor hasta la aplicación web. El artículo incorpora un esquema funcional propio basado en la tesis. La conexión discontinua indica que el mecanismo de integración entre TTN y PostgreSQL no quedó detallado. (Tiempo estimado: 20 s)',
  },
  {
    id: 10,
    section: '2. Materiales y métodos · 2.1 y 2.4',
    title: '2.1 Diseño del estudio y 2.4 Desarrollo e implementación (Scrum-XP)',
    notes:
      'Separamos el desarrollo del diseño científico porque cumplen funciones distintas. Scrum-XP organizó el trabajo de software. La evaluación, en cambio, corresponde a una investigación aplicada, cuantitativa y descriptiva comparativa en un punto de monitoreo. (Tiempo estimado: 20 s)',
  },
  {
    id: 11,
    section: '2. Materiales y métodos · 2.5–2.7',
    title: '2.5 Adquisición de datos y alcance del análisis (2.5–2.7)',
    notes:
      'La auditoría encontró dos conjuntos documentales: ciento veintidós filas visibles y diez pares de lecturas. Las cantidades declaradas y los intervalos de transmisión no permiten reconstruir la base completa. Por ello mantuvimos las fuentes separadas y limitamos el análisis a las observaciones disponibles. Los intervalos no representan latencia y las diferencias no demuestran exactitud metrológica. (Tiempo estimado: 30 s)',
  },
  {
    id: 12,
    section: '2. Materiales y métodos · 2.6–2.7',
    title: 'Criterios de delimitación metodológica y formato editorial (RAD)',
    notes:
      'La última decisión fue separar lo que corresponde al manuscrito de lo que debemos explicar en la exposición. El artículo conserva el pipeline, las subsecciones, los procedimientos y las limitaciones esenciales. La comparación de referentes, la auditoría detallada y las decisiones de organización quedan en la sustentación. (Tiempo estimado: 20 s)',
  },
  {
    id: 13,
    section: 'Síntesis del manuscrito',
    title: 'Síntesis cuantitativa de las secciones desarrolladas',
    notes:
      'Consolidamos la introducción y Materiales y métodos, con un pipeline coherente con las subsecciones y fuentes documentadas. La justificación de la estructura se presenta por separado, mientras el manuscrito se concentra en la investigación. (Tiempo estimado: 20 s)',
  },
  {
    id: 14,
    section: 'Referencias',
    title: 'Referencias bibliográficas y fuentes documentales',
    notes:
      'Estas son las referencias diferenciadas entre los siete referentes del análisis estructural y las fuentes documentales y científicas del manuscrito en APA séptima edición. (Diapositiva de consulta; fuera del tiempo oral)',
  },
]
