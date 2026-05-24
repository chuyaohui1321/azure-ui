import { useState, useCallback } from 'react'

export function useUpdate() {
  const [, setState] = useState({})

  const update = useCallback(() => {
    setState({})
  }, [])

  return update
}
