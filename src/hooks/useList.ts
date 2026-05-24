import { useState, useCallback } from 'react'

export function useList<T>(initialItems: T[] = []) {
  const [items, setItems] = useState(initialItems)

  const set = useCallback((newItems: T[]) => {
    setItems(newItems)
  }, [])

  const push = useCallback((item: T) => {
    setItems(prevItems => [...prevItems, item])
  }, [])

  const removeAt = useCallback((index: number) => {
    setItems(prevItems => prevItems.filter((_, i) => i !== index))
  }, [])

  const insertAt = useCallback((index: number, item: T) => {
    setItems(prevItems => [
      ...prevItems.slice(0, index),
      item,
      ...prevItems.slice(index)
    ])
  }, [])

  const updateAt = useCallback((index: number, item: T) => {
    setItems(prevItems =>
      prevItems.map((prevItem, i) => (i === index ? item : prevItem))
    )
  }, [])

  const clear = useCallback(() => {
    setItems([])
  }, [])

  const reset = useCallback(() => {
    setItems(initialItems)
  }, [initialItems])

  const filter = useCallback((fn: (item: T, index: number) => boolean) => {
    setItems(prevItems => prevItems.filter(fn))
  }, [])

  return {
    items,
    set,
    push,
    removeAt,
    insertAt,
    updateAt,
    clear,
    reset,
    filter
  }
}
