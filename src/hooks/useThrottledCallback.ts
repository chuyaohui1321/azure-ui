import { useRef, useCallback, useEffect } from 'react'

export function useThrottledCallback<T extends (...args: any[]) => any>(
  callback: T,
  limit = 300
): T {
  const lastExecutedRef = useRef<number>(0)
  const timeoutRef = useRef<NodeJS.Timeout | null>(null)
  const callbackRef = useRef(callback)

  useEffect(() => {
    callbackRef.current = callback
  }, [callback])

  const throttledCallback = useCallback(
    (...args: Parameters<T>) => {
      const now = Date.now()

      if (now - lastExecutedRef.current >= limit) {
        lastExecutedRef.current = now
        callbackRef.current(...args)
      } else {
        if (timeoutRef.current) {
          clearTimeout(timeoutRef.current)
        }
        timeoutRef.current = setTimeout(() => {
          lastExecutedRef.current = Date.now()
          callbackRef.current(...args)
        }, limit - (now - lastExecutedRef.current))
      }
    },
    [limit]
  ) as T

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [])

  return throttledCallback
}
