import { useEffect } from 'react'
import { getEditorRoute } from '@/shared/config'
import { PresentationDeck } from '@/widgets/presentation-viewer'
import { SIGA_HA_SLIDES_META } from '../model/slidesData'
import { renderSigaHaSlide } from './renderSigaHaSlide'

export function ExposicionSigaHaPage() {
  useEffect(() => {
    document.title = 'IESTHA · Auditoría de sistemas 2026 — Sparky'
  }, [])

  return (
    <PresentationDeck
      slides={SIGA_HA_SLIDES_META}
      renderSlide={renderSigaHaSlide}
      editorUrl={getEditorRoute('auditoria-siga-ha')}
    />
  )
}
