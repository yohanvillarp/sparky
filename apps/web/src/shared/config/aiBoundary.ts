/**
 * Límites arquitectónicos para la futura capa de generación y edición
 * asistida por IA. En esta etapa no ejecuta llamadas simuladas ni backends
 * ficticios; expone los contratos de datos que consumirá el motor real.
 */

export type AudienceProfile =
  | 'academica'
  | 'tecnica'
  | 'directiva'
  | 'divulgacion'

export type PresentationLength = 'breve' | 'estandar' | 'extensa'

export interface CreativeConstraint {
  id: string
  label: string
  instruction: string
}

export interface GenerationBrief {
  prompt: string
  audience: AudienceProfile
  length: PresentationLength
  styleId: string
  sourceIds: string[]
  constraints: string[]
}

export interface SlideRevisionRequest {
  presentationId: string
  slideNumber: number
  instruction: string
  preserveContent: boolean
  preserveStyle: boolean
}

export interface AiEngineBoundary {
  readonly connected: false
  readonly statusMessage: string
}

export const AI_ENGINE_STATUS: AiEngineBoundary = {
  connected: false,
  statusMessage:
    'La integración con modelos de IA se conectará en la siguiente fase. Tus instrucciones y preferencias ya quedan estructuradas para ese flujo.',
}

export const CREATIVE_INSTRUCTION_PRESETS: CreativeConstraint[] = [
  {
    id: 'only-original-images',
    label: 'Solo imágenes originales',
    instruction: 'Utiliza exclusivamente las imágenes del documento original.',
  },
  {
    id: 'keep-tables-refs',
    label: 'Conservar tablas y citas',
    instruction: 'Conserva las tablas y referencias académicas.',
  },
  {
    id: 'reduce-text',
    label: 'Sintetizar sin omitir datos',
    instruction: 'Reduce la cantidad de texto sin eliminar información importante.',
  },
  {
    id: 'interactive-flow',
    label: 'Flujograma interactivo',
    instruction: 'Convierte este procedimiento en un flujograma interactivo.',
  },
  {
    id: 'editorial-aesthetic',
    label: 'Estética editorial',
    instruction: 'Utiliza una estética editorial y no corporativa.',
  },
  {
    id: 'legal-justification',
    label: 'Sustento legal peruano',
    instruction:
      'Justifica las implementaciones mediante artículos específicos de la legislación peruana.',
  },
]

export const SLIDE_REVISION_PRESETS: string[] = [
  'Regenera únicamente esta diapositiva.',
  'Cambia la composición sin modificar el contenido.',
  'Reduce la densidad textual conservando las cifras.',
  'Mantén exactamente este estilo en toda la presentación.',
]
