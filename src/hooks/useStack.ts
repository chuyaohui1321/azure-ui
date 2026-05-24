import { useState, useCallback, useMemo } from 'react'

export function useStack<T>(initialStack: T[] = []) {
  const [stack, setStack] = useState([...initialStack])

  const push = useCallback((item: T) => {
    setStack(prevStack => [...prevStack, item])
  }, [])

  const pop = useCallback(() => {
    const [last, ...rest] = [...stack].reverse()
    setStack(rest.reverse())
    return last
  }, [stack])

  const peek = useCallback(() => stack[stack.length - 1], [stack])

  const clear = useCallback(() => {
    setStack([])
  }, [])

  const reset = useCallback(() => {
    setStack([...initialStack])
  }, [initialStack])

  const size = useMemo(() => stack.length, [stack])
  const isEmpty = useMemo(() => size === 0, [size])

  return {
    stack,
    push,
    pop,
    peek,
    clear,
    reset,
    size,
    isEmpty
  }
}
