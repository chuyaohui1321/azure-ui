import React from 'react'
import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { Breadcrumb } from './Breadcrumb'

describe('Breadcrumb', () => {
  const mockItems = [
    { label: 'Home', href: '/' },
    { label: 'Products', href: '/products' },
    { label: 'Laptops', href: '/products/laptops' },
  ]

  it('renders all items correctly', () => {
    render(<Breadcrumb items={mockItems} />)
    
    mockItems.forEach(item => {
      expect(screen.getByText(item.label)).toBeInTheDocument()
    })
  })

  it('renders separators between items', () => {
    const { container } = render(<Breadcrumb items={mockItems} />)
    
    const separators = container.querySelectorAll('.breadcrumb-separator')
    expect(separators.length).toBe(mockItems.length - 1)
  })

  it('marks last item as current', () => {
    render(<Breadcrumb items={mockItems} />)
    
    const lastItem = screen.getByText('Laptops')
    expect(lastItem).toHaveAttribute('aria-current', 'page')
  })

  it('renders links for items with href', () => {
    render(<Breadcrumb items={mockItems} />)
    
    const homeLink = screen.getByText('Home').closest('a')
    expect(homeLink).toHaveAttribute('href', '/')
  })

  it('renders without links for items without href', () => {
    const itemsWithoutHref = [
      { label: 'Home' },
      { label: 'Products' },
    ]
    
    render(<Breadcrumb items={itemsWithoutHref} />)
    
    const homeItem = screen.getByText('Home')
    expect(homeItem.closest('a')).not.toBeInTheDocument()
  })

  it('applies custom className', () => {
    const { container } = render(
      <Breadcrumb items={mockItems} className="custom-breadcrumb" />
    )
    
    expect(container.firstChild).toHaveClass('custom-breadcrumb')
  })

  it('renders with custom separator', () => {
    const { container } = render(
      <Breadcrumb items={mockItems} separator=">" />
    )
    
    expect(container.textContent).toContain('>')
  })

  it('renders single item correctly', () => {
    render(<Breadcrumb items={[{ label: 'Home' }]} />)
    
    expect(screen.getByText('Home')).toBeInTheDocument()
  })
})
