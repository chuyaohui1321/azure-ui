import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import React from 'react'
import { useClickAway } from './useClickAway'

const TestComponent = ({ onClose }: { onClose: () => void }) => {
  const ref = useClickAway<HTMLDivElement>(onClose)
  
  return (
    <div ref={ref} data-testid="target">
      Click outside
    </div>
  )
}

describe('useClickAway', () => {
  it('calls handler when clicking outside', () => {
    const handler = vi.fn()
    render(<TestComponent onClose={handler} />)
    
    fireEvent.mouseDown(document.body)
    
    expect(handler).toHaveBeenCalledTimes(1)
  })

  it('does not call handler when clicking inside', () => {
    const handler = vi.fn()
    render(<TestComponent onClose={handler} />)
    
    const target = screen.getByTestId('target')
    fireEvent.mouseDown(target)
    
    expect(handler).not.toHaveBeenCalled()
  })

  it('supports custom event types', () => {
    const handler = vi.fn()
    const CustomTestComponent = () => {
      const ref = useClickAway<HTMLDivElement>(handler, ['touchstart'])
      return <div ref={ref} data-testid="target">Test</div>
    }
    
    render(<CustomTestComponent />)
    
    fireEvent.touchStart(document.body)
    expect(handler).toHaveBeenCalledTimes(1)
  })

  it('cleans up event listeners on unmount', () => {
    const handler = vi.fn()
    const { unmount } = render(<TestComponent onClose={handler} />)
    
    unmount()
    
    fireEvent.mouseDown(document.body)
    expect(handler).not.toHaveBeenCalled()
  })
})
