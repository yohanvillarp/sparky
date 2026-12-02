import type { ScreenEffectType } from '@/features/remote-control'

interface ScreenEffectOverlayProps {
  effect: Exclude<ScreenEffectType, 'none'>
  slideTitle?: string
  onRestore: () => void
}

export function ScreenEffectOverlay({
  effect,
  slideTitle,
  onRestore,
}: ScreenEffectOverlayProps) {
  const labelByEffect: Record<Exclude<ScreenEffectType, 'none'>, string> = {
    blackout: 'Pantalla oscurecida. Haz clic para restaurar.',
    whiteout: 'Pantalla en blanco. Haz clic para restaurar.',
    dim: 'Pantalla atenuada. Haz clic para restaurar.',
    qa: 'Modo ronda de preguntas. Haz clic para restaurar.',
  }

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={labelByEffect[effect]}
      onClick={onRestore}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onRestore()
        }
      }}
      className={`fixed inset-0 z-14 cursor-pointer print:hidden ${
        effect === 'blackout'
          ? 'bg-carbon'
          : effect === 'whiteout'
            ? 'bg-pure-paper'
            : effect === 'dim'
              ? 'bg-carbon/80'
              : 'flex items-center justify-center bg-carbon px-8'
      }`}
    >
      {effect === 'qa' && (
        <div className="max-w-2xl text-center text-paper">
          <div className="mx-auto mb-6 h-1 w-14 bg-lime" />
          <p className="font-mono text-xs tracking-widest text-lime uppercase">
            Espacio de diálogo
          </p>
          <h2 className="studio-heading mt-3 mb-0 text-4xl font-bold tracking-tight text-paper sm:text-5xl">
            Ronda de preguntas
          </h2>
          {slideTitle && (
            <p className="mt-4 text-base text-stone">{slideTitle}</p>
          )}
        </div>
      )}
    </div>
  )
}
