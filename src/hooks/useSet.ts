import { useState, useCallback, useMemo } from 'react'

export function useSet<T>(initialSet: Set<T> | ReadonlySet<T> = new Set()) {
  const [set, setSet] = useState(new Set(initialSet))

  const add = useCallback((value: T) => {
    if (!set.has(value)) {
      setSet(prevSet => new Set([...Array.from(prevSet), value]))
    }
  }, [set])

  const remove = useCallback((value: T) => {
    if (set.has(value)) {
      setSet(prevSet => new Set(Array.from(prevSet).filter(item => item !== value)))
    }
  }, [set])

  const clear = useCallback(() => {
    setSet(new Set())
  }, [])

  const reset = useCallback(() => {
    setSet(new Set(initialSet))
  }, [initialSet])

  const has = useCallback((value: T) => set.has(value), [set])

  const toggle = useCallback((value: T) => {
    if (set.has(value)) {
      remove(value)
    } else {
      add(value)
    }
  }, [set, add, remove])

  const size = useMemo(() => set.size, [set])
  const values = useMemo(() => Array.from(set.values()), [set])

  return {
    set,
    add,
    remove,
    toggle,
    has,
    clear,
    reset,
    size,
    values
  }
}
