import { type RefObject, useCallback, useEffect, useRef, useState } from 'react'
import type { RemoteInteractiveItem } from '@/features/remote-control'

function isZoomableButton(btn: HTMLButtonElement): boolean {
  if (btn.querySelector('img')) return true
  if (btn.closest('figcaption')) return true
  return false
}

function deriveButtonLabel(btn: HTMLButtonElement, index: number): string {
  const aria = btn.getAttribute('aria-label')?.trim()
  if (aria) {
    return aria.length > 56 ? `${aria.slice(0, 53)}…` : aria
  }

  const raw = (btn.textContent ?? '')
    .replace(/\s+/g, ' ')
    .replace(/Ver etapas\s*→|Ocultar etapas/gi, '')
    .replace(/Ver respaldo textual\s*→|Ocultar cita/gi, '')
    .trim()

  if (!raw) return `Control ${index + 1}`
  return raw.length > 56 ? `${raw.slice(0, 53)}…` : raw
}

function isButtonActive(btn: HTMLButtonElement): boolean {
  if (btn.getAttribute('aria-selected') === 'true') return true
  if (btn.getAttribute('aria-pressed') === 'true') return true
  if (btn.getAttribute('aria-checked') === 'true') return true
  const cls = btn.className
  if (
    cls.includes('bg-[#DDE9E7]') ||
    cls.includes('bg-[#102D38]') ||
    cls.includes('bg-[#007D83]') ||
    cls.includes('bg-[#cfe2d5]') ||
    cls.includes('ring-2')
  ) {
    return true
  }
  return false
}

function areInteractiveListsEqual(
  a: RemoteInteractiveItem[],
  b: RemoteInteractiveItem[],
): boolean {
  if (a.length !== b.length) return false
  for (let i = 0; i < a.length; i += 1) {
    if (
      a[i].id !== b[i].id ||
      a[i].label !== b[i].label ||
      a[i].group !== b[i].group ||
      a[i].active !== b[i].active
    ) {
      return false
    }
  }
  return true
}

export function useSlideInteractives(
  containerRef: RefObject<HTMLElement | null>,
  currentIndex: number,
): {
  interactives: RemoteInteractiveItem[]
  triggerInteractive: (targetId: string) => void
} {
  const [interactives, setInteractives] = useState<RemoteInteractiveItem[]>([])
  const elementsByIdRef = useRef<Map<string, HTMLButtonElement>>(new Map())

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let frameId = 0

    const scan = () => {
      const buttons = Array.from(
        container.querySelectorAll<HTMLButtonElement>('button:not([disabled])'),
      ).filter((btn) => !isZoomableButton(btn))

      const nextMap = new Map<string, HTMLButtonElement>()
      const nextItems: RemoteInteractiveItem[] = []

      for (const btn of buttons) {
        const id = `act-${nextItems.length}`
        const isTab = btn.getAttribute('role') === 'tab'
        nextMap.set(id, btn)
        nextItems.push({
          id,
          label: deriveButtonLabel(btn, nextItems.length),
          group: isTab ? 'tab' : 'action',
          active: isButtonActive(btn),
        })
        if (nextItems.length >= 24) break
      }

      elementsByIdRef.current = nextMap
      setInteractives((prev) =>
        areInteractiveListsEqual(prev, nextItems) ? prev : nextItems,
      )
    }

    const scheduleScan = () => {
      window.cancelAnimationFrame(frameId)
      frameId = window.requestAnimationFrame(scan)
    }

    scheduleScan()

    const observer = new MutationObserver(scheduleScan)
    observer.observe(container, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['aria-selected', 'aria-pressed', 'aria-checked', 'class'],
    })

    return () => {
      window.cancelAnimationFrame(frameId)
      observer.disconnect()
    }
  }, [containerRef, currentIndex])

  const triggerInteractive = useCallback((targetId: string) => {
    const button = elementsByIdRef.current.get(targetId)
    if (!button || !button.isConnected) return
    button.click()
  }, [])

  return { interactives, triggerInteractive }
}
