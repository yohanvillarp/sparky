import { X } from 'lucide-react'
import type { SlideMeta } from '@/entities/exposicion'

interface NotesDrawerProps {
  slide: SlideMeta
  onClose: () => void
}

export function NotesDrawer({ slide, onClose }: NotesDrawerProps) {
  return (
    <aside
      aria-label="Notas del expositor"
      className="fixed right-5 bottom-[76px] z-30 w-[min(420px,90vw)] rounded-xs border border-outline bg-carbon p-5 text-paper shadow-2xl print:hidden"
    >
      <div className="mb-2.5 flex items-start justify-between gap-3 border-b border-outline pb-2.5">
        <div>
          <span className="block font-mono text-[11px] text-lime">
            Diapositiva {slide.id} · {slide.section}
          </span>
          <b className="studio-heading text-sm font-semibold text-paper">
            {slide.title}
          </b>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar notas"
          className="cursor-pointer rounded-xs p-1 text-stone transition-colors hover:bg-graphite hover:text-paper"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
      <p className="m-0 text-sm leading-relaxed text-paper/90">{slide.notes}</p>
    </aside>
  )
}
