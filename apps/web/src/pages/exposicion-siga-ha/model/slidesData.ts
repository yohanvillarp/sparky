import type { SlideMeta } from '@/entities/exposicion'

export const SIGA_HA_SLIDES_META: SlideMeta[] = [
  {
    id: 1,
    section: 'Apertura',
    title: 'Auditoría de sistemas',
    notes:
      'Presentar el caso como un ejercicio académico íntegramente simulado. No se realizó una auditoría a una organización real.',
  },
  {
    id: 2,
    section: 'Contexto',
    title: 'La institución auditada',
    notes:
      'La Secretaría Académica autoriza necesidades funcionales; TI opera y mantiene los controles. Dirección aprueba medidas y prioridades.',
  },
  {
    id: 3,
    section: 'Contexto',
    title: 'SIGA-HA: sistema y dependencias',
    notes:
      'Distinguir el mapa funcional original de la representación de infraestructura elaborada para esta presentación. Una UPS no equivale a un plan de continuidad.',
  },
  {
    id: 4,
    section: 'Alcance',
    title: '¿Qué se buscó evaluar?',
    notes:
      'El propósito no fue desarrollar un nuevo SIGA ni ejecutar ataques reales, sino evaluar controles y formular recomendaciones verificables.',
  },
  {
    id: 5,
    section: 'Método',
    title: 'De la norma a la evidencia',
    notes:
      'Explicar que una condición solo se convierte en hallazgo después de contrastarla con un criterio y una evidencia. El cronograma es orientativo.',
  },
  {
    id: 6,
    section: 'Riesgos',
    title: 'Priorización preliminar',
    notes:
      'La matriz prioriza cuatro riesgos altos y dos medios. Es un análisis previo a las pruebas, no una clasificación de incumplimientos.',
  },
  {
    id: 7,
    section: 'Criterios legales',
    title: 'Sustento normativo peruano',
    notes:
      'Justificar el control con el artículo correspondiente, sin convertir las frecuencias propuestas ni los estándares voluntarios en obligaciones legales. El art. 51.1 establece frecuencia semanal mínima salvo ausencia de actualizaciones.',
  },
  {
    id: 8,
    section: 'Resultados',
    title: '11 de 12 criterios requieren atención',
    notes:
      'Solo BR-01 cumple en el escenario. Los once restantes presentan brechas de diseño u operación. No se calcula un índice legal agregado.',
  },
  {
    id: 9,
    section: 'Accesos',
    title: 'Cuentas, privilegios y supervisión',
    notes:
      'La baja de nueve días y el permiso docente ilustran por qué el ciclo de vida y la autorización son críticos. La meta de 24 horas y la revisión mensual son propuestas internas.',
  },
  {
    id: 10,
    section: 'Respaldos',
    title: 'Una copia no garantiza recuperación',
    notes:
      'El procedimiento de respaldo cumple, pero la restauración no. El art. 51 respalda integridad y recuperabilidad; los ensayos trimestrales son una periodicidad propuesta.',
  },
  {
    id: 11,
    section: 'Respaldos',
    title: 'Separar las copias del sitio principal',
    notes:
      'El art. 52 se considera cuando existe traslado de información. La estrategia 3-2-1 es una opción técnica, no una obligación legal expresa.',
  },
  {
    id: 12,
    section: 'Continuidad',
    title: 'Restablecer el servicio, no solo los datos',
    notes:
      'RTO es el tiempo objetivo de recuperación y RPO la pérdida tolerable expresada en tiempo. El informe no fija valores; Dirección debe aprobarlos.',
  },
  {
    id: 13,
    section: 'Implementación',
    title: 'Plan correctivo de 60 días',
    notes:
      'Los plazos se cuentan desde la aprobación formal hipotética. El plan no implica implementación realizada. Las medidas de alta prioridad pueden avanzar en paralelo.',
  },
  {
    id: 14,
    section: 'Verificación',
    title: '¿Cuándo se considera cerrado un hallazgo?',
    notes:
      'La evidencia es más importante que la declaración de que una acción fue ejecutada. El informe prevé una segunda revisión treinta días después del cierre.',
  },
  {
    id: 15,
    section: 'Trazabilidad',
    title: 'Ejemplo: justificar una implementación',
    notes:
      'Este ejemplo permite explicar al docente la relación directa entre el artículo, el criterio, la prueba, el hallazgo y una implementación verificable.',
  },
  {
    id: 16,
    section: 'Cierre',
    title: 'Conclusiones',
    notes:
      'Cerrar enfatizando que el valor académico reside en la trazabilidad de la evaluación y en propuestas prácticas justificadas.',
  },
]

