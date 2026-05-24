import { renderHook, act } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { useCounter } from './useCounter'

describe('useCounter', () => {
  it('initializes with default value 0', () => {
    const { result } = renderHook(() => useCounter())
    
    expect(result.current.count).toBe(0)
  })

  it('initializes with provided initial value', () => {
    const { result } = renderHook(() => useCounter(10))
    
    expect(result.current.count).toBe(10)
  })

  it('increments counter', () => {
    const { result } = renderHook(() => useCounter())
    
    act(() => {
      result.current.increment()
    })
    
    expect(result.current.count).toBe(1)
  })

  it('increments counter by specified amount', () => {
    const { result } = renderHook(() => useCounter())
    
    act(() => {
      result.current.increment(5)
    })
    
    expect(result.current.count).toBe(5)
  })

  it('decrements counter', () => {
    const { result } = renderHook(() => useCounter(5))
    
    act(() => {
      result.current.decrement()
    })
    
    expect(result.current.count).toBe(4)
  })

  it('decrements counter by specified amount', () => {
    const { result } = renderHook(() => useCounter(10))
    
    act(() => {
      result.current.decrement(3)
    })
    
    expect(result.current.count).toBe(7)
  })

  it('resets counter to initial value', () => {
    const { result } = renderHook(() => useCounter(10))
    
    act(() => {
      result.current.increment(5)
    })
    
    expect(result.current.count).toBe(15)
    
    act(() => {
      result.current.reset()
    })
    
    expect(result.current.count).toBe(10)
  })

  it('resets counter to new value', () => {
    const { result } = renderHook(() => useCounter(10))
    
    act(() => {
      result.current.reset(20)
    })
    
    expect(result.current.count).toBe(20)
  })

  it('sets counter to specific value', () => {
    const { result } = renderHook(() => useCounter())
    
    act(() => {
      result.current.set(42)
    })
    
    expect(result.current.count).toBe(42)
  })

  it('respects min boundary', () => {
    const { result } = renderHook(() => useCounter(0, { min: 0 }))
    
    act(() => {
      result.current.decrement()
    })
    
    expect(result.current.count).toBe(0)
  })

  it('respects max boundary', () => {
    const { result } = renderHook(() => useCounter(10, { max: 10 }))
    
    act(() => {
      result.current.increment()
    })
    
    expect(result.current.count).toBe(10)
  })

  it('respects both min and max boundaries', () => {
    const { result } = renderHook(() => useCounter(5, { min: 0, max: 10 }))
    
    act(() => {
      result.current.set(15)
    })
    expect(result.current.count).toBe(10)
    
    act(() => {
      result.current.set(-5)
    })
    expect(result.current.count).toBe(0)
  })
})
