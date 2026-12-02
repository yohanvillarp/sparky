export interface SlideMeta {
  id: number
  section: string
  title: string
  notes: string
}

export interface ZoomImagePayload {
  src: string
  alt: string
  caption?: string
}

export type SourceOrigin = 'original' | 'generated' | 'modified'
export type SourceKind = 'diagrama' | 'imagen' | 'identidad' | 'tabla' | 'documento'

export interface SourceAsset {
  id: string
  presentationId: string
  title: string
  reference: string
  origin: SourceOrigin
  kind: SourceKind
  src?: string
  usedInSlides: number[]
  notes: string
}

export interface CreativeDirection {
  id: string
  name: string
  summary: string
  composition: string
  density: string
  rhythm: string
  graphicTreatment: string
  motion: string
  narrativeHierarchy: string
  palettePreview: {
    canvas: string
    surface: string
    ink: string
    accent: string
  }
  layoutScheme: 'asymmetric-editorial' | 'academic-split' | 'technical-modular'
  appliedToProjectIds: string[]
}

export interface PresentationCoverPreview {
  eyebrow: string
  title: string
  subtitle: string
  organization: string
  crestSrc?: string
  canvasBg: string
  inkColor: string
  accentColor: string
  dividerColor: string
}

export interface PresentationProject {
  id: string
  title: string
  subtitle: string
  author: string
  date: string
  slidesCount: number
  aspectRatio: '16:9'
  directionId: string
  implementationMode: 'codigo'
  cover: PresentationCoverPreview
}
