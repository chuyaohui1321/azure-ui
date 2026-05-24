import React from 'react'
import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { Avatar } from './Avatar'

describe('Avatar', () => {
  it('renders with name initials', () => {
    render(<Avatar name="John Doe" />)
    
    expect(screen.getByText('JD')).toBeInTheDocument()
  })

  it('renders with single initial for single name', () => {
    render(<Avatar name="John" />)
    
    expect(screen.getByText('J')).toBeInTheDocument()
  })

  it('renders with image src when provided', () => {
    const { container } = render(
      <Avatar name="John Doe" src="https://example.com/avatar.jpg" />
    )
    
    const img = container.querySelector('img')
    expect(img).toBeInTheDocument()
    expect(img).toHaveAttribute('src', 'https://example.com/avatar.jpg')
  })

  it('renders different sizes correctly', () => {
    const { rerender } = render(<Avatar name="John" size="sm" />)
    expect(screen.getByText('J')).toBeInTheDocument()

    rerender(<Avatar name="John" size="md" />)
    expect(screen.getByText('J')).toBeInTheDocument()

    rerender(<Avatar name="John" size="lg" />)
    expect(screen.getByText('J')).toBeInTheDocument()

    rerender(<Avatar name="John" size="xl" />)
    expect(screen.getByText('J')).toBeInTheDocument()
  })

  it('renders different variants correctly', () => {
    const { rerender } = render(<Avatar name="John" variant="default" />)
    expect(screen.getByText('J')).toBeInTheDocument()

    rerender(<Avatar name="John" variant="outline" />)
    expect(screen.getByText('J')).toBeInTheDocument()
  })

  it('renders with badge when badge prop is provided', () => {
    const { container } = render(
      <Avatar name="John Doe" badge="online" />
    )
    
    expect(container.firstChild).toHaveClass('relative')
  })

  it('applies custom className', () => {
    const { container } = render(
      <Avatar name="John Doe" className="custom-avatar" />
    )
    
    expect(container.firstChild).toHaveClass('custom-avatar')
  })

  it('renders fallback when name is empty', () => {
    render(<Avatar name="" />)
    
    expect(screen.getByText('?')).toBeInTheDocument()
  })

  it('renders with custom fallback', () => {
    render(<Avatar name="" fallback="U" />)
    
    expect(screen.getByText('U')).toBeInTheDocument()
  })
})
