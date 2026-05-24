import { renderHook, act } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { useDebounceState } from './useDebounceState'

describe('useDebounceState', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('initializes with default value', () => {
    const { result } = renderHook(() => useDebounceState('initial', 500))

    expect(result.current[0]).toBe('initial')
    expect(result.current[1]).toBe('initial')
  })

  it('updates value immediately when set', () => {
    const { result } = renderHook(() => useDebounceState('initial', 500))

    act(() => {
      result.current[2]('updated')
    })

    expect(result.current[0]).toBe('updated')
    expect(result.current[1]).toBe('initial')
  })

  it('updates debounced value after delay', () => {
    const { result } = renderHook(() => useDebounceState('initial', 500))

    act(() => {
      result.current[2]('updated')
    })

    expect(result.current[1]).toBe('initial')

    act(() => {
      vi.advanceTimersByTime(500)
    })

    expect(result.current[1]).toBe('updated')
  })

  it('cancels previous timer on new update', () => {
    const { result } = renderHook(() => useDebounceState('initial', 500))

    act(() => {
      result.current[2]('first')
    })

    act(() => {
      vi.advanceTimersByTime(250)
    })

    act(() => {
      result.current[2]('second')
    })

    expect(result.current[1]).toBe('initial')

    act(() => {
      vi.advanceTimersByTime(250)
    })

    expect(result.current[1]).toBe('initial')

    act(() => {
      vi.advanceTimersByTime(250)
    })

    expect(result.current[1]).toBe('second')
  })

  it('supports function updater', () => {
    const { result } = renderHook(() => useDebounceState(0, 500))

    act(() => {
      result.current[2]((prev) => prev + 1)
    })

    expect(result.current[0]).toBe(1)

    act(() => {
      vi.advanceTimersByTime(500)
    })

    expect(result.current[1]).toBe(1)
  })

  it('clears timer on unmount', () => {
    const { result, unmount } = renderHook(() => useDebounceState('initial', 500))

    act(() => {
      result.current[2]('updated')
    })

    unmount()

    act(() => {
      vi.advanceTimersByTime(1000)
    })
  })
})
