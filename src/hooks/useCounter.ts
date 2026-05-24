import { useState, useCallback } from 'react'

interface UseCounterReturn {
  count: number
  increment: (amount?: number) => void
  decrement: (amount?: number) => void
  reset: () => void
  set: (value: number) => void
}

export function useCounter(initialValue = 0): UseCounterReturn {
  const [count, setCount] = useState(initialValue)

  const increment = useCallback((amount = 1) => {
    setCount(prev => prev + amount)
  }, [])

  const decrement = useCallback((amount = 1) => {
    setCount(prev => prev - amount)
  }, [])

  const reset = useCallback(() => {
    setCount(initialValue)
  }, [initialValue])

  const set = useCallback((value: number) => {
    setCount(value)
  }, [])

  return {
    count,
    increment,
    decrement,
    reset,
    set
  }
}
