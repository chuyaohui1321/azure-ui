import { useEffect, useRef, useCallback } from 'react'

interface UseIntersectionObserverOptions {
  root?: null | Element
  rootMargin?: string
  threshold?: number | number[]
}

export function useIntersectionObserver<T extends HTMLElement = HTMLElement>(
  onIntersect: (entry: IntersectionObserverEntry) => void,
  options: UseIntersectionObserverOptions = {}
) {
  const ref = useRef<T | null>(null)
  const callbackRef = useRef(onIntersect)

  useEffect(() => {
    callbackRef.current = onIntersect
  }, [onIntersect])

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      callbackRef.current(entry)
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
  }, [options])

  return ref
}
