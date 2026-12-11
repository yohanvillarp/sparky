import {
  type ReactNode,
  useEffect,
  useLayoutEffect,
  useRef,
} from 'react'
import { createPortal } from 'react-dom'

export interface ContextMenuItem {
  type?: 'item'
  id: string
  label: string
  icon?: ReactNode
  shortcut?: string
  tone?: 'default' | 'accent' | 'danger'
  disabled?: boolean
  onSelect: () => void
}

export interface ContextMenuSeparator {
  type: 'separator'
  id: string
}

export type ContextMenuEntry = ContextMenuItem | ContextMenuSeparator

export interface ContextMenuPosition {
  x: number
  y: number
}

interface ContextMenuProps {
  position: ContextMenuPosition | null
  entries: ContextMenuEntry[]
  header?: string
  ariaLabel?: string
  onClose: () => void
}

const VIEWPORT_PADDING = 8

export function ContextMenu({
  position,
  entries,
  header,
  ariaLabel = 'Menú contextual',
  onClose,
}: ContextMenuProps) {
  const menuRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    if (!position) return
    const el = menuRef.current
    if (!el) return

    const rect = el.getBoundingClientRect()
    const maxX = Math.max(
      VIEWPORT_PADDING,
      window.innerWidth - rect.width - VIEWPORT_PADDING,
    )
    const maxY = Math.max(
      VIEWPORT_PADDING,
      window.innerHeight - rect.height - VIEWPORT_PADDING,
    )

    const clampedX = Math.min(Math.max(VIEWPORT_PADDING, position.x), maxX)
    const clampedY = Math.min(Math.max(VIEWPORT_PADDING, position.y), maxY)
    el.style.left = `${clampedX}px`
    el.style.top = `${clampedY}px`
  }, [position, entries.length])

  useEffect(() => {
    if (!position) return

    const handlePointerDown = (e: PointerEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        onClose()
      }
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        e.stopPropagation()
        onClose()
        return
      }

      if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return
      const menu = menuRef.current
      if (!menu) return

      const items = Array.from(
        menu.querySelectorAll<HTMLButtonElement>(
          'button[role="menuitem"]:not([disabled])',
        ),
      )
      if (items.length === 0) return

      e.preventDefault()
      const currentIdx = items.indexOf(
        document.activeElement as HTMLButtonElement,
      )
      const delta = e.key === 'ArrowDown' ? 1 : -1
      const nextIdx =
        currentIdx === -1
          ? delta > 0
            ? 0
            : items.length - 1
          : (currentIdx + delta + items.length) % items.length
      items[nextIdx]?.focus()
    }

    const handleViewportChange = () => {
      onClose()
    }

    window.addEventListener('pointerdown', handlePointerDown, true)
    window.addEventListener('keydown', handleKeyDown, true)
    window.addEventListener('resize', handleViewportChange)
    window.addEventListener('scroll', handleViewportChange, true)

    return () => {
      window.removeEventListener('pointerdown', handlePointerDown, true)
      window.removeEventListener('keydown', handleKeyDown, true)
      window.removeEventListener('resize', handleViewportChange)
      window.removeEventListener('scroll', handleViewportChange, true)
    }
  }, [onClose, position])

  if (!position) return null

  return createPortal(
    <div
      ref={menuRef}
      role="menu"
      aria-label={ariaLabel}
      onContextMenu={(e) => e.preventDefault()}
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
      }}
      className="fixed z-60 min-w-[228px] max-w-[280px] rounded-xs border border-outline bg-carbon p-1 text-paper shadow-2xl"
    >
      {header && (
        <div className="mb-1 truncate border-b border-outline px-2.5 py-1.5 font-mono text-[11px] text-stone">
          {header}
        </div>
      )}

      {entries.map((entry) => {
        if (entry.type === 'separator') {
          return (
            <div
              key={entry.id}
              role="separator"
              className="my-1 h-px bg-outline"
            />
          )
        }

        const toneClasses =
          entry.tone === 'accent'
            ? 'text-lime hover:bg-graphite focus-visible:bg-graphite'
            : entry.tone === 'danger'
              ? 'text-rose-300 hover:bg-graphite focus-visible:bg-graphite'
              : 'text-paper hover:bg-graphite focus-visible:bg-graphite'

        return (
          <button
            key={entry.id}
            type="button"
            role="menuitem"
            disabled={entry.disabled}
            onClick={() => {
              if (entry.disabled) return
              entry.onSelect()
              onClose()
            }}
            className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-xs px-2.5 py-2 text-left text-xs font-medium transition-colors outline-none disabled:cursor-not-allowed disabled:opacity-40 ${toneClasses}`}
          >
            <span className="flex min-w-0 items-center gap-2">
              {entry.icon && (
                <span className="shrink-0 opacity-85">{entry.icon}</span>
              )}
              <span className="truncate">{entry.label}</span>
            </span>
            {entry.shortcut && (
              <span className="shrink-0 font-mono text-[10px] text-stone">
                {entry.shortcut}
              </span>
            )}
          </button>
        )
      })}
    </div>,
    document.body,
  )
}
