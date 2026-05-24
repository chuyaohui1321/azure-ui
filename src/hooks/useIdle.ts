import { useState, useEffect, useRef, useCallback } from 'react'

interface UseIdleOptions {
  timeout?: number
  events?: string[]
  initialState?: boolean
}

export function useIdle({
  timeout = 60000,
  events = ['mousemove', 'mousedown', 'scroll', 'keydown', 'touchstart'],
  initialState = false
}: UseIdleOptions = {}) {
  const [isIdle, setIsIdle] = useState(initialState)
  const idleTimeoutRef = useRef<NodeJS.Timeout | null>(null)

  const setIdle = useCallback(() => {
    setIsIdle(true)
  }, [])

  const setActive = useCallback(() => {
    setIsIdle(false)
    
    if (idleTimeoutRef.current) {
      clearTimeout(idleTimeoutRef.current)
    }
    
    idleTimeoutRef.current = setTimeout(setIdle, timeout)
  }, [timeout, setIdle])

  useEffect(() => {
    setActive()

    for (const event of events) {
      window.addEventListener(event, setActive, { passive: true })
    }

    return () => {
      if (idleTimeoutRef.current) {
        clearTimeout(idleTimeoutRef.current)
      }

      for (const event of events) {
        window.removeEventListener(event, setActive)
      }
    }
  }, [events, setActive])

  return isIdle
}
