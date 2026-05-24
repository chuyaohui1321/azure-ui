import { useRef, useMemo, useCallback } from 'react'

export function useEventCallback<T extends (...args: any[]) => any>(
  callback: T
): T {
  const callbackRef = useRef(callback)

  useEffect(() => {
    callbackRef.current = callback
  }, [callback])

  const eventCallback = useCallback(
    (...args: Parameters<T>) => {
      return callbackRef.current(...args)
    },
    []
  ) as T

  return eventCallback
}
