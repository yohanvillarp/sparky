export type SparkyMascotMood =
  | 'idle'
  | 'loading'
  | 'connecting'
  | 'ready'
  | 'offline'

interface SparkyMascotProps {
  mood?: SparkyMascotMood
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const SIZE_CLASSES: Record<'sm' | 'md' | 'lg', string> = {
  sm: 'h-9 w-9',
  md: 'h-14 w-14',
  lg: 'h-20 w-20',
}

/**
 * Mascota geométrica de Sparky (Editorial Motion Studio).
 * Derivada de los planos desplazados de SparkyMark: lámina trasera en papel,
 * chasis biselado en grafito, visor en carbón y ojos/chispa en lime.
 */
export function SparkyMascot({
  mood = 'idle',
  size = 'md',
  className = '',
}: SparkyMascotProps) {
  const isBusy = mood === 'loading' || mood === 'connecting'
  const isOffline = mood === 'offline'

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      role="img"
      aria-label="Mascota Sparky"
      className={`${SIZE_CLASSES[size]} shrink-0 ${className}`}
    >
      {/* Antena / chispa superior */}
      <line
        x1="34"
        y1="15"
        x2="34"
        y2="9"
        className="stroke-outline"
        strokeWidth="2"
      />
      <rect
        x="31"
        y="4"
        width="6"
        height="6"
        className={`${
          isOffline
            ? 'fill-stone opacity-50'
            : isBusy
              ? 'sparky-mascot-signal fill-lime'
              : 'fill-lime'
        }`}
      />

      {/* Lámina editorial trasera desplazada */}
      <rect
        x="8"
        y="21"
        width="22"
        height="32"
        className={`${isBusy ? 'sparky-mascot-sheet' : ''} ${
          isOffline ? 'fill-stone/40' : 'fill-paper'
        }`}
      />

      {/* Cuerpo principal biselado (eco de SparkyMark) */}
      <path
        d="M18 15H54V43L44 53H18V15Z"
        className="fill-graphite stroke-outline"
        strokeWidth="2"
      />

      {/* Acento lateral lime en el corte biselado */}
      <path
        d="M54 43L44 53H49L54 48V43Z"
        className={isOffline ? 'fill-stone/50' : 'fill-lime'}
      />

      {/* Visor facial en carbón */}
      <rect
        x="23"
        y="22"
        width="26"
        height="16"
        rx="1"
        className="fill-carbon"
      />

      {/* Ojos expresivos según estado */}
      <g className={mood === 'loading' ? 'sparky-mascot-scan' : ''}>
        {isOffline ? (
          <>
            <rect x="28" y="29" width="6" height="2" className="fill-stone" />
            <rect x="38" y="29" width="6" height="2" className="fill-stone" />
          </>
        ) : mood === 'ready' ? (
          <>
            <path
              d="M28 31L31 28L34 31"
              className="stroke-lime"
              strokeWidth="2.2"
              strokeLinecap="square"
            />
            <path
              d="M38 31L41 28L44 31"
              className="stroke-lime"
              strokeWidth="2.2"
              strokeLinecap="square"
            />
          </>
        ) : (
          <>
            <rect
              x="29"
              y="27"
              width="4.5"
              height="6"
              className="sparky-mascot-eye fill-lime"
            />
            <rect
              x="38.5"
              y="27"
              width="4.5"
              height="6"
              className="sparky-mascot-eye fill-lime"
            />
          </>
        )}
      </g>

      {/* Base / pie minimalista de lectura */}
      <rect
        x="24"
        y="44"
        width="14"
        height="2.5"
        className={isOffline ? 'fill-stone/40' : 'fill-paper/75'}
      />
      <rect x="24" y="55" width="7" height="3" className="fill-outline" />
      <rect x="37" y="55" width="7" height="3" className="fill-outline" />
    </svg>
  )
}
