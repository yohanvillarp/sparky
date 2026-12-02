import { SparkyMascot, type SparkyMascotMood } from './SparkyMascot'

interface SparkyLoaderProps {
  label?: string
  detail?: string
  mood?: SparkyMascotMood
  variant?: 'fullscreen' | 'panel' | 'inline'
  className?: string
}

export function SparkyLoader({
  label = 'Cargando…',
  detail,
  mood = 'loading',
  variant = 'panel',
  className = '',
}: SparkyLoaderProps) {
  if (variant === 'inline') {
    return (
      <div
        role="status"
        aria-live="polite"
        className={`inline-flex items-center gap-3 rounded-xs border border-outline bg-graphite px-3.5 py-2 text-paper ${className}`}
      >
        <SparkyMascot mood={mood} size="sm" />
        <div className="min-w-0">
          <span className="block text-xs font-medium text-paper">{label}</span>
          {detail && (
            <span className="block text-[11px] text-stone">{detail}</span>
          )}
        </div>
      </div>
    )
  }

  if (variant === 'fullscreen') {
    return (
      <div
        role="status"
        aria-live="polite"
        className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-carbon/94 px-6 text-center text-paper print:hidden ${className}`}
      >
        <div className="flex w-full max-w-xs flex-col items-center rounded-xs border border-outline bg-graphite p-6">
          <SparkyMascot mood={mood} size="lg" />
          <p className="studio-heading mt-4 mb-1 text-base font-semibold text-paper">
            {label}
          </p>
          {detail && (
            <p className="m-0 text-xs leading-relaxed text-stone">{detail}</p>
          )}
          <div className="mt-4 h-[3px] w-full overflow-hidden bg-outline">
            <div className="sparky-loader-bar h-full w-2/5 bg-lime" />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex flex-col items-center justify-center rounded-xs border border-outline bg-carbon p-5 text-center text-paper ${className}`}
    >
      <SparkyMascot mood={mood} size="md" />
      <span className="studio-heading mt-3 text-xs font-semibold text-paper">
        {label}
      </span>
      {detail && (
        <span className="mt-1 text-[11px] leading-relaxed text-stone">
          {detail}
        </span>
      )}
      <div className="mt-3 h-[2px] w-32 overflow-hidden bg-outline">
        <div className="sparky-loader-bar h-full w-2/5 bg-lime" />
      </div>
    </div>
  )
}
