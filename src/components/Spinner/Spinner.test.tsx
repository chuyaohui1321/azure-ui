import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Spinner } from './Spinner';

describe('Spinner', () => {
  describe('Rendering', () => {
    it('should render with default props', () => {
      render(<Spinner />);
      expect(screen.getByRole('status')).toBeInTheDocument();
    });

    it('should render with different variants', () => {
      const { rerender } = render(<Spinner variant="default" />);
      expect(screen.getByRole('status')).toBeInTheDocument();

      rerender(<Spinner variant="primary" />);
      expect(screen.getByRole('status')).toBeInTheDocument();

      rerender(<Spinner variant="success" />);
      expect(screen.getByRole('status')).toBeInTheDocument();

      rerender(<Spinner variant="warning" />);
      expect(screen.getByRole('status')).toBeInTheDocument();

      rerender(<Spinner variant="danger" />);
      expect(screen.getByRole('status')).toBeInTheDocument();
    });

    it('should render with different sizes', () => {
      const { rerender } = render(<Spinner size="sm" />);
      expect(screen.getByRole('status')).toBeInTheDocument();

      rerender(<Spinner size="md" />);
      expect(screen.getByRole('status')).toBeInTheDocument();

      rerender(<Spinner size="lg" />);
      expect(screen.getByRole('status')).toBeInTheDocument();

      rerender(<Spinner size="xl" />);
      expect(screen.getByRole('status')).toBeInTheDocument();
    });

    it('should render with text', () => {
      render(<Spinner text="Loading..." />);
      expect(screen.getByText('Loading...')).toBeInTheDocument();
    });

    it('should render with text position right', () => {
      render(<Spinner text="Loading..." textPosition="right" />);
      expect(screen.getByText('Loading...')).toBeInTheDocument();
    });

    it('should render with text position bottom', () => {
      render(<Spinner text="Loading..." textPosition="bottom" />);
      expect(screen.getByText('Loading...')).toBeInTheDocument();
    });

    it('should render with custom color', () => {
      render(<Spinner color="#ff0000" />);
      expect(screen.getByRole('status')).toBeInTheDocument();
    });

    it('should render with custom size number', () => {
      render(<Spinner size={48} />);
      expect(screen.getByRole('status')).toBeInTheDocument();
    });

    it('should render with custom thickness', () => {
      render(<Spinner thickness={4} />);
      expect(screen.getByRole('status')).toBeInTheDocument();
    });

    it('should render with border type', () => {
      render(<Spinner type="border" />);
      expect(screen.getByRole('status')).toBeInTheDocument();
    });

    it('should render with grow type', () => {
      render(<Spinner type="grow" />);
      expect(screen.getByRole('status')).toBeInTheDocument();
    });

    it('should render with dots type', () => {
      render(<Spinner type="dots" />);
      expect(screen.getByRole('status')).toBeInTheDocument();
    });

    it('should render with custom className', () => {
      render(<Spinner className="custom-spinner" />);
      expect(screen.getByRole('status')).toHaveClass('custom-spinner');
    });

    it('should have custom aria label', () => {
      render(<Spinner ariaLabel="Please wait" />);
      expect(screen.getByLabelText('Please wait')).toBeInTheDocument();
    });
  });
});
