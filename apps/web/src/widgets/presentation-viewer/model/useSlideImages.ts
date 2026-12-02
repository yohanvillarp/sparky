import { type RefObject, useEffect, useState } from 'react'
import type { ZoomImagePayload } from '@/entities/exposicion'

export interface DetectedSlideImage extends ZoomImagePayload {
  id: string
  label: string
}

function cleanCaption(raw: string): string {
  return raw
    .replace(/↗\s*Ampliar/gi, '')
    .replace(/\s+/g, ' ')
    .trim()
}

function deriveImageLabel(
  alt: string,
  caption: string,
  index: number,
): string {
  const source = alt.trim() || caption.trim()
  if (!source) return `Imagen ${index + 1}`
  return source.length > 72 ? `${source.slice(0, 69)}…` : source
}

export function useSlideImages(
  containerRef: RefObject<HTMLElement | null>,
  currentIndex: number,
): DetectedSlideImage[] {
  const [images, setImages] = useState<DetectedSlideImage[]>([])

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const scan = () => {
      const imgNodes = Array.from(
        container.querySelectorAll<HTMLImageElement>('button img'),
      )

      const detected: DetectedSlideImage[] = []
      const seenSrc = new Set<string>()

      for (const img of imgNodes) {
        const src = img.getAttribute('src') ?? img.src
        if (!src || seenSrc.has(src)) continue
        seenSrc.add(src)

        const figure = img.closest('figure')
        const rawCaption =
          figure?.querySelector('figcaption')?.textContent ?? ''
        const caption = cleanCaption(rawCaption)
        const alt = img.getAttribute('alt')?.trim() ?? ''
        const idx = detected.length

        detected.push({
          id: `img-${idx}`,
          label: deriveImageLabel(alt, caption, idx),
          src,
          alt: alt || caption || `Imagen ${idx + 1}`,
          ...(caption ? { caption } : {}),
        })
      }

      setImages(detected)
    }

    const frameId = window.requestAnimationFrame(scan)
    return () => window.cancelAnimationFrame(frameId)
  }, [containerRef, currentIndex])

  return images
}