export interface RiskItem {
  id: string
  label: string
  probability: 1 | 2 | 3
  impact: 1 | 2 | 3
  score: number
  level: 'Alto' | 'Medio' | 'Bajo'
  detail: string
}

export const PRELIMINARY_RISKS: RiskItem[] = [
  {
    id: 'RP-01',
    label: 'Cuentas no revocadas',
    probability: 2,
    impact: 2,
    score: 4,
    level: 'Medio',
    detail: 'P=2 × I=2 · Persistencia de accesos tras desvinculación o cambio de función.',
  },
  {
    id: 'RP-02',
    label: 'Privilegios incompatibles',
    probability: 2,
    impact: 3,
    score: 6,
    level: 'Alto',
    detail: 'P=2 × I=3 · Permisos excesivos que comprometen integridad de registros académicos.',
  },
  {
    id: 'RP-03',
    label: 'Copias no verificadas',
    probability: 3,
    impact: 2,
    score: 6,
    level: 'Alto',
    detail: 'P=3 × I=2 · Respaldos generados sin prueba acreditada de restauración íntegra.',
  },
  {
    id: 'RP-04',
    label: 'Dependencia local',
    probability: 2,
    impact: 3,
    score: 6,
    level: 'Alto',
    detail: 'P=2 × I=3 · Servidor y NAS en la misma sede comparten exposición física.',
  },
  {
    id: 'RP-05',
    label: 'Servidor único',
    probability: 2,
    impact: 3,
    score: 6,
    level: 'Alto',
    detail: 'P=2 × I=3 · Punto único de fallo para aplicación web y base de datos PostgreSQL.',
  },
  {
    id: 'RP-06',
    label: 'Respuesta no formalizada',
    probability: 2,
    impact: 2,
    score: 4,
    level: 'Medio',
    detail: 'P=2 × I=2 · Ausencia de BIA aprobado, suplencias completas y ejercicios integrales.',
  },
]

export interface LegalRow {
  id: string
  norm: string
  url?: string
  suffix?: string
  application: string
  mapping: string
  tags: string[]
}

export const LEGAL_ROWS: LegalRow[] = [
  {
    id: 'ley-29733',
    norm: 'Ley 29733 · art. 9',
    url: 'https://www.gob.pe/institucion/anpd/normas-legales/2018427-29733-2011',
    application: 'Medidas técnicas, organizativas y legales de seguridad.',
    mapping: 'CA / BR / CO',
    tags: ['CA/BR/CO', 'H-01', 'H-02', 'H-03', 'H-04', 'H-05'],
  },
  {
    id: 'ds-016-46',
    norm: 'D. S. 016-2024-JUS · 46.1, 46.3 y 47',
    url: 'https://www.gob.pe/institucion/anpd/normas-legales/6554453-n-016-2024-jus',
    application:
      'Autorizar y revocar accesos; roles; autenticación; registros; documento de seguridad.',
    mapping: 'H-01 / H-02',
    tags: ['H-01', 'H-02'],
  },
  {
    id: 'ds-016-48',
    norm: 'D. S. 016-2024-JUS · 48 y 51',
    application:
      'Conservar copias, comprobar integridad y recuperación; mínimo semanal si hay cambios.',
    mapping: 'H-03 · BR-01 a 03',
    tags: ['H-03'],
  },
  {
    id: 'ds-016-50',
    norm: 'D. S. 016-2024-JUS · 50 y 52',
    application:
      'Seguridad física y protección del traslado de datos cuando corresponda.',
    mapping: 'H-04 / H-05',
    tags: ['H-04', 'H-05'],
  },
  {
    id: 'ds-126',
    norm: 'D. S. 126-2025-PCM · 12, 14, 17 y 18',
    url: 'https://busquedas.elperuano.pe/dispositivo/EX/2455024-1',
    application:
      'Gestión de riesgos, autenticación proporcional al riesgo e infraestructura segura.',
    mapping: 'H-02 / H-05',
    tags: ['H-02', 'H-05'],
  },
  {
    id: 'ley-30512',
    norm: 'Ley 30512 · art. 24',
    url: 'https://www.gob.pe/institucion/minedu/normas-legales/118500-30512',
    suffix: '; D. S. 010-2017-MINEDU',
    application:
      'Contexto sectorial: calidad y gestión académica; protección de registros.',
    mapping: 'CA-02 / BR-03',
    tags: ['H-01', 'H-03', 'CA/BR/CO'],
  },
  {
    id: 'ley-30096',
    norm: 'Ley 30096 · arts. 2 y 3',
    application:
      'Contexto penal preventivo: acceso ilícito e integridad de datos. No califica delitos.',
    mapping: 'H-01',
    tags: ['H-01'],
  },
]

