import { useEffect, useRef, useCallback } from 'react'

export function useClickAway<T extends HTMLElement = HTMLElement>(
  onClickAway: (event: MouseEvent | TouchEvent) => void,
  events: Array<'mousedown' | 'mouseup' | 'touchstart' | 'touchend'> = ['mousedown', 'touchstart']
) {
  const ref = useRef<T>(null)

  const callbackRef = useRef(onClickAway)
  useEffect(() => {
    callbackRef.current = onClickAway
  }, [onClickAway])

  useEffect(() => {
    const handler = (event: MouseEvent | TouchEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        callbackRef.current(event)
      }
    }

    events.forEach(event => document.addEventListener(event, handler))

    return () => {
      events.forEach(event => document.removeEventListener(event, handler))
    }
  }, [events])

  return ref
}
