import {
  type ReactNode,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import { useParams } from 'react-router'
import type { SlideMeta, ZoomImagePayload } from '@/entities/exposicion'
import {
  RemotePairingModal,
  type RemoteCommandPayload,
  type RemoteViewportPayload,
  type RemoteViewportZoom,
  type ScreenEffectType,
  useViewerRemote,
} from '@/features/remote-control'
import { useAuthSession } from '@/shared/lib/useAuthSession'
import { SparkyLoader } from '@/shared/ui'
import {
  findFirstAvailableSlide,
  findLastAvailableSlide,
  findNearestAvailableSlide,
  findNextAvailableSlide,
  findPrevAvailableSlide,
  useBlockedSlides,
} from '../model/useBlockedSlides'
import { useDeckKeyboard } from '../model/useDeckKeyboard'
import { useSlideImages } from '../model/useSlideImages'
import { useSlideInteractives } from '../model/useSlideInteractives'
import {
  applyViewportUpdate,
  DEFAULT_VIEWPORT_ZOOM,
  stepViewportZoom,
  ZOOM_STEP,
} from '../model/viewportZoom'
import { DeckControls } from './DeckControls'
import { ImageZoomModal } from './ImageZoomModal'
import { NotesDrawer } from './NotesDrawer'
import { OverviewModal } from './OverviewModal'
import { PrintDeckSheet } from './PrintDeckSheet'
import { ScreenEffectOverlay } from './ScreenEffectOverlay'
import { SlideStage } from './SlideStage'

export interface SlideRenderContext {
  goToSlide: (index: number) => void
  onZoom: (payload: ZoomImagePayload) => void
}

interface PresentationDeckProps {
  slides: SlideMeta[]
  renderSlide: (index: number, ctx: SlideRenderContext) => ReactNode
  editorUrl?: string
}

function getInitialSlideFromHash(total: number): number {
  const match = window.location.hash.match(/^#s(\d+)$/)
  if (!match) return 0
  const parsed = Number(match[1]) - 1
  return Math.max(0, Math.min(total - 1, parsed))
}

function syncSlideHash(index: number): void {
  const targetHash = `#s${index + 1}`
  if (window.location.hash !== targetHash) {
    window.history.replaceState(null, '', targetHash)
  }
}

export function PresentationDeck({
  slides,
  renderSlide,
  editorUrl,
}: PresentationDeckProps) {
  const [currentIndex, setCurrentIndex] = useState(() =>
    getInitialSlideFromHash(slides.length),
  )
  const [notesOpen, setNotesOpen] = useState(false)
  const [overviewOpen, setOverviewOpen] = useState(false)
  const [remoteModalOpen, setRemoteModalOpen] = useState(false)
  const [screenEffect, setScreenEffect] = useState<ScreenEffectType>('none')
  const [zoomImage, setZoomImage] = useState<ZoomImagePayload | null>(null)
  const [viewportZoom, setViewportZoom] = useState<RemoteViewportZoom>(
    DEFAULT_VIEWPORT_ZOOM,
  )
  const { id: routePresentationId } = useParams<{ id: string }>()
  const presentationKey = routePresentationId ?? 'default'
  const {
    blockedSet,
    blockedCount,
    canBlock,
    toggleBlocked,
    clearBlocked,
  } = useBlockedSlides(presentationKey, slides.length)
  const blockedSetRef = useRef(blockedSet)

  const [isFullscreen, setIsFullscreen] = useState(false)
  const [controlsVisible, setControlsVisible] = useState(true)
  const [activityTick, setActivityTick] = useState(0)
  const [isPrintingPdf, setIsPrintingPdf] = useState(false)
  const [shareCopied, setShareCopied] = useState(false)
  const { authEnabled, role, logout } = useAuthSession()
  const isAdminOrOpen = !authEnabled || role === 'admin'

  const slideContentRef = useRef<HTMLDivElement>(null)
  const detectedImages = useSlideImages(slideContentRef, currentIndex)
  const detectedImagesRef = useRef(detectedImages)
  const { interactives: slideInteractives, triggerInteractive } =
    useSlideInteractives(slideContentRef, currentIndex)
  const triggerInteractiveRef = useRef(triggerInteractive)

  useEffect(() => {
    detectedImagesRef.current = detectedImages
    triggerInteractiveRef.current = triggerInteractive
    blockedSetRef.current = blockedSet
  }, [blockedSet, detectedImages, triggerInteractive])

  const remoteSlideImages = useMemo(
    () => detectedImages.map(({ id, label }) => ({ id, label })),
    [detectedImages],
  )

  const activeZoomImageId = useMemo(() => {
    if (!zoomImage) return null
    const match = detectedImages.find((img) => img.src === zoomImage.src)
    return match ? match.id : 'custom'
  }, [detectedImages, zoomImage])

  const revealControls = useCallback(() => {
    setControlsVisible(true)
    setActivityTick((t) => t + 1)
  }, [])

  const goToSlide = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(slides.length - 1, index))
      setCurrentIndex(clamped)
      setZoomImage(null)
      setViewportZoom(DEFAULT_VIEWPORT_ZOOM)
      syncSlideHash(clamped)
      revealControls()
    },
    [revealControls, slides.length],
  )

  const goNext = useCallback(() => {
    const next = findNextAvailableSlide(currentIndex, slides.length, blockedSet)
    if (next !== null) {
      goToSlide(next)
    }
  }, [blockedSet, currentIndex, goToSlide, slides.length])

  const goPrev = useCallback(() => {
    const prev = findPrevAvailableSlide(currentIndex, blockedSet)
    if (prev !== null) {
      goToSlide(prev)
    }
  }, [blockedSet, currentIndex, goToSlide])

  const goFirst = useCallback(() => {
    const first = findFirstAvailableSlide(slides.length, blockedSet)
    if (first !== null) {
      goToSlide(first)
    }
  }, [blockedSet, goToSlide, slides.length])

  const goLast = useCallback(() => {
    const last = findLastAvailableSlide(slides.length, blockedSet)
    if (last !== null) {
      goToSlide(last)
    }
  }, [blockedSet, goToSlide, slides.length])

  const handleToggleBlockedSlide = useCallback(
    (index: number) => {
      const willBeBlocked = !blockedSet.has(index)
      if (willBeBlocked && !canBlock(index)) return
      toggleBlocked(index)

      if (willBeBlocked && index === currentIndex) {
        const nextBlocked = new Set(blockedSet)
        nextBlocked.add(index)
        const fallback = findNearestAvailableSlide(
          index,
          slides.length,
          nextBlocked,
        )
        if (fallback !== null) {
          goToSlide(fallback)
        }
      }
    },
    [blockedSet, canBlock, currentIndex, goToSlide, slides.length, toggleBlocked],
  )

  const hasPrev = useMemo(
    () => findPrevAvailableSlide(currentIndex, blockedSet) !== null,
    [blockedSet, currentIndex],
  )

  const hasNext = useMemo(
    () => findNextAvailableSlide(currentIndex, slides.length, blockedSet) !== null,
    [blockedSet, currentIndex, slides.length],
  )

  const handleViewportUpdate = useCallback((payload: RemoteViewportPayload) => {
    setViewportZoom((prev) => applyViewportUpdate(prev, payload))
  }, [])

  const handleRemoteCommand = useCallback(
    (command: RemoteCommandPayload) => {
      if (command.type === 'next') {
        setZoomImage(null)
        setViewportZoom(DEFAULT_VIEWPORT_ZOOM)
        setCurrentIndex((prev) => {
          const next = findNextAvailableSlide(
            prev,
            slides.length,
            blockedSetRef.current,
          )
          if (next === null) return prev
          syncSlideHash(next)
          return next
        })
      } else if (command.type === 'prev') {
        setZoomImage(null)
        setViewportZoom(DEFAULT_VIEWPORT_ZOOM)
        setCurrentIndex((prev) => {
          const next = findPrevAvailableSlide(prev, blockedSetRef.current)
          if (next === null) return prev
          syncSlideHash(next)
          return next
        })
      } else if (command.type === 'toggle-blackout') {
        setScreenEffect((prev) => (prev === 'blackout' ? 'none' : 'blackout'))
      } else if (command.type === 'set-screen-effect' && command.effect) {
        setScreenEffect(command.effect)
      } else if (command.type === 'zoom-image' && command.imageId) {
        const target = detectedImagesRef.current.find(
          (img) => img.id === command.imageId,
        )
        if (!target) return
        setScreenEffect('none')
        setZoomImage((prev) =>
          prev?.src === target.src
            ? null
            : {
                src: target.src,
                alt: target.alt,
                ...(target.caption ? { caption: target.caption } : {}),
              },
        )
      } else if (command.type === 'close-zoom') {
        setZoomImage(null)
      } else if (command.type === 'zoom-in') {
        setScreenEffect('none')
        setZoomImage(null)
        setViewportZoom((prev) => stepViewportZoom(prev, ZOOM_STEP))
      } else if (command.type === 'zoom-out') {
        setViewportZoom((prev) => stepViewportZoom(prev, -ZOOM_STEP))
      } else if (command.type === 'zoom-reset') {
        setViewportZoom(DEFAULT_VIEWPORT_ZOOM)
      } else if (command.type === 'trigger-interactive' && command.targetId) {
        setScreenEffect('none')
        triggerInteractiveRef.current(command.targetId)
      }
    },
    [slides.length],
  )

  const remote = useViewerRemote({
    slides,
    currentIndex,
    screenEffect,
    slideImages: remoteSlideImages,
    slideInteractives,
    activeZoomImageId,
    viewportZoom,
    onCommand: handleRemoteCommand,
    onViewportUpdate: handleViewportUpdate,
  })

  const toggleRemoteModal = useCallback(() => {
    const next = !remoteModalOpen
    setRemoteModalOpen(next)
    if (next) {
      remote.startSession()
    }
    revealControls()
  }, [remote, remoteModalOpen, revealControls])

  const handleExportPdf = useCallback(() => {
    setIsPrintingPdf(true)
  }, [])

  useEffect(() => {
    if (!isPrintingPdf) return
    const onAfterPrint = () => {
      setIsPrintingPdf(false)
    }
    window.addEventListener('afterprint', onAfterPrint)

    // Esperar dos frames para que todas las diapositivas e imágenes se pinten antes de abrir el diálogo PDF
    let raf2 = 0
    const raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => {
        window.print()
      })
    })

    return () => {
      window.cancelAnimationFrame(raf1)
      window.cancelAnimationFrame(raf2)
      window.removeEventListener('afterprint', onAfterPrint)
    }
  }, [isPrintingPdf])

  const handleShareLink = useCallback(async () => {
    const targetId = routePresentationId ?? 'auditoria-siga-ha'
    try {
      const res = await fetch(
        `/api/auth/share-link?presentationId=${encodeURIComponent(targetId)}`,
        { cache: 'no-store' },
      )
      const data = (await res.json()) as { path?: string }
      const shareUrl = data?.path
        ? `${window.location.origin}${data.path}`
        : window.location.href

      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareUrl)
      } else {
        const textarea = document.createElement('textarea')
        textarea.value = shareUrl
        textarea.setAttribute('readonly', '')
        textarea.style.position = 'fixed'
        textarea.style.opacity = '0'
        document.body.appendChild(textarea)
        textarea.select()
        document.execCommand('copy')
        document.body.removeChild(textarea)
      }
      setShareCopied(true)
      window.setTimeout(() => setShareCopied(false), 2200)
    } catch {
      // Fallback silencioso si no hay conexión
    }
  }, [routePresentationId])

  const toggleFullscreen = useCallback(async () => {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen()
      } else {
        await document.documentElement.requestFullscreen()
      }
    } catch {
      // Fallback silencioso si el navegador restringe fullscreen
    }
  }, [])

  useEffect(() => {
    if (notesOpen || overviewOpen || remoteModalOpen) return
    const timer = window.setTimeout(() => {
      setControlsVisible(false)
    }, 2600)
    return () => window.clearTimeout(timer)
  }, [activityTick, notesOpen, overviewOpen, remoteModalOpen])

  useEffect(() => {
    const onHashChange = () => {
      setCurrentIndex(getInitialSlideFromHash(slides.length))
    }
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement))
    }

    window.addEventListener('hashchange', onHashChange)
    document.addEventListener('fullscreenchange', onFullscreenChange)
    return () => {
      window.removeEventListener('hashchange', onHashChange)
      document.removeEventListener('fullscreenchange', onFullscreenChange)
    }
  }, [slides.length])

  const hasBlockingOverlay = Boolean(
    zoomImage || overviewOpen || remoteModalOpen,
  )

  useDeckKeyboard({
    hasBlockingOverlay,
    onPrev: goPrev,
    onNext: goNext,
    onFirst: goFirst,
    onLast: goLast,
    onToggleFullscreen: () => void toggleFullscreen(),
    onToggleNotes: () => {
      setNotesOpen((prev) => !prev)
      revealControls()
    },
    onToggleOverview: () => {
      setOverviewOpen((prev) => !prev)
      revealControls()
    },
    onToggleBlackout: () =>
      setScreenEffect((prev) => (prev === 'blackout' ? 'none' : 'blackout')),
    onEscape: () => {
      setZoomImage(null)
      setOverviewOpen(false)
      setNotesOpen(false)
      setRemoteModalOpen(false)
      setScreenEffect('none')
      setViewportZoom(DEFAULT_VIEWPORT_ZOOM)
    },
  })

  const activeSlide = slides[currentIndex]
  const showControls =
    controlsVisible || notesOpen || overviewOpen || remoteModalOpen

  return (
    <div
      onMouseMove={revealControls}
      className="fixed inset-0 overflow-hidden bg-carbon text-[#17312a] select-none print:static print:overflow-visible print:bg-white"
    >
      <SlideStage
        currentIndex={currentIndex}
        isFullscreen={isFullscreen}
        canNavigateBySideClick={
          isFullscreen &&
          !hasBlockingOverlay &&
          !notesOpen &&
          screenEffect === 'none' &&
          viewportZoom.scale <= 1
        }
        viewportZoom={viewportZoom}
        slideContentRef={slideContentRef}
        onPrev={goPrev}
        onNext={goNext}
        onRevealControls={revealControls}
      >
        {renderSlide(currentIndex, {
          goToSlide,
          onZoom: setZoomImage,
        })}
      </SlideStage>

      {screenEffect !== 'none' && (
        <ScreenEffectOverlay
          effect={screenEffect}
          slideTitle={activeSlide?.title}
          onRestore={() => setScreenEffect('none')}
        />
      )}

      <DeckControls
        currentIndex={currentIndex}
        totalSlides={slides.length}
        hasPrev={hasPrev}
        hasNext={hasNext}
        blockedCount={blockedCount}
        notesOpen={notesOpen}
        remoteModalOpen={remoteModalOpen}
        remoteConnected={remote.controllerConnected}
        remoteSessionActive={remote.hasActiveSession}
        isFullscreen={isFullscreen}
        visible={showControls}
        canNavigateToStudio={isAdminOrOpen}
        editorUrl={isAdminOrOpen ? editorUrl : undefined}
        shareCopied={shareCopied}
        onShareLink={isAdminOrOpen ? () => void handleShareLink() : undefined}
        onExportPdf={handleExportPdf}
        onLogout={authEnabled && role === 'group' ? () => void logout() : undefined}
        onPrev={goPrev}
        onNext={goNext}
        onToggleOverview={() => setOverviewOpen((prev) => !prev)}
        onToggleNotes={() => setNotesOpen((prev) => !prev)}
        onToggleRemote={toggleRemoteModal}
        onToggleFullscreen={() => void toggleFullscreen()}
        onReveal={revealControls}
      />

      {notesOpen && activeSlide && (
        <NotesDrawer slide={activeSlide} onClose={() => setNotesOpen(false)} />
      )}

      {overviewOpen && (
        <OverviewModal
          slides={slides}
          currentIndex={currentIndex}
          blockedSlides={blockedSet}
          canBlockSlide={canBlock}
          onSelect={goToSlide}
          onToggleBlock={handleToggleBlockedSlide}
          onClearBlocked={clearBlocked}
          onClose={() => setOverviewOpen(false)}
        />
      )}

      {remoteModalOpen && (
        <RemotePairingModal
          serverStatus={remote.serverStatus}
          errorMessage={remote.errorMessage}
          hasActiveSession={remote.hasActiveSession}
          controllerConnected={remote.controllerConnected}
          isPublicOrigin={remote.isPublicOrigin}
          interfaces={remote.interfaces}
          selectedIp={remote.selectedIp}
          remoteUrl={remote.remoteUrl}
          onSelectIp={remote.setSelectedIp}
          onRefreshNetwork={() => void remote.refreshNetwork()}
          onDisconnectController={remote.disconnectController}
          onEndSession={() => {
            remote.endSession()
            setRemoteModalOpen(false)
          }}
          onClose={() => setRemoteModalOpen(false)}
        />
      )}

      {zoomImage && (
        <ImageZoomModal image={zoomImage} onClose={() => setZoomImage(null)} />
      )}

      {isPrintingPdf && (
        <>
          <SparkyLoader
            variant="fullscreen"
            mood="loading"
            label="Preparando hojas A4…"
            detail="Maquetando todas las diapositivas para exportar a PDF."
          />
          <PrintDeckSheet slides={slides} renderSlide={renderSlide} />
        </>
      )}
    </div>
  )
}
