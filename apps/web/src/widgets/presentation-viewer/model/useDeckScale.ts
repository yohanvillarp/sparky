import { type RefObject, useEffect, useState } from 'react'

export const SLIDE_BASE_WIDTH = 1440
export const SLIDE_BASE_HEIGHT = 810

interface DeckScaleMetrics {
  scale: number
  stageWidth: number
  stageHeight: number
}

function computeMetrics(
  availableWidth: number,
  availableHeight: number,
): DeckScaleMetrics {
  const safeWidth = Math.max(1, availableWidth)
  const safeHeight = Math.max(1, availableHeight)
  const scale = Math.min(
    safeWidth / SLIDE_BASE_WIDTH,
    safeHeight / SLIDE_BASE_HEIGHT,
  )

  return {
    scale,
    stageWidth: Math.floor(SLIDE_BASE_WIDTH * scale),
    stageHeight: Math.floor(SLIDE_BASE_HEIGHT * scale),
  }
}

export function useDeckScale(
  viewportRef: RefObject<HTMLElement | null>,
  isFullscreen: boolean,
): DeckScaleMetrics {
  const [metrics, setMetrics] = useState<DeckScaleMetrics>(() =>
    computeMetrics(SLIDE_BASE_WIDTH, SLIDE_BASE_HEIGHT),
  )

  useEffect(() => {
    const vp = viewportRef.current
    if (!vp) return

    const update = () => {
      const styles = window.getComputedStyle(vp)
      const paddingX =
        parseFloat(styles.paddingLeft) + parseFloat(styles.paddingRight)
      const paddingY =
        parseFloat(styles.paddingTop) + parseFloat(styles.paddingBottom)

      const availableWidth = vp.clientWidth - paddingX
      const availableHeight = vp.clientHeight - paddingY

      setMetrics(computeMetrics(availableWidth, availableHeight))
    }

    update()
    const observer = new ResizeObserver(update)
    observer.observe(vp)
    window.addEventListener('resize', update)

    return () => {
      observer.disconnect()
      window.removeEventListener('resize', update)
    }
  }, [isFullscreen, viewportRef])

  return metrics
}
