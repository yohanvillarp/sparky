import { useEffect } from 'react'

interface UseDeckKeyboardOptions {
  currentIndex: number
  totalSlides: number
  hasBlockingOverlay: boolean
  onGoToSlide: (index: number) => void
  onToggleFullscreen: () => void
  onToggleNotes: () => void
  onToggleOverview: () => void
  onToggleBlackout: () => void
  onEscape: () => void
}

export function useDeckKeyboard({
  currentIndex,
  totalSlides,
  hasBlockingOverlay,
  onGoToSlide,
  onToggleFullscreen,
  onToggleNotes,
  onToggleOverview,
  onToggleBlackout,
  onEscape,
}: UseDeckKeyboardOptions): void {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onEscape()
        return
      }

      if (hasBlockingOverlay) return

      const tag = (document.activeElement as HTMLElement | null)?.tagName ?? ''
      if (['BUTTON', 'A', 'INPUT', 'TEXTAREA'].includes(tag) && e.key === ' ') {
        return
      }

      if (['ArrowRight', 'PageDown', ' '].includes(e.key)) {
        e.preventDefault()
        onGoToSlide(currentIndex + 1)
      } else if (['ArrowLeft', 'PageUp'].includes(e.key)) {
        e.preventDefault()
        onGoToSlide(currentIndex - 1)
      } else if (e.key === 'Home') {
        onGoToSlide(0)
      } else if (e.key === 'End') {
        onGoToSlide(totalSlides - 1)
      } else if (e.key.toLowerCase() === 'f') {
        onToggleFullscreen()
      } else if (e.key.toLowerCase() === 'n') {
        onToggleNotes()
      } else if (e.key.toLowerCase() === 'i') {
        onToggleOverview()
      } else if (e.key.toLowerCase() === 'b') {
        onToggleBlackout()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [
    currentIndex,
    hasBlockingOverlay,
    onEscape,
    onGoToSlide,
    onToggleBlackout,
    onToggleFullscreen,
    onToggleNotes,
    onToggleOverview,
    totalSlides,
  ])
}
