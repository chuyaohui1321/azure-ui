import { renderHook, waitFor } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { useFetch } from './useFetch'

const mockData = { id: 1, name: 'Test Data' }

describe('useFetch', () => {
  beforeEach(() => {
    global.fetch = vi.fn()
  })

  it('fetches data successfully', async () => {
    ;(global.fetch as any).mockResolvedValueOnce({
      ok: true,
      json: async () => mockData,
    })

    const { result } = renderHook(() => useFetch('https://api.example.com/data'))
    
    expect(result.current.loading).toBe(true)
    
    await waitFor(() => {
      expect(result.current.loading).toBe(false)
    })
    
    expect(result.current.data).toEqual(mockData)
    expect(result.current.error).toBe(null)
  })

  it('handles fetch error', async () => {
    const errorMessage = 'Network error'
    ;(global.fetch as any).mockRejectedValueOnce(new Error(errorMessage))

    const { result } = renderHook(() => useFetch('https://api.example.com/data'))
    
    await waitFor(() => {
      expect(result.current.loading).toBe(false)
    })
    
    expect(result.current.error).toEqual(new Error(errorMessage))
    expect(result.current.data).toBe(null)
  })

  it('handles HTTP error', async () => {
    ;(global.fetch as any).mockResolvedValueOnce({
      ok: false,
      status: 404,
      statusText: 'Not Found',
    })

    const { result } = renderHook(() => useFetch('https://api.example.com/data'))
    
    await waitFor(() => {
      expect(result.current.loading).toBe(false)
    })
    
    expect(result.current.error).toBeDefined()
    expect(result.current.data).toBe(null)
  })

  it('does not fetch when enabled is false', () => {
    renderHook(() => useFetch('https://api.example.com/data', { enabled: false }))
    
    expect(global.fetch).not.toHaveBeenCalled()
  })

  it('refetches data when refetch is called', async () => {
    ;(global.fetch as any)
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ ...mockData, version: 1 }),
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ ...mockData, version: 2 }),
      })

    const { result } = renderHook(() => useFetch('https://api.example.com/data'))
    
    await waitFor(() => {
      expect(result.current.loading).toBe(false)
    })
    
    expect(result.current.data).toEqual({ ...mockData, version: 1 })
    
    await waitFor(async () => {
      await result.current.refetch()
    })
    
    await waitFor(() => {
      expect(result.current.data).toEqual({ ...mockData, version: 2 })
    })
  })
})
