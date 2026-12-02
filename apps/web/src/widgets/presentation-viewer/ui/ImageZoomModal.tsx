import { X } from 'lucide-react'
import type { ZoomImagePayload } from '@/entities/exposicion'

interface ImageZoomModalProps {
  image: ZoomImagePayload
  onClose: () => void
}

export function ImageZoomModal({ image, onClose }: ImageZoomModalProps) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={image.alt}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-carbon/94 p-6"
    >
      <div className="relative max-h-[92vh] max-w-[95vw] overflow-auto rounded-xs border border-outline bg-pure-paper p-5 text-carbon shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar vista ampliada"
          className="absolute top-3 right-3 z-10 inline-flex cursor-pointer items-center justify-center rounded-xs bg-carbon p-2 text-paper transition-colors hover:bg-graphite"
        >
          <X className="h-4 w-4" />
        </button>
        <img
          src={image.src}
          alt={image.alt}
          className="block max-h-[80vh] max-w-[85vw] object-contain"
        />
        {image.caption && (
          <p className="mt-3 text-center text-sm font-medium text-paper-muted">
            {image.caption}
          </p>
        )}
      </div>
    </div>
  )
}
