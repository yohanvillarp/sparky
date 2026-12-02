import { Maximize2 } from 'lucide-react'
import type { ZoomImagePayload } from '@/entities/exposicion'

interface ZoomableFigureProps {
  src: string
  alt: string
  caption: string
  onZoom: (payload: ZoomImagePayload) => void
  maxHeightClass?: string
  className?: string
  tone?: 'light' | 'dark'
}

export function ZoomableFigure({
  src,
  alt,
  caption,
  onZoom,
  maxHeightClass = 'max-h-[510px]',
  className = '',
  tone = 'light',
}: ZoomableFigureProps) {
  const isDark = tone === 'dark'

  return (
    <figure
      className={`m-0 flex min-w-0 flex-col items-center justify-center gap-[7px] ${className}`}
    >
      <button
        type="button"
        onClick={() => onZoom({ src, alt, caption })}
        aria-label={`Ampliar: ${alt}`}
        className={`group relative flex min-h-0 w-full flex-1 cursor-pointer items-center justify-center rounded-[4px] border bg-white p-[5px] transition-all hover:shadow-md focus-visible:outline-2 ${
          isDark
            ? 'border-[#42616A] hover:border-[#74B8BC] focus-visible:outline-[#74B8BC]'
            : 'border-[#d6ddd6] hover:border-[#377a63] focus-visible:outline-[#377a63]'
        }`}
      >
        <img
          src={src}
          alt={alt}
          className={`block max-w-full object-contain ${maxHeightClass}`}
        />
        <span
          className={`pointer-events-none absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded px-2 py-1 text-[13px] font-medium text-[#f8f7f2] opacity-0 transition-opacity group-hover:opacity-100 ${
            isDark ? 'bg-[#102D38]/90' : 'bg-[#143d32]/85'
          }`}
        >
          <Maximize2 className="h-3.5 w-3.5" />
          Ampliar
        </span>
      </button>
      <figcaption
        className={`text-center text-[14px] ${
          isDark ? 'text-[#B9D4D5]' : 'text-[#52645a]'
        }`}
      >
        {caption}{' '}
        <button
          type="button"
          onClick={() => onZoom({ src, alt, caption })}
          className={`cursor-pointer whitespace-nowrap underline underline-offset-2 ${
            isDark
              ? 'text-[#74B8BC] hover:text-[#F5F4EF]'
              : 'text-[#2e7458] hover:text-[#163a30]'
          }`}
        >
          ↗ Ampliar
        </button>
      </figcaption>
    </figure>
  )
}
