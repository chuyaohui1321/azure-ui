import { useState, useCallback, useMemo } from 'react'

export function useQueue<T>(initialQueue: T[] = []) {
  const [queue, setQueue] = useState([...initialQueue])

  const enqueue = useCallback((item: T) => {
    setQueue(prevQueue => [...prevQueue, item])
  }, [])

  const dequeue = useCallback(() => {
    const [first, ...rest] = queue
    setQueue(rest)
    return first
  }, [queue])

  const peek = useCallback(() => queue[0], [queue])

  const clear = useCallback(() => {
    setQueue([])
  }, [])

  const reset = useCallback(() => {
    setQueue([...initialQueue])
  }, [initialQueue])

  const size = useMemo(() => queue.length, [queue])
  const isEmpty = useMemo(() => size === 0, [size])

  return {
    queue,
    enqueue,
    dequeue,
    peek,
    clear,
    reset,
    size,
    isEmpty
  }
}
