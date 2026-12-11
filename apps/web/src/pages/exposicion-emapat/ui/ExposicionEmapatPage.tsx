import { useEffect } from 'react'
import { getEditorRoute } from '@/shared/config'
import { PresentationDeck } from '@/widgets/presentation-viewer'
import { EMAPAT_SLIDES_META } from '../model/slidesData'
import { renderEmapatSlide } from './renderEmapatSlide'

export function ExposicionEmapatPage() {
  useEffect(() => {
    document.title =
      'EMAPAT · Sistema de medición inteligente del consumo de agua (LoRaWAN) — Sparky'
  }, [])

  return (
    <PresentationDeck
      slides={EMAPAT_SLIDES_META}
      renderSlide={renderEmapatSlide}
      editorUrl={getEditorRoute('02-emapat-paper')}
    />
  )
}
