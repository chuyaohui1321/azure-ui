import { useState, useEffect, useRef, useCallback } from 'react'

export function useThrottle<T>(value: T, limit = 300): T {
  const [throttledValue, setThrottledValue] = useState<T>(value)
  const lastExecutedRef = useRef(Date.now())

  useEffect(() => {
    const currentTime = Date.now()
    const timeSinceLastExecuted = currentTime - lastExecutedRef.current

    if (timeSinceLastExecuted >= limit) {
      lastExecutedRef.current = currentTime
      setThrottledValue(value)
    } else {
      const timer = setTimeout(() => {
        lastExecutedRef.current = Date.now()
        setThrottledValue(value)
      }, limit - timeSinceLastExecuted)

      return () => clearTimeout(timer)
    }
  }, [value, limit])

  return throttledValue
}
