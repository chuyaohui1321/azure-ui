import { useState, useEffect, useRef, useCallback } from 'react'

export function useSafeState<T>(initialState: T | (() => T)) {
  const [state, setState] = useState(initialState)
  const isMountedRef = useRef(false)

  useEffect(() => {
    isMountedRef.current = true
    return () => {
      isMountedRef.current = false
    }
  }, [])

  const safeSetState = useCallback((value: T | ((prevState: T) => T)) => {
    if (isMountedRef.current) {
      setState(value)
    }
  }, [])

  return [state, safeSetState] as const
}
