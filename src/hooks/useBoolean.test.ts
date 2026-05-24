import { renderHook, act } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { useBoolean } from './useBoolean'

describe('useBoolean', () => {
  it('initializes with default value false', () => {
    const { result } = renderHook(() => useBoolean())
    
    expect(result.current.value).toBe(false)
  })

  it('initializes with provided initial value', () => {
    const { result } = renderHook(() => useBoolean(true))
    
    expect(result.current.value).toBe(true)
  })

  it('toggles value', () => {
    const { result } = renderHook(() => useBoolean(false))
    
    act(() => {
      result.current.toggle()
    })
    expect(result.current.value).toBe(true)
    
    act(() => {
      result.current.toggle()
    })
    expect(result.current.value).toBe(false)
  })

  it('sets value to true', () => {
    const { result } = renderHook(() => useBoolean(false))
    
    act(() => {
      result.current.setTrue()
    })
    
    expect(result.current.value).toBe(true)
  })

  it('sets value to false', () => {
    const { result } = renderHook(() => useBoolean(true))
    
    act(() => {
      result.current.setFalse()
    })
    
    expect(result.current.value).toBe(false)
  })

  it('sets value to specific boolean', () => {
    const { result } = renderHook(() => useBoolean(false))
    
    act(() => {
      result.current.set(true)
    })
    expect(result.current.value).toBe(true)
    
    act(() => {
      result.current.set(false)
    })
    expect(result.current.value).toBe(false)
  })

  it('has correct aliases', () => {
    const { result } = renderHook(() => useBoolean(false))
    
    expect(result.current.true).toBe(result.current.setTrue)
    expect(result.current.false).toBe(result.current.setFalse)
  })
})
