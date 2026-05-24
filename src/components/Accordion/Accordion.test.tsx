import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { Accordion } from './Accordion'

describe('Accordion', () => {
  const mockItems = [
    { id: '1', title: 'Item 1', content: 'Content 1' },
    { id: '2', title: 'Item 2', content: 'Content 2' },
    { id: '3', title: 'Item 3', content: 'Content 3' },
  ]

  it('renders all items correctly', () => {
    render(<Accordion items={mockItems} />)
    
    mockItems.forEach(item => {
      expect(screen.getByText(item.title)).toBeInTheDocument()
    })
  })

  it('expands item on click when type is single', () => {
    render(<Accordion items={mockItems} type="single" />)
    
    const firstTrigger = screen.getByText('Item 1')
    fireEvent.click(firstTrigger)
    
    expect(screen.getByText('Content 1')).toBeVisible()
  })

  it('collapses other items when type is single', () => {
    render(<Accordion items={mockItems} type="single" />)
    
    fireEvent.click(screen.getByText('Item 1'))
    fireEvent.click(screen.getByText('Item 2'))
    
    expect(screen.queryByText('Content 1')).not.toBeVisible()
    expect(screen.getByText('Content 2')).toBeVisible()
  })

  it('allows multiple open items when type is multiple', () => {
    render(<Accordion items={mockItems} type="multiple" />)
    
    fireEvent.click(screen.getByText('Item 1'))
    fireEvent.click(screen.getByText('Item 2'))
    
    expect(screen.getByText('Content 1')).toBeVisible()
    expect(screen.getByText('Content 2')).toBeVisible()
  })

  it('respects defaultOpenIds prop', () => {
    render(<Accordion items={mockItems} defaultOpenIds={['1']} />)
    
    expect(screen.getByText('Content 1')).toBeVisible()
  })

  it('calls onOpenChange when item is toggled', () => {
    const onOpenChange = vi.fn()
    render(<Accordion items={mockItems} onOpenChange={onOpenChange} />)
    
    fireEvent.click(screen.getByText('Item 1'))
    
    expect(onOpenChange).toHaveBeenCalled()
  })

  it('applies custom className', () => {
    const { container } = render(
      <Accordion items={mockItems} className="custom-class" />
    )
    
    expect(container.firstChild).toHaveClass('custom-class')
  })

  it('displays disabled items correctly', () => {
    const itemsWithDisabled = [
      ...mockItems,
      { id: '4', title: 'Disabled Item', content: 'Disabled Content', disabled: true },
    ]
    
    render(<Accordion items={itemsWithDisabled} />)
    
    const disabledTrigger = screen.getByText('Disabled Item')
    fireEvent.click(disabledTrigger)
    
    expect(screen.queryByText('Disabled Content')).not.toBeVisible()
  })
})
