import { renderHook, act } from '@testing-library/react'
import { describe, it, expect, beforeEach } from 'vitest'
import { useDocumentTitle } from './useDocumentTitle'

describe('useDocumentTitle', () => {
  const originalTitle = document.title

  beforeEach(() => {
    document.title = originalTitle
  })

  it('sets document title', () => {
    renderHook(() => useDocumentTitle('New Title'))
    
    expect(document.title).toBe('New Title')
  })

  it('updates document title when title changes', () => {
    const { rerender } = renderHook(({ title }) => useDocumentTitle(title), {
      initialProps: { title: 'First Title' },
    })
    
    expect(document.title).toBe('First Title')
    
    rerender({ title: 'Second Title' })
    
    expect(document.title).toBe('Second Title')
  })

  it('restores original title on unmount when restoreOnUnmount is true', () => {
    const { unmount } = renderHook(() => 
      useDocumentTitle('Temporary Title', { restoreOnUnmount: true })
    )
    
    expect(document.title).toBe('Temporary Title')
    
    unmount()
    
    expect(document.title).toBe(originalTitle)
  })

  it('does not restore original title on unmount when restoreOnUnmount is false', () => {
    const { unmount } = renderHook(() => 
      useDocumentTitle('Permanent Title', { restoreOnUnmount: false })
    )
    
    expect(document.title).toBe('Permanent Title')
    
    unmount()
    
    expect(document.title).toBe('Permanent Title')
  })

  it('sets document title with template', () => {
    renderHook(() => 
      useDocumentTitle('Page', { template: '%s | My App' })
    )
    
    expect(document.title).toBe('Page | My App')
  })
})
