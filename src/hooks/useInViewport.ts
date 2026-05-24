import { useState, useEffect, useRef, useCallback } from 'react'

interface UseInViewportOptions {
  root?: null
  rootMargin?: string
  threshold?: number | number[]
}

export function useInViewport<T extends HTMLElement = HTMLElement>(
  options: UseInViewportOptions = {}
): [React.MutableRefObject<T | null>, boolean] {
  const ref = useRef<T | null>(null)
  const [isInViewport, setIsInViewport] = useState(false)

  const callbackRef = useCallback((intersectionEntry: IntersectionObserverEntry) => {
    setIsInViewport(intersectionEntry.isIntersecting)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      callbackRef(entry)
    }, options)

    const currentRef = ref.current
    if (currentRef) {
      observer.observe(currentRef)
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef)
      }
    }
  }, [options, callbackRef])

  return [ref, isInViewport]
}
