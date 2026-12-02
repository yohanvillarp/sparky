import { type MouseEvent, type ReactNode, type RefObject, useRef } from 'react'
import type { RemoteViewportZoom } from '@/features/remote-control'
import {
  SLIDE_BASE_HEIGHT,
  SLIDE_BASE_WIDTH,
  useDeckScale,
} from '../model/useDeckScale'

const INTERACTIVE_SELECTOR =
  'button, a, input, textarea, select, [role="button"], [data-no-side-nav]'
const SWIPE_THRESHOLD_PX = 70
const LEFT_SIDE_RATIO = 0.3
const RIGHT_SIDE_RATIO = 0.7

interface SlideStageProps {
  currentIndex: number
  isFullscreen: boolean
  canNavigateBySideClick: boolean
  viewportZoom: RemoteViewportZoom
  slideContentRef?: RefObject<HTMLDivElement | null>
  onPrev: () => void
  onNext: () => void
  onRevealControls: () => void
  children: ReactNode
}

export function SlideStage({
  currentIndex,
  isFullscreen,
  canNavigateBySideClick,
  viewportZoom,
  slideContentRef,
  onPrev,
  onNext,
  onRevealControls,
  children,
}: SlideStageProps) {
  const viewportRef = useRef<HTMLElement>(null)
  const touchStartX = useRef<number | null>(null)
  const { scale, stageWidth, stageHeight } = useDeckScale(
    viewportRef,
    isFullscreen,
  )

  const handleStageClick = (e: MouseEvent<HTMLElement>) => {
    if (!canNavigateBySideClick) return
    if (e.button !== 0) return

    const target = e.target as HTMLElement | null
    if (target?.closest(INTERACTIVE_SELECTOR)) return

    const rect = e.currentTarget.getBoundingClientRect()
    if (rect.width <= 0) return

    const ratioX = (e.clientX - rect.left) / rect.width
    if (ratioX <= LEFT_SIDE_RATIO) {
      onPrev()
    } else if (ratioX >= RIGHT_SIDE_RATIO) {
      onNext()
    }
  }

  return (
    <main
      ref={viewportRef}
      onClick={handleStageClick}
      onTouchStart={(e) => {
        touchStartX.current = e.changedTouches[0]?.clientX ?? null
        onRevealControls()
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return
        const dx = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current
        if (Math.abs(dx) > SWIPE_THRESHOLD_PX) {
          if (dx < 0) onNext()
          else onPrev()
        }
        touchStartX.current = null
      }}
      className={`fixed inset-0 flex items-center justify-center overflow-hidden print:static print:block print:p-0 ${
        isFullscreen ? 'p-0' : 'p-2 sm:p-4'
      }`}
    >
      {/* Contenedor con dimensiones reales escaladas para centrar sin desbordamiento en cualquier pantalla */}
      <div
        style={{ width: `${stageWidth}px`, height: `${stageHeight}px` }}
        className="relative shrink-0 overflow-hidden shadow-[0_18px_60px_rgba(0,0,0,0.45)] print:h-auto! print:w-full! print:overflow-visible print:shadow-none"
      >
        <div
          style={{
            width: `${SLIDE_BASE_WIDTH}px`,
            height: `${SLIDE_BASE_HEIGHT}px`,
            transform: `scale(${scale})`,
          }}
          className="absolute top-0 left-0 origin-top-left bg-[#f8f7f2] print:static print:transform-none!"
        >
          <div
            key={currentIndex}
            ref={slideContentRef}
            style={{
              transform:
                viewportZoom.scale > 1
                  ? `translate3d(${viewportZoom.x}px, ${viewportZoom.y}px, 0) scale(${viewportZoom.scale})`
                  : undefined,
            }}
            className="h-full w-full origin-center transition-transform duration-75 ease-out will-change-transform print:transform-none!"
          >
            {children}
          </div>
        </div>
      </div>
    </main>
  )
}
