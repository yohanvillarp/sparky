import { useEffect } from 'react'
import { getEditorRoute } from '@/shared/config'
import { PresentationDeck } from '@/widgets/presentation-viewer'
import { CAUCE_SLIDES_META } from '../model/slidesData'
import { renderCauceSlide } from './renderCauceSlide'

export function ExposicionCaucePage() {
  useEffect(() => {
    document.title =
      'Corporaciones y portales gubernamentales · TYPO3 CMS en Cauce — Sparky'
  }, [])

  return (
    <PresentationDeck
      slides={CAUCE_SLIDES_META}
      renderSlide={renderCauceSlide}
      editorUrl={getEditorRoute('03-cauce-typo3')}
    />
  )
}