export interface CorrectivePlanItem {
  id: string
  priority: 'Alta' | 'Media'
  action: string
  owner: string
  windowLabel: string
  startPct: number
  widthPct: number
}

export const CORRECTIVE_PLAN: CorrectivePlanItem[] = [
  {
    id: 'H-01',
    priority: 'Alta',
    action: 'Aprobaciones, bajas oportunas y matriz de roles.',
    owner: 'Secretaría Académica + TI',
    windowLabel: '0–15 d',
    startPct: 0,
    widthPct: 25,
  },
  {
    id: 'H-02',
    priority: 'Media',
    action: 'Protección de cuentas privilegiadas y revisión mensual.',
    owner: 'TI',
    windowLabel: '15–30 d',
    startPct: 25,
    widthPct: 25,
  },
  {
    id: 'H-03',
    priority: 'Alta',
    action: 'Control de errores y ensayo de restauración.',
    owner: 'TI',
    windowLabel: '0–30 d',
    startPct: 0,
    widthPct: 50,
  },
  {
    id: 'H-04',
    priority: 'Alta',
    action: 'Copia protegida e independiente; prueba de recuperación.',
    owner: 'TI + aprobación de Dirección',
    windowLabel: '15–45 d',
    startPct: 25,
    widthPct: 50,
  },
  {
    id: 'H-05',
    priority: 'Alta',
    action: 'BIA, RTO/RPO, plan, ejercicio y dependencias.',
    owner: 'Dirección + TI + Secretaría',
    windowLabel: '0–60 d',
    startPct: 0,
    widthPct: 100,
  },
]

export interface ClosureItem {
  id: string
  evidence: string
  verification: string
}

export const CLOSURE_CRITERIA: ClosureItem[] = [
  {
    id: 'H-01',
    evidence:
      'Solicitudes aprobadas; roles corregidos; ninguna cuenta injustificada en la muestra.',
    verification: 'Muestreo de cuentas y permisos.',
  },
  {
    id: 'H-02',
    evidence:
      'Configuración de autenticación según riesgo; actas de revisión mensual.',
    verification: 'Revisar bitácoras y anomalías.',
  },
  {
    id: 'H-03',
    evidence: 'Sin fallas pendientes; acta de restauración íntegra.',
    verification: 'Restauración aislada y prueba de consistencia.',
  },
  {
    id: 'H-04',
    evidence: 'Custodia separada y recuperación desde copia independiente.',
    verification: 'Inspección de registros y prueba de recuperación.',
  },
  {
    id: 'H-05',
    evidence: 'BIA, RTO/RPO y plan aprobados; ejercicio conforme a objetivos.',
    verification: 'Revisión documental y ejercicio controlado.',
  },
]

export const TRACEABILITY_STEPS = [
  {
    step: '01 · NORMA',
    title: 'D. S. 016-2024-JUS',
    description: 'Art. 51.2: integridad y recuperación de respaldos.',
  },
  {
    step: '02 · CRITERIO',
    title: 'BR-03',
    description: 'Restauraciones periódicas que acrediten recuperabilidad.',
  },
  {
    step: '03 · PRUEBA',
    title: 'P-07 / E-07',
    description: 'Restauración simulada incompleta; consistencia no superada.',
  },
  {
    step: '04 · HALLAZGO',
    title: 'H-03 · NC',
    description: 'Riesgo de pérdida o inconsistencia de registros académicos.',
  },
  {
    step: '05 · ACCIÓN',
    title: 'Ensayo trimestral',
    description:
      'Restaurar en entorno aislado; validar consistencia y documentar errores.',
  },
  {
    step: '06 · CIERRE',
    title: 'Acta satisfactoria',
    description: 'Restauración íntegra demostrada; sin fallos pendientes.',
  },
] as const
