import { useState, useEffect, useRef, useCallback } from 'react'

interface ScrollPosition {
  x: number
  y: number
}

interface ScrollDirections {
  directionUp: boolean
  directionDown: boolean
  directionLeft: boolean
  directionRight: boolean
}

interface UseScrollReturn extends ScrollPosition, ScrollDirections {
  scrollTo: (x: number, y: number) => void
  scrollToTop: () => void
  scrollToBottom: () => void
}

export function useScroll(elementRef?: React.RefObject<HTMLElement>): UseScrollReturn {
  const [scrollPosition, setScrollPosition] = useState<ScrollPosition>({
    x: 0,
    y: 0
  })
  const [scrollDirections, setScrollDirections] = useState<ScrollDirections>({
    directionUp: false,
    directionDown: false,
    directionLeft: false,
    directionRight: false
  })
  const lastPositionRef = useRef<ScrollPosition>({ x: 0, y: 0 })

  const handleScroll = useCallback(() => {
    const element = elementRef?.current
    const scrollX = element ? element.scrollLeft : window.scrollX
    const scrollY = element ? element.scrollTop : window.scrollY

    const lastPosition = lastPositionRef.current

    setScrollDirections({
      directionUp: scrollY < lastPosition.y,
      directionDown: scrollY > lastPosition.y,
      directionLeft: scrollX < lastPosition.x,
      directionRight: scrollX > lastPosition.x
    })

    setScrollPosition({
      x: scrollX,
      y: scrollY
    })

    lastPositionRef.current = { x: scrollX, y: scrollY }
  }, [elementRef])

  const scrollTo = useCallback((x: number, y: number) => {
    if (elementRef?.current) {
      elementRef.current.scrollTo(x, y)
    } else {
      window.scrollTo(x, y)
    }
  }, [elementRef])

  const scrollToTop = useCallback(() => {
    scrollTo(0, 0)
  }, [scrollTo])

  const scrollToBottom = useCallback(() => {
    if (elementRef?.current) {
      scrollTo(0, elementRef.current.scrollHeight)
    } else {
      scrollTo(0, document.documentElement.scrollHeight)
    }
  }, [scrollTo, elementRef])

  useEffect(() => {
    const element = elementRef?.current

    if (element) {
      element.addEventListener('scroll', handleScroll, { passive: true })
    } else {
      window.addEventListener('scroll', handleScroll, { passive: true })
    }

    handleScroll()

    return () => {
      if (element) {
        element.removeEventListener('scroll', handleScroll)
      } else {
        window.removeEventListener('scroll', handleScroll)
      }
    }
  }, [handleScroll, elementRef])

  return {
    ...scrollPosition,
    ...scrollDirections,
    scrollTo,
    scrollToTop,
    scrollToBottom
  }
}
