import { useState, useEffect, useCallback, useRef } from 'react'

interface UseCountdownReturn {
  seconds: number
  isRunning: boolean
  start: (seconds?: number) => void
  pause: () => void
  reset: () => void
}

export function useCountdown(initialSeconds = 0): UseCountdownReturn {
  const [seconds, setSeconds] = useState(initialSeconds)
  const [isRunning, setIsRunning] = useState(false)
  const timerRef = useRef<NodeJS.Timeout | null>(null)

  const start = useCallback((newSeconds?: number) => {
    if (newSeconds !== undefined) {
      setSeconds(newSeconds)
    }
    setIsRunning(true)
  }, [])

  const pause = useCallback(() => {
    setIsRunning(false)
  }, [])

  const reset = useCallback(() => {
    setIsRunning(false)
    setSeconds(initialSeconds)
  }, [initialSeconds])

  useEffect(() => {
    if (isRunning && seconds > 0) {
      timerRef.current = setInterval(() => {
        setSeconds(prev => {
          if (prev <= 1) {
            setIsRunning(false)
            return 0
          }
          return prev - 1
        })
      }, 1000)
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current)
      }
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current)
      }
    }
  }, [isRunning, seconds])

  return {
    seconds,
    isRunning,
    start,
    pause,
    reset
  }
}
