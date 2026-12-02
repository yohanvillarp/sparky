interface SparkyMarkProps {
  className?: string
  monochrome?: boolean
}

/**
 * Marca geométrica de Sparky basada en desplazamiento y ensamblaje de planos:
 * una lámina base que se transforma y proyecta hacia un plano editorial activo.
 */
export function SparkyMark({
  className = 'h-7 w-7',
  monochrome = false,
}: SparkyMarkProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect
        x="4"
        y="9"
        width="14"
        height="18"
        className={`sparky-mark-frame-a ${
          monochrome ? 'fill-current opacity-40' : 'fill-paper'
        }`}
      />
      <path
        d="M12 5H27V19L20 26H12V5Z"
        className={`sparky-mark-frame-b ${
          monochrome ? 'fill-current' : 'fill-lime'
        }`}
      />
      <rect
        x="12"
        y="9"
        width="6"
        height="11"
        className={monochrome ? 'fill-carbon' : 'fill-carbon'}
      />
    </svg>
  )
}
