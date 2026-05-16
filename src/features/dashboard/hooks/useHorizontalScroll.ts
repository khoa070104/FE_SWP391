import { useCallback, useRef, useState } from 'react'

export function useHorizontalScroll() {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [canScrollPrev, setCanScrollPrev] = useState(false)
  const [canScrollNext, setCanScrollNext] = useState(false)

  const updateScrollState = useCallback(() => {
    const el = scrollRef.current
    if (!el) return
    setCanScrollPrev(el.scrollLeft > 0)
    setCanScrollNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 1)
  }, [])

  const scrollBy = useCallback((direction: 'prev' | 'next') => {
    const el = scrollRef.current
    if (!el) return
    const amount = el.clientWidth * 0.8
    el.scrollBy({
      left: direction === 'next' ? amount : -amount,
      behavior: 'smooth',
    })
  }, [])

  return {
    scrollRef,
    canScrollPrev,
    canScrollNext,
    updateScrollState,
    scrollPrev: () => scrollBy('prev'),
    scrollNext: () => scrollBy('next'),
  }
}
