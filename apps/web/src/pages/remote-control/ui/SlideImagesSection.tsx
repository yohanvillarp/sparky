import { Maximize2, Minimize2 } from 'lucide-react'
import type { RemoteSlideImage } from '@/features/remote-control'

interface SlideImagesSectionProps {
  images: RemoteSlideImage[]
  activeZoomImageId: string | null
  disabled: boolean
  onZoomImage: (imageId: string) => void
  onCloseZoom: () => void
}

export function SlideImagesSection({
  images,
  activeZoomImageId,
  disabled,
  onZoomImage,
  onCloseZoom,
}: SlideImagesSectionProps) {
  const isCustomZoom =
    activeZoomImageId !== null &&
    !images.some((img) => img.id === activeZoomImageId)

  if (images.length === 0 && !isCustomZoom) return null

  return (
    <div
      aria-label="Imágenes ampliables de la diapositiva"
      className="flex flex-col gap-2"
    >
      {images.length > 0 && (
        <div
          className={
            images.length === 2
              ? 'grid grid-cols-2 gap-2'
              : 'flex flex-col gap-2'
          }
        >
          {images.map((img) => {
            const isMaximized = activeZoomImageId === img.id
            return (
              <button
                key={img.id}
                type="button"
                disabled={disabled}
                aria-pressed={isMaximized}
                onClick={() =>
                  isMaximized ? onCloseZoom() : onZoomImage(img.id)
                }
                className={`flex min-h-[50px] w-full cursor-pointer items-center justify-between gap-2 rounded-xs border px-3 py-2 text-left text-xs font-medium transition-transform duration-75 touch-manipulation active:scale-[0.985] disabled:cursor-not-allowed disabled:opacity-35 disabled:active:scale-100 ${
                  isMaximized
                    ? 'border-lime bg-carbon text-lime'
                    : 'border-outline bg-graphite text-paper active:bg-graphite-hover'
                }`}
              >
                <span className="min-w-0 flex-1 truncate">{img.label}</span>
                {isMaximized ? (
                  <Minimize2 className="h-4 w-4 shrink-0 text-lime" />
                ) : (
                  <Maximize2 className="h-4 w-4 shrink-0 text-stone" />
                )}
              </button>
            )
          })}
        </div>
      )}

      {isCustomZoom && (
        <button
          type="button"
          disabled={disabled}
          onClick={onCloseZoom}
          className="flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-xs border border-lime bg-carbon px-3 py-2 text-xs font-semibold text-lime transition-transform duration-75 touch-manipulation active:scale-[0.985] disabled:cursor-not-allowed disabled:opacity-35"
        >
          <Minimize2 className="h-4 w-4 shrink-0" />
          <span>Minimizar imagen</span>
        </button>
      )}
    </div>
  )
}
