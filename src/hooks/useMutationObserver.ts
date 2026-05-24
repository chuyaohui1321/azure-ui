import { useEffect, useRef, useCallback } from 'react'

export function useMutationObserver<T extends HTMLElement = HTMLElement>(
  callback: MutationCallback,
  options: MutationObserverInit = { subtree: true, childList: true, attributes: true }
) {
  const ref = useRef<T | null>(null)
  const callbackRef = useRef(callback)

  useEffect(() => {
    callbackRef.current = callback
  }, [callback])

  useEffect(() => {
    const observer = new MutationObserver((mutations, observer) => {
      callbackRef.current(mutations, observer)
    })

    const currentRef = ref.current
    if (currentRef) {
      observer.observe(currentRef, options)
    }

    return () => {
      if (currentRef) {
        observer.disconnect()
      }
    }
  }, [options])

  return ref
}
