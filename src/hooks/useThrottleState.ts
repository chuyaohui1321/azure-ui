import { useState, useEffect, useRef } from 'react'

export function useThrottleState<T>(
  initialValue: T,
  delay = 300
): [T, T, React.Dispatch<React.SetStateAction<T>>] {
  const [value, setValue] = useState(initialValue)
  const [throttledValue, setThrottledValue] = useState(initialValue)
  const lastExecutedRef = useRef<number>(Date.now())
  const timeoutRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    const now = Date.now()
    const timeSinceLastExecuted = now - lastExecutedRef.current

    if (timeSinceLastExecuted >= delay) {
      lastExecutedRef.current = now
      setThrottledValue(value)
    } else {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
      timeoutRef.current = setTimeout(() => {
        lastExecutedRef.current = Date.now()
        setThrottledValue(value)
      }, delay - timeSinceLastExecuted)
    }

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [value, delay])

  return [value, throttledValue, setValue]
}
