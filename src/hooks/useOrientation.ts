import { useState, useEffect } from 'react'

export function useOrientation() {
  const [orientation, setOrientation] = useState({
    type: screen.orientation?.type || 'portrait-primary',
    angle: screen.orientation?.angle || 0
  })

  const isPortrait = ['portrait-primary', 'portrait-secondary'].includes(orientation.type)
  const isLandscape = ['landscape-primary', 'landscape-secondary'].includes(orientation.type)

  const handleOrientationChange = () => {
    setOrientation({
      type: screen.orientation?.type || 'portrait-primary',
      angle: screen.orientation?.angle || 0
    })
  }

  useEffect(() => {
    if (screen.orientation) {
      screen.orientation.addEventListener('change', handleOrientationChange)
    }

    window.addEventListener('orientationchange', handleOrientationChange)
    window.addEventListener('resize', handleOrientationChange)

    return () => {
      if (screen.orientation) {
        screen.orientation.removeEventListener('change', handleOrientationChange)
      }
      window.removeEventListener('orientationchange', handleOrientationChange)
      window.removeEventListener('resize', handleOrientationChange)
    }
  }, [])

  return {
    ...orientation,
    isPortrait,
    isLandscape
  }
}
