import { describe, it, expect, vi, fireEvent } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Textarea } from './Textarea';

describe('Textarea', () => {
  describe('Rendering', () => {
    it('should render with default props', () => {
      render(<Textarea placeholder="Enter text..." />);
      expect(screen.getByPlaceholderText('Enter text...')).toBeInTheDocument();
    });

    it('should render with different variants', () => {
      const { rerender } = render(<Textarea variant="default" />);
      expect(screen.getByRole('textbox')).toBeInTheDocument();

      rerender(<Textarea variant="primary" />);
      expect(screen.getByRole('textbox')).toBeInTheDocument();

      rerender(<Textarea variant="outline" />);
      expect(screen.getByRole('textbox')).toBeInTheDocument();

      rerender(<Textarea variant="filled" />);
      expect(screen.getByRole('textbox')).toBeInTheDocument();
    });

    it('should render with different sizes', () => {
      const { rerender } = render(<Textarea size="sm" />);
      expect(screen.getByRole('textbox')).toBeInTheDocument();

      rerender(<Textarea size="md" />);
      expect(screen.getByRole('textbox')).toBeInTheDocument();

      rerender(<Textarea size="lg" />);
      expect(screen.getByRole('textbox')).toBeInTheDocument();
    });

    it('should render with label', () => {
      render(<Textarea label="Message" />);
      expect(screen.getByText('Message')).toBeInTheDocument();
    });

    it('should render with helper text', () => {
      render(<Textarea helperText="Max 500 characters" />);
      expect(screen.getByText('Max 500 characters')).toBeInTheDocument();
    });

    it('should render with error state', () => {
      render(<Textarea error="Message is required" />);
      expect(screen.getByText('Message is required')).toBeInTheDocument();
    });

    it('should render in disabled state', () => {
      render(<Textarea disabled />);
      expect(screen.getByRole('textbox')).toBeDisabled();
    });

    it('should render with placeholder', () => {
      render(<Textarea placeholder="Type your message here..." />);
      expect(screen.getByPlaceholderText('Type your message here...')).toBeInTheDocument();
    });

    it('should render with default value', () => {
      render(<Textarea defaultValue="Hello world" />);
      expect(screen.getByDisplayValue('Hello world')).toBeInTheDocument();
    });

    it('should render with controlled value', () => {
      render(<Textarea value="Controlled value" onChange={() => {}} />);
      expect(screen.getByDisplayValue('Controlled value')).toBeInTheDocument();
    });

    it('should render with character count', () => {
      render(<Textarea showCount maxLength={100} />);
      expect(screen.getByText('0/100')).toBeInTheDocument();
    });
  });

  describe('Interaction', () => {
    it('should update value when user types', () => {
      const onChange = vi.fn();
      render(<Textarea onChange={onChange} />);
      const textarea = screen.getByRole('textbox');
      
      fireEvent.change(textarea, { target: { value: 'Hello' } });
      expect(onChange).toHaveBeenCalled();
    });

    it('should respect maxLength', () => {
      render(<Textarea maxLength={5} />);
      const textarea = screen.getByRole('textbox');
      
      fireEvent.change(textarea, { target: { value: '123456' } });
      expect(textarea).toHaveAttribute('maxlength', '5');
    });

    it('should call onFocus when focused', () => {
      const onFocus = vi.fn();
      render(<Textarea onFocus={onFocus} />);
      fireEvent.focus(screen.getByRole('textbox'));
      expect(onFocus).toHaveBeenCalled();
    });

    it('should call onBlur when blurred', () => {
      const onBlur = vi.fn();
      render(<Textarea onBlur={onBlur} />);
      fireEvent.blur(screen.getByRole('textbox'));
      expect(onBlur).toHaveBeenCalled();
    });
  });

  describe('Resizing', () => {
    it('should render with different resize options', () => {
      const { rerender } = render(<Textarea resize="none" />);
      expect(screen.getByRole('textbox')).toBeInTheDocument();

      rerender(<Textarea resize="both" />);
      expect(screen.getByRole('textbox')).toBeInTheDocument();

      rerender(<Textarea resize="vertical" />);
      expect(screen.getByRole('textbox')).toBeInTheDocument();

      rerender(<Textarea resize="horizontal" />);
      expect(screen.getByRole('textbox')).toBeInTheDocument();
    });
  });

  describe('Rows and Height', () => {
    it('should respect rows prop', () => {
      render(<Textarea rows={10} />);
      expect(screen.getByRole('textbox')).toHaveAttribute('rows', '10');
    });

    it('should auto resize when autoResize is true', () => {
      render(<Textarea autoResize />);
      expect(screen.getByRole('textbox')).toBeInTheDocument();
    });
  });

  describe('Accessibility', () => {
    it('should have correct ARIA attributes', () => {
      render(<Textarea label="Message" required />);
      const textarea = screen.getByRole('textbox');
      expect(textarea).toHaveAttribute('aria-required', 'true');
      expect(textarea).toHaveAttribute('aria-label', 'Message');
    });

    it('should associate label with textarea', () => {
      render(<Textarea label="Description" id="description" />);
      const label = screen.getByText('Description');
      const textarea = screen.getByRole('textbox');
      expect(label).toHaveAttribute('for', 'description');
      expect(textarea).toHaveAttribute('id', 'description');
    });
  });

  describe('Styling', () => {
    it('should apply custom className', () => {
      render(<Textarea className="custom-textarea" />);
      expect(screen.getByRole('textbox')).toHaveClass('custom-textarea');
    });
  });
});
