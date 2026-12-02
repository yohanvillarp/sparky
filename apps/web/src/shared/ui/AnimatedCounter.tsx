import { useEffect, useState } from 'react'

interface AnimatedCounterProps {
  value: number
  durationMs?: number
  suffix?: string
}

function getPrefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

export function AnimatedCounter({
  value,
  durationMs = 550,
  suffix = '',
}: AnimatedCounterProps) {
  const [display, setDisplay] = useState(() =>
    getPrefersReducedMotion() ? value : 0,
  )

  useEffect(() => {
    if (getPrefersReducedMotion()) return

    let rafId = 0
    const start = performance.now()

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / durationMs)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(Math.round(value * eased))
      if (progress < 1) {
        rafId = requestAnimationFrame(tick)
      }
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [durationMs, value])

  return (
    <>
      {display}
      {suffix}
    </>
  )
}
