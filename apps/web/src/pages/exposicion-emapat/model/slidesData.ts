import type { SlideMeta } from '@/entities/exposicion'

export const EMAPAT_SLIDES_META: SlideMeta[] = [
  {
    id: 1,
    section: 'Trabajo de investigación',
    title: 'De la tesis al artículo científico',
    notes:
      'Nuestra exposición se centra en cómo adaptamos una investigación de EMAPAT al formato de artículo científico, específicamente en la Introducción y en Materiales y métodos. Explicaremos las decisiones de estructura, fuentes y redacción. Recordar que los dos expositores de clase no equivalen a los cuatro autores consignados en el Word. (Tiempo estimado: 15 s)',
  },
  {
    id: 2,
    section: 'Alcance y fuentes',
    title: 'Qué elaboramos y con qué materiales',
    notes:
      'Partimos de la tesis, de publicaciones relacionadas y de la plantilla editorial. El producto de la tarea son dos secciones redactadas —Introducción y Materiales y métodos—; no hemos preparado todavía resultados, discusión ni conclusiones. (Tiempo estimado: 15 s)',
  },
  {
    id: 3,
    section: '1. Introducción · Elaboración',
    title: 'Cómo construimos la introducción',
    notes:
      'Para la introducción organizamos las fuentes alrededor de preguntas concretas: qué problema existe en la lectura de medidores, qué tecnologías se han usado, qué limitaciones tienen y por qué el contexto local necesita una evaluación particular. La versión actual del Word contiene ocho párrafos. (Tiempo estimado: 25 s)',
  },
  {
    id: 4,
    section: '1. Introducción · 8 párrafos',
    title: 'Nuestro flujo argumentativo',
    notes:
      'No usamos los antecedentes como una lista de autores. Los conectamos en ocho párrafos desde el contexto de telemedición y las limitaciones de la lectura presencial hasta la cautela sobre el ahorro, las alternativas IoT, LoRaWAN, el escenario de EMAPAT y el objetivo del artículo. (Tiempo estimado: 25 s)',
  },
  {
    id: 5,
    section: '1. Introducción · Delimitación',
    title: 'Del problema al objetivo del artículo',
    notes:
      'Conectamos el contexto local de EPS EMAPAT S.A. (24 566 conexiones y 97,39 % de micromedición, entendida como conexiones con medidor leído y no telemedición) con el problema identificado, el objetivo de desarrollo y comparación descriptiva, y un alcance delimitado a una conexión domiciliaria y a la información documentada. (Tiempo estimado: 25 s)',
  },
  {
    id: 6,
    section: '2. Materiales y métodos · Organización',
    title: 'Referentes para organizar métodos',
    notes:
      'En el trabajo previo reunimos siete referentes para estudiar cómo otros autores organizan métodos de desarrollo y evaluación. Tomamos patrones de organización —componentes, adquisición de datos y comparación— sin importar sus procedimientos experimentales al estudio de EMAPAT ni equipararlos con las 30 referencias del manuscrito. (Tiempo estimado: 25 s)',
  },
  {
    id: 7,
    section: '2. Materiales y métodos · Delimitación',
    title: 'Dos flujos distintos',
    notes:
      'Aquí distinguimos dos procesos: primero, cómo elaboramos el texto del artículo (Flujo A, diagrama propio de la exposición que no figura en el Word); segundo, qué procedimientos de la investigación describe ese texto en Materiales y métodos (Flujo B). (Tiempo estimado: 25 s)',
  },
  {
    id: 8,
    section: '2. Materiales y métodos · 2.1–2.7',
    title: 'Por qué Materiales y métodos tiene siete subsecciones',
    notes:
      'La estructura vigente mantiene siete subsecciones (2.1–2.7). Las dos primeras delimitan el estudio y los instrumentos; las siguientes describen la arquitectura y el desarrollo web; las tres últimas organizan la adquisición, la evaluación y el análisis. La evaluación distingue 2.6.1 Comunicación LoRaWAN de 2.6.2 Comparación de indicaciones de volumen. (Tiempo estimado: 30 s)',
  },
  {
    id: 9,
    section: '2. Materiales y métodos · 2.3',
    title: 'Arquitectura como evidencia metodológica',
    notes:
      'Conservamos la Figura 1 de arquitectura en 2.3 porque permite comprender qué función cumple cada capa —es la única figura del Word vigente—. La línea discontinua entre TTN y PostgreSQL señala explícitamente que el mecanismo de integración no está detallado en la documentación. (Tiempo estimado: 20 s)',
  },
  {
    id: 10,
    section: '2. Materiales y métodos · 2.1 y 2.4',
    title: 'Desarrollo de software y diseño de investigación',
    notes:
      'Scrum y XP sirvieron para organizar la construcción de la aplicación web (2.4). En cambio, la investigación se describe como aplicada, cuantitativa y descriptivo-comparativa en una conexión domiciliaria (2.1). Separamos esas funciones para no confundir método de desarrollo con diseño del estudio. (Tiempo estimado: 20 s)',
  },
  {
    id: 11,
    section: '2. Materiales y métodos · 2.5–2.7',
    title: 'Qué permitían describir los datos',
    notes:
      'La documentación ofrecía 122 registros visibles del reporte IoT y diez pares comparativos en otra ficha. Como no pudimos corroborar simultaneidad ni equivalencia directa —y existen discordancias como 172 vs. 72×10 o 2 horas vs. 5 minutos—, describimos cada conjunto por separado sin afirmar latencia ni exactitud metrológica. (Tiempo estimado: 30 s)',
  },
  {
    id: 12,
    section: '2. Materiales y métodos · Citación y alcance',
    title: 'Criterios de citación y alcance metodológico',
    notes:
      'En Materiales y métodos describimos directamente las acciones del estudio y reservamos las citas en APA 7 para metodologías externas y documentación técnica (Beck, Schwaber y Sutherland, Dragino), reconociendo aparte la procedencia de la tesis y dejando para esta exposición la justificación estructural. (Tiempo estimado: 25 s)',
  },
  {
    id: 13,
    section: 'Cierre de la entrega',
    title: 'Qué quedó preparado',
    notes:
      'Terminamos la Introducción y Materiales y métodos con una estructura coherente con la plantilla: ocho párrafos introductorios, siete subsecciones metodológicas y dos subdivisiones de evaluación, una figura, dos tablas, una ecuación y treinta referencias (26 artículos de 2022–2026). Ese es el alcance de nuestra entrega, no la validación de un artículo completo. (Tiempo estimado: 20 s)',
  },
  {
    id: 14,
    section: 'Fuentes de consulta',
    title: 'Fuentes y documentos consultados',
    notes:
      'Lámina de respaldo (sin tiempo oral obligatorio). Preguntas previsibles: (1) No se cita la tesis en cada acción propia porque el artículo comunica trabajo original y cita fuentes externas donde corresponde. (2) 122 son las filas visibles del reporte consultado. (3) No se afirma exactitud porque faltan calibración y simultaneidad. (4) El Word actual no incluye figura de pipeline, solo Figura 1 de arquitectura. (5) 30 referencias es el recuento del Word vigente, no prueba de aceptación.',
  },
]
