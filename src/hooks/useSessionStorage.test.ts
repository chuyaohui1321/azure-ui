import { renderHook, act } from '@testing-library/react'
import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import { useSessionStorage } from './useSessionStorage'

describe('useSessionStorage', () => {
  beforeEach(() => {
    window.sessionStorage.clear()
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('initializes with default value', () => {
    const { result } = renderHook(() =>
      useSessionStorage('test-key', 'default-value')
    )

    expect(result.current[0]).toBe('default-value')
  })

  it('initializes with value from sessionStorage', () => {
    window.sessionStorage.setItem('test-key', JSON.stringify('stored-value'))

    const { result } = renderHook(() =>
      useSessionStorage('test-key', 'default-value')
    )

    expect(result.current[0]).toBe('stored-value')
  })

  it('updates value in sessionStorage', () => {
    const { result } = renderHook(() =>
      useSessionStorage('test-key', 'default-value')
    )

    act(() => {
      result.current[1]('new-value')
    })

    expect(result.current[0]).toBe('new-value')
    expect(window.sessionStorage.getItem('test-key')).toBe(
      JSON.stringify('new-value')
    )
  })

  it('removes value from sessionStorage when setting to undefined', () => {
    const { result } = renderHook(() =>
      useSessionStorage('test-key', 'default-value')
    )

    act(() => {
      result.current[1](undefined)
    })

    expect(window.sessionStorage.getItem('test-key')).toBeNull()
  })

  it('handles JSON parsing errors gracefully', () => {
    window.sessionStorage.setItem('test-key', 'invalid-json')

    const { result } = renderHook(() =>
      useSessionStorage('test-key', 'fallback-value')
    )

    expect(result.current[0]).toBe('fallback-value')
  })

  it('supports object values', () => {
    const { result } = renderHook(() =>
      useSessionStorage('test-key', { count: 0 })
    )

    act(() => {
      result.current[1]({ count: 42 })
    })

    expect(result.current[0]).toEqual({ count: 42 })
    expect(window.sessionStorage.getItem('test-key')).toBe(
      JSON.stringify({ count: 42 })
    )
  })

  it('supports function updater', () => {
    const { result } = renderHook(() =>
      useSessionStorage('test-key', { count: 0 })
    )

    act(() => {
      result.current[1]((prev) => ({ count: prev.count + 1 }))
    })

    expect(result.current[0]).toEqual({ count: 1 })
  })

  it('handles sessionStorage not available', () => {
    const sessionStorageMock = {
      getItem: vi.fn(() => {
        throw new Error('Session storage not available')
      }),
      setItem: vi.fn(),
      removeItem: vi.fn(),
      clear: vi.fn(),
    }

    Object.defineProperty(window, 'sessionStorage', {
      value: sessionStorageMock,
    })

    const { result } = renderHook(() =>
      useSessionStorage('test-key', 'default-value')
    )

    expect(result.current[0]).toBe('default-value')
  })
})
