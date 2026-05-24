import { useEffect, useRef, useCallback } from 'react'

export function useHotKeys(
  keyMap: Record<string, (event: KeyboardEvent) => void>,
  deps: any[] = []
) {
  const keyMapRef = useRef(keyMap)

  useEffect(() => {
    keyMapRef.current = keyMap
  }, [keyMap, ...deps])

  const handleKeyDown = useCallback((event: KeyboardEvent) => {
    const key = event.key.toLowerCase()
    const hotKey = event.ctrlKey ? `ctrl+${key}` :
                   event.altKey ? `alt+${key}` :
                   event.shiftKey ? `shift+${key}` :
                   key

    const handler = keyMapRef.current[hotKey]
    
    if (handler) {
      event.preventDefault()
      handler(event)
    }
  }, [])

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [handleKeyDown])
}
