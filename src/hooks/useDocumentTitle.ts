import { useEffect, useRef } from 'react'

export function useDocumentTitle(title: string, restoreOnUnmount = false) {
  const originalTitleRef = useRef(document.title)

  useEffect(() => {
    if (title) {
      document.title = title
    }
  }, [title])

  useEffect(() => {
    const originalTitle = originalTitleRef.current
    return () => {
      if (restoreOnUnmount) {
        document.title = originalTitle
      }
    }
  }, [restoreOnUnmount])
}
