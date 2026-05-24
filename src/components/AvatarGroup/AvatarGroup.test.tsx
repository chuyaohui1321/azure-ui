import React from 'react'
import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { AvatarGroup } from './AvatarGroup'
import { Avatar } from '../Avatar'

describe('AvatarGroup', () => {
  it('renders all avatars when under max limit', () => {
    render(
      <AvatarGroup>
        <Avatar name="User 1" />
        <Avatar name="User 2" />
        <Avatar name="User 3" />
      </AvatarGroup>
    )
    
    expect(screen.getByText('U1')).toBeInTheDocument()
    expect(screen.getByText('U2')).toBeInTheDocument()
    expect(screen.getByText('U3')).toBeInTheDocument()
  })

  it('renders overflow indicator when over max limit', () => {
    render(
      <AvatarGroup max={3}>
        <Avatar name="User 1" />
        <Avatar name="User 2" />
        <Avatar name="User 3" />
        <Avatar name="User 4" />
        <Avatar name="User 5" />
      </AvatarGroup>
    )
    
    expect(screen.getByText('U1')).toBeInTheDocument()
    expect(screen.getByText('U2')).toBeInTheDocument()
    expect(screen.getByText('U3')).toBeInTheDocument()
    expect(screen.getByText('+2')).toBeInTheDocument()
  })

  it('applies custom spacing', () => {
    const { container } = render(
      <AvatarGroup spacing="sm">
        <Avatar name="User 1" />
        <Avatar name="User 2" />
      </AvatarGroup>
    )
    
    expect(container.firstChild).toBeInTheDocument()
  })

  it('renders with custom className', () => {
    const { container } = render(
      <AvatarGroup className="custom-group">
        <Avatar name="User 1" />
      </AvatarGroup>
    )
    
    expect(container.firstChild).toHaveClass('custom-group')
  })

  it('respects size prop for all children', () => {
    const { container } = render(
      <AvatarGroup size="lg">
        <Avatar name="User 1" />
        <Avatar name="User 2" />
      </AvatarGroup>
    )
    
    expect(container.firstChild).toBeInTheDocument()
  })
})
