import { renderHook, act } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { useMouse } from './useMouse'

describe('useMouse', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('initializes with default coordinates', () => {
    const { result } = renderHook(() => useMouse())

    expect(result.current.x).toBe(0)
    expect(result.current.y).toBe(0)
  })

  it('updates coordinates on mousemove', () => {
    const { result } = renderHook(() => useMouse())

    act(() => {
      window.dispatchEvent(
        new MouseEvent('mousemove', {
          clientX: 100,
          clientY: 200,
        })
      )
    })

    expect(result.current.x).toBe(100)
    expect(result.current.y).toBe(200)
  })

  it('updates pageX and pageY', () => {
    const { result } = renderHook(() => useMouse())

    act(() => {
      window.dispatchEvent(
        new MouseEvent('mousemove', {
          pageX: 150,
          pageY: 250,
        })
      )
    })

    expect(result.current.pageX).toBe(150)
    expect(result.current.pageY).toBe(250)
  })

  it('updates screenX and screenY', () => {
    const { result } = renderHook(() => useMouse())

    act(() => {
      window.dispatchEvent(
        new MouseEvent('mousemove', {
          screenX: 300,
          screenY: 400,
        })
      )
    })

    expect(result.current.screenX).toBe(300)
    expect(result.current.screenY).toBe(400)
  })

  it('removes event listener on unmount', () => {
    const addEventListenerSpy = vi.spyOn(window, 'addEventListener')
    const removeEventListenerSpy = vi.spyOn(window, 'removeEventListener')

    const { unmount } = renderHook(() => useMouse())

    expect(addEventListenerSpy).toHaveBeenCalledWith(
      'mousemove',
      expect.any(Function)
    )

    unmount()

    expect(removeEventListenerSpy).toHaveBeenCalledWith(
      'mousemove',
      expect.any(Function)
    )
  })

  it('respects elementRef when provided', () => {
    const div = document.createElement('div')
    const addEventListenerSpy = vi.spyOn(div, 'addEventListener')
    const removeEventListenerSpy = vi.spyOn(div, 'removeEventListener')

    const { unmount, result } = renderHook(() =>
      useMouse({ elementRef: { current: div } })
    )

    expect(addEventListenerSpy).toHaveBeenCalledWith(
      'mousemove',
      expect.any(Function)
    )

    act(() => {
      div.dispatchEvent(
        new MouseEvent('mousemove', {
          clientX: 50,
          clientY: 60,
        })
      )
    })

    expect(result.current.x).toBe(50)
    expect(result.current.y).toBe(60)

    unmount()

    expect(removeEventListenerSpy).toHaveBeenCalledWith(
      'mousemove',
      expect.any(Function)
    )
  })
})
