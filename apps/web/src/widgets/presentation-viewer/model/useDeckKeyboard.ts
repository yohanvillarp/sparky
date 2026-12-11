import { useEffect } from 'react'

interface UseDeckKeyboardOptions {
  hasBlockingOverlay: boolean
  onPrev: () => void
  onNext: () => void
  onFirst: () => void
  onLast: () => void
  onToggleFullscreen: () => void
  onToggleNotes: () => void
  onToggleOverview: () => void
  onToggleBlackout: () => void
  onEscape: () => void
}

export function useDeckKeyboard({
  hasBlockingOverlay,
  onPrev,
  onNext,
  onFirst,
  onLast,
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
        onNext()
      } else if (['ArrowLeft', 'PageUp'].includes(e.key)) {
        e.preventDefault()
        onPrev()
      } else if (e.key === 'Home') {
        onFirst()
      } else if (e.key === 'End') {
        onLast()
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
    hasBlockingOverlay,
    onEscape,
    onFirst,
    onLast,
    onNext,
    onPrev,
    onToggleBlackout,
    onToggleFullscreen,
    onToggleNotes,
    onToggleOverview,
  ])
}
