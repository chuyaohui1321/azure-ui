import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Alert } from './Alert';

describe('Alert', () => {
  describe('Rendering', () => {
    it('should render alert with content', () => {
      render(<Alert>Alert Content</Alert>);
      expect(screen.getByText('Alert Content')).toBeInTheDocument();
    });

    it('should render with title when provided', () => {
      render(<Alert title="Alert Title">Alert Content</Alert>);
      expect(screen.getByText('Alert Title')).toBeInTheDocument();
    });
  });

  describe('Variants', () => {
    it('should apply default variant styles', () => {
      render(<Alert variant="default">Alert Content</Alert>);
      const alert = screen.getByTestId('alert');
      expect(alert).toHaveClass('bg-azure-50');
    });

    it('should apply success variant styles', () => {
      render(<Alert variant="success">Alert Content</Alert>);
      const alert = screen.getByTestId('alert');
      expect(alert).toHaveClass('bg-green-50');
    });

    it('should apply warning variant styles', () => {
      render(<Alert variant="warning">Alert Content</Alert>);
      const alert = screen.getByTestId('alert');
      expect(alert).toHaveClass('bg-yellow-50');
    });

    it('should apply error variant styles', () => {
      render(<Alert variant="error">Alert Content</Alert>);
      const alert = screen.getByTestId('alert');
      expect(alert).toHaveClass('bg-red-50');
    });

    it('should apply info variant styles', () => {
      render(<Alert variant="info">Alert Content</Alert>);
      const alert = screen.getByTestId('alert');
      expect(alert).toHaveClass('bg-blue-50');
    });
  });

  describe('Icons', () => {
    it('should show icon when showIcon is true', () => {
      render(<Alert showIcon>Alert Content</Alert>);
      const icon = screen.getByTestId('alert-icon');
      expect(icon).toBeInTheDocument();
    });

    it('should not show icon when showIcon is false', () => {
      render(<Alert showIcon={false}>Alert Content</Alert>);
      const icon = screen.queryByTestId('alert-icon');
      expect(icon).not.toBeInTheDocument();
    });
  });

  describe('Closable', () => {
    it('should show close button when closable is true', () => {
      render(<Alert closable onClose={() => {}}>Alert Content</Alert>);
      const closeButton = screen.getByRole('button', { name: /close/i });
      expect(closeButton).toBeInTheDocument();
    });

    it('should call onClose when close button is clicked', () => {
      const onClose = vi.fn();
      render(<Alert closable onClose={onClose}>Alert Content</Alert>);
      const closeButton = screen.getByRole('button', { name: /close/i });
      fireEvent.click(closeButton);
      expect(onClose).toHaveBeenCalled();
    });
  });

  describe('Customization', () => {
    it('should accept custom className', () => {
      render(<Alert className="custom-alert">Alert Content</Alert>);
      const alert = screen.getByTestId('alert');
      expect(alert).toHaveClass('custom-alert');
    });

    it('should accept custom icon', () => {
      const CustomIcon = () => <span data-testid="custom-icon">Custom Icon</span>;
      render(<Alert icon={<CustomIcon />}>Alert Content</Alert>);
      expect(screen.getByTestId('custom-icon')).toBeInTheDocument();
    });
  });
});
