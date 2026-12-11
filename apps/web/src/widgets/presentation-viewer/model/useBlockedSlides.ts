import { useCallback, useEffect, useMemo, useState } from 'react'

function getStorageKey(presentationKey: string): string {
  return `sparky:blocked-slides:${presentationKey}`
}

function readStoredBlocked(
  presentationKey: string,
  totalSlides: number,
): number[] {
  if (typeof window === 'undefined' || totalSlides <= 1) return []
  try {
    const raw = window.localStorage.getItem(getStorageKey(presentationKey))
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []

    const valid = Array.from(
      new Set(
        parsed.filter(
          (n): n is number =>
            typeof n === 'number' &&
            Number.isInteger(n) &&
            n >= 0 &&
            n < totalSlides,
        ),
      ),
    ).sort((a, b) => a - b)

    // Nunca permitir que queden todas las diapositivas bloqueadas
    if (valid.length >= totalSlides) return []
    return valid
  } catch {
    return []
  }
}

function writeStoredBlocked(presentationKey: string, indices: number[]): void {
  if (typeof window === 'undefined') return
  try {
    const key = getStorageKey(presentationKey)
    if (indices.length === 0) {
      window.localStorage.removeItem(key)
    } else {
      window.localStorage.setItem(key, JSON.stringify(indices))
    }
  } catch {
    // Fallback silencioso si localStorage no está disponible
  }
}

export function findNextAvailableSlide(
  fromIndex: number,
  totalSlides: number,
  blocked: ReadonlySet<number>,
): number | null {
  for (let i = fromIndex + 1; i < totalSlides; i += 1) {
    if (!blocked.has(i)) return i
  }
  return null
}

export function findPrevAvailableSlide(
  fromIndex: number,
  blocked: ReadonlySet<number>,
): number | null {
  for (let i = fromIndex - 1; i >= 0; i -= 1) {
    if (!blocked.has(i)) return i
  }
  return null
}

export function findFirstAvailableSlide(
  totalSlides: number,
  blocked: ReadonlySet<number>,
): number | null {
  for (let i = 0; i < totalSlides; i += 1) {
    if (!blocked.has(i)) return i
  }
  return null
}

export function findLastAvailableSlide(
  totalSlides: number,
  blocked: ReadonlySet<number>,
): number | null {
  for (let i = totalSlides - 1; i >= 0; i -= 1) {
    if (!blocked.has(i)) return i
  }
  return null
}

export function findNearestAvailableSlide(
  fromIndex: number,
  totalSlides: number,
  blocked: ReadonlySet<number>,
): number | null {
  if (fromIndex >= 0 && fromIndex < totalSlides && !blocked.has(fromIndex)) {
    return fromIndex
  }
  const next = findNextAvailableSlide(fromIndex, totalSlides, blocked)
  if (next !== null) return next
  return findPrevAvailableSlide(fromIndex, blocked)
}

export interface UseBlockedSlidesResult {
  blockedSet: ReadonlySet<number>
  blockedCount: number
  isBlocked: (index: number) => boolean
  canBlock: (index: number) => boolean
  toggleBlocked: (index: number) => void
  clearBlocked: () => void
}

export function useBlockedSlides(
  presentationKey: string,
  totalSlides: number,
): UseBlockedSlidesResult {
  const [blockedList, setBlockedList] = useState<number[]>(() =>
    readStoredBlocked(presentationKey, totalSlides),
  )

  useEffect(() => {
    writeStoredBlocked(presentationKey, blockedList)
  }, [blockedList, presentationKey])

  const blockedSet = useMemo(() => new Set(blockedList), [blockedList])

  const isBlocked = useCallback(
    (index: number) => blockedSet.has(index),
    [blockedSet],
  )

  const canBlock = useCallback(
    (index: number) => {
      if (index < 0 || index >= totalSlides) return false
      if (blockedSet.has(index)) return true
      return totalSlides - blockedSet.size > 1
    },
    [blockedSet, totalSlides],
  )

  const toggleBlocked = useCallback(
    (index: number): void => {
      if (index < 0 || index >= totalSlides) return
      setBlockedList((prev) => {
        if (prev.includes(index)) {
          return prev.filter((item) => item !== index)
        }
        if (totalSlides - prev.length <= 1) {
          return prev
        }
        return [...prev, index].sort((a, b) => a - b)
      })
    },
    [totalSlides],
  )

  const clearBlocked = useCallback(() => {
    setBlockedList([])
  }, [])

  return {
    blockedSet,
    blockedCount: blockedList.length,
    isBlocked,
    canBlock,
    toggleBlocked,
    clearBlocked,
  }
}
