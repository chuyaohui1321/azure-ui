import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Progress } from './Progress';

describe('Progress', () => {
  describe('Rendering', () => {
    it('should render with default props', () => {
      render(<Progress value={50} />);
      const progress = screen.getByRole('progressbar');
      expect(progress).toBeInTheDocument();
    });

    it('should render with different variants', () => {
      const { rerender } = render(<Progress value={50} variant="default" />);
      expect(screen.getByRole('progressbar')).toBeInTheDocument();

      rerender(<Progress value={50} variant="primary" />);
      expect(screen.getByRole('progressbar')).toBeInTheDocument();

      rerender(<Progress value={50} variant="success" />);
      expect(screen.getByRole('progressbar')).toBeInTheDocument();

      rerender(<Progress value={50} variant="warning" />);
      expect(screen.getByRole('progressbar')).toBeInTheDocument();

      rerender(<Progress value={50} variant="danger" />);
      expect(screen.getByRole('progressbar')).toBeInTheDocument();
    });

    it('should render with different sizes', () => {
      const { rerender } = render(<Progress value={50} size="sm" />);
      expect(screen.getByRole('progressbar')).toBeInTheDocument();

      rerender(<Progress value={50} size="md" />);
      expect(screen.getByRole('progressbar')).toBeInTheDocument();

      rerender(<Progress value={50} size="lg" />);
      expect(screen.getByRole('progressbar')).toBeInTheDocument();
    });

    it('should render with label', () => {
      render(<Progress value={50} label="Loading" />);
      expect(screen.getByText('Loading')).toBeInTheDocument();
    });

    it('should render with value display', () => {
      render(<Progress value={50} showValue />);
      expect(screen.getByText('50%')).toBeInTheDocument();
    });

    it('should render with custom value display', () => {
      render(<Progress value={50} showValue valueFormat={(v) => `${v}/100`} />);
      expect(screen.getByText('50/100')).toBeInTheDocument();
    });
  });

  describe('Value Handling', () => {
    it('should clamp value between 0 and 100', () => {
      const { rerender } = render(<Progress value={-10} showValue />);
      expect(screen.getByText('0%')).toBeInTheDocument();

      rerender(<Progress value={150} showValue />);
      expect(screen.getByText('100%')).toBeInTheDocument();
    });

    it('should handle 0 value correctly', () => {
      render(<Progress value={0} showValue />);
      expect(screen.getByText('0%')).toBeInTheDocument();
    });

    it('should handle 100 value correctly', () => {
      render(<Progress value={100} showValue />);
      expect(screen.getByText('100%')).toBeInTheDocument();
    });

    it('should handle decimal values', () => {
      render(<Progress value={33.33} showValue />);
      expect(screen.getByText('33%')).toBeInTheDocument();
    });
  });

  describe('Animation', () => {
    it('should render with indeterminate state', () => {
      render(<Progress value={undefined} />);
      const progress = screen.getByRole('progressbar');
      expect(progress).toBeInTheDocument();
    });

    it('should render with animated prop', () => {
      render(<Progress value={50} animated />);
      expect(screen.getByRole('progressbar')).toBeInTheDocument();
    });

    it('should render with striped prop', () => {
      render(<Progress value={50} striped />);
      expect(screen.getByRole('progressbar')).toBeInTheDocument();
    });
  });

  describe('Accessibility', () => {
    it('should have correct ARIA attributes', () => {
      render(<Progress value={50} label="Progress" />);
      const progress = screen.getByRole('progressbar');
      expect(progress).toHaveAttribute('aria-valuenow', '50');
      expect(progress).toHaveAttribute('aria-valuemin', '0');
      expect(progress).toHaveAttribute('aria-valuemax', '100');
      expect(progress).toHaveAttribute('aria-label', 'Progress');
    });

    it('should handle indeterminate ARIA state', () => {
      render(<Progress value={undefined} label="Loading" />);
      const progress = screen.getByRole('progressbar');
      expect(progress).not.toHaveAttribute('aria-valuenow');
    });
  });

  describe('Styling', () => {
    it('should apply custom className', () => {
      render(<Progress value={50} className="custom-progress" />);
      expect(screen.getByRole('progressbar')).toHaveClass('custom-progress');
    });

    it('should apply custom color', () => {
      render(<Progress value={50} color="#ff0000" />);
      expect(screen.getByRole('progressbar')).toBeInTheDocument();
    });
  });
});
