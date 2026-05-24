import { useState, useCallback, useMemo } from 'react'

export function useMap<K, V>(initialMap: Map<K, V> | ReadonlyMap<K, V> = new Map()) {
  const [map, setMap] = useState(new Map(initialMap))

  const set = useCallback((key: K, value: V) => {
    setMap(prevMap => {
      const newMap = new Map(prevMap)
      newMap.set(key, value)
      return newMap
    })
  }, [])

  const remove = useCallback((key: K) => {
    setMap(prevMap => {
      const newMap = new Map(prevMap)
      newMap.delete(key)
      return newMap
    })
  }, [])

  const clear = useCallback(() => {
    setMap(new Map())
  }, [])

  const reset = useCallback(() => {
    setMap(new Map(initialMap))
  }, [initialMap])

  const get = useCallback((key: K) => map.get(key), [map])

  const has = useCallback((key: K) => map.has(key), [map])

  const size = useMemo(() => map.size, [map])

  const entries = useMemo(() => Array.from(map.entries()), [map])
  const keys = useMemo(() => Array.from(map.keys()), [map])
  const values = useMemo(() => Array.from(map.values()), [map])

  return {
    map,
    set,
    get,
    has,
    remove,
    clear,
    reset,
    size,
    entries,
    keys,
    values
  }
}
