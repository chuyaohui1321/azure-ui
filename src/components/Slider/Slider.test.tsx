import { describe, it, expect, vi, fireEvent } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Slider } from './Slider';

describe('Slider', () => {
  describe('Rendering', () => {
    it('should render with default props', () => {
      render(<Slider defaultValue={[50]} />);
      expect(screen.getByRole('slider')).toBeInTheDocument();
    });

    it('should render with controlled value', () => {
      render(<Slider value={[50]} onValueChange={() => {}} />);
      expect(screen.getByRole('slider')).toBeInTheDocument();
    });

    it('should render with different variants', () => {
      const { rerender } = render(<Slider defaultValue={[50]} variant="default" />);
      expect(screen.getByRole('slider')).toBeInTheDocument();

      rerender(<Slider defaultValue={[50]} variant="primary" />);
      expect(screen.getByRole('slider')).toBeInTheDocument();
    });

    it('should render with different sizes', () => {
      const { rerender } = render(<Slider defaultValue={[50]} size="sm" />);
      expect(screen.getByRole('slider')).toBeInTheDocument();

      rerender(<Slider defaultValue={[50]} size="md" />);
      expect(screen.getByRole('slider')).toBeInTheDocument();

      rerender(<Slider defaultValue={[50]} size="lg" />);
      expect(screen.getByRole('slider')).toBeInTheDocument();
    });

    it('should render with label', () => {
      render(<Slider defaultValue={[50]} label="Volume" />);
      expect(screen.getByText('Volume')).toBeInTheDocument();
    });

    it('should render with value display', () => {
      render(<Slider defaultValue={[50]} showValue />);
      expect(screen.getByText('50')).toBeInTheDocument();
    });

    it('should render with range slider', () => {
      render(<Slider defaultValue={[20, 80]} />);
      const sliders = screen.getAllByRole('slider');
      expect(sliders).toHaveLength(2);
    });
  });

  describe('Value Handling', () => {
    it('should call onValueChange when value changes', () => {
      const onValueChange = vi.fn();
      render(<Slider defaultValue={[50]} onValueChange={onValueChange} />);
      const slider = screen.getByRole('slider');
      
      fireEvent.change(slider, { target: { value: '75' } });
      expect(onValueChange).toHaveBeenCalled();
    });

    it('should respect min and max values', () => {
      render(<Slider defaultValue={[50]} min={0} max={100} />);
      const slider = screen.getByRole('slider');
      expect(slider).toHaveAttribute('min', '0');
      expect(slider).toHaveAttribute('max', '100');
    });

    it('should respect step value', () => {
      render(<Slider defaultValue={[50]} step={10} />);
      const slider = screen.getByRole('slider');
      expect(slider).toHaveAttribute('step', '10');
    });

    it('should handle disabled state', () => {
      render(<Slider defaultValue={[50]} disabled />);
      const slider = screen.getByRole('slider');
      expect(slider).toBeDisabled();
    });
  });

  describe('Marks', () => {
    it('should render with marks', () => {
      const marks = [
        { value: 0, label: '0' },
        { value: 50, label: '50' },
        { value: 100, label: '100' },
      ];
      render(<Slider defaultValue={[50]} marks={marks} />);
      expect(screen.getByText('0')).toBeInTheDocument();
      expect(screen.getByText('50')).toBeInTheDocument();
      expect(screen.getByText('100')).toBeInTheDocument();
    });
  });

  describe('Accessibility', () => {
    it('should have correct ARIA attributes', () => {
      render(<Slider defaultValue={[50]} label="Volume" />);
      const slider = screen.getByRole('slider');
      expect(slider).toHaveAttribute('aria-label', 'Volume');
      expect(slider).toHaveAttribute('aria-valuemin', '0');
      expect(slider).toHaveAttribute('aria-valuemax', '100');
      expect(slider).toHaveAttribute('aria-valuenow', '50');
    });
  });
});
