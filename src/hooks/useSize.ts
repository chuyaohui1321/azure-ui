import { useState, useEffect, useRef, useCallback } from 'react'

interface Size {
  width: number
  height: number
}

export function useSize(elementRef?: React.RefObject<HTMLElement>): Size {
  const [size, setSize] = useState<Size>({
    width: 0,
    height: 0
  })
  const resizeObserverRef = useRef<ResizeObserver | null>(null)

  const updateSize = useCallback(() => {
    const element = elementRef?.current
    if (element) {
      setSize({
        width: element.offsetWidth,
        height: element.offsetHeight
      })
    } else {
      setSize({
        width: window.innerWidth,
        height: window.innerHeight
      })
    }
  }, [elementRef])

  useEffect(() => {
    updateSize()

    if (elementRef?.current) {
      resizeObserverRef.current = new ResizeObserver(() => {
        updateSize()
      })
      resizeObserverRef.current.observe(elementRef.current)
    } else {
      window.addEventListener('resize', updateSize)
      window.addEventListener('orientationchange', updateSize)
    }

    return () => {
      if (resizeObserverRef.current) {
        resizeObserverRef.current.disconnect()
      }
      window.removeEventListener('resize', updateSize)
      window.removeEventListener('orientationchange', updateSize)
    }
  }, [updateSize, elementRef])

  return size
}
