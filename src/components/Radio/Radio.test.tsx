import { describe, it, expect, vi, fireEvent } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Radio, RadioGroup } from './Radio';

describe('Radio', () => {
  describe('Rendering', () => {
    it('should render with default props', () => {
      render(<Radio value="option1" label="Option 1" />);
      expect(screen.getByLabelText('Option 1')).toBeInTheDocument();
    });

    it('should render with different variants', () => {
      const { rerender } = render(<Radio value="option1" label="Option 1" variant="default" />);
      expect(screen.getByLabelText('Option 1')).toBeInTheDocument();

      rerender(<Radio value="option1" label="Option 1" variant="primary" />);
      expect(screen.getByLabelText('Option 1')).toBeInTheDocument();
    });

    it('should render with different sizes', () => {
      const { rerender } = render(<Radio value="option1" label="Option 1" size="sm" />);
      expect(screen.getByLabelText('Option 1')).toBeInTheDocument();

      rerender(<Radio value="option1" label="Option 1" size="md" />);
      expect(screen.getByLabelText('Option 1')).toBeInTheDocument();

      rerender(<Radio value="option1" label="Option 1" size="lg" />);
      expect(screen.getByLabelText('Option 1')).toBeInTheDocument();
    });

    it('should render with description', () => {
      render(<Radio value="option1" label="Option 1" description="This is option 1" />);
      expect(screen.getByText('This is option 1')).toBeInTheDocument();
    });

    it('should render in disabled state', () => {
      render(<Radio value="option1" label="Option 1" disabled />);
      expect(screen.getByLabelText('Option 1')).toBeDisabled();
    });

    it('should render in checked state', () => {
      render(<Radio value="option1" label="Option 1" checked />);
      expect(screen.getByLabelText('Option 1')).toBeChecked();
    });
  });

  describe('Interaction', () => {
    it('should call onChange when clicked', () => {
      const onChange = vi.fn();
      render(<Radio value="option1" label="Option 1" onChange={onChange} />);
      fireEvent.click(screen.getByLabelText('Option 1'));
      expect(onChange).toHaveBeenCalled();
    });

    it('should not call onChange when disabled', () => {
      const onChange = vi.fn();
      render(<Radio value="option1" label="Option 1" disabled onChange={onChange} />);
      fireEvent.click(screen.getByLabelText('Option 1'));
      expect(onChange).not.toHaveBeenCalled();
    });
  });

  describe('Accessibility', () => {
    it('should have correct ARIA attributes', () => {
      render(<Radio value="option1" label="Option 1" />);
      const radio = screen.getByLabelText('Option 1');
      expect(radio).toHaveAttribute('type', 'radio');
      expect(radio).toHaveAttribute('role', 'radio');
    });
  });
});

describe('RadioGroup', () => {
  describe('Rendering', () => {
    it('should render radio group with options', () => {
      const options = [
        { value: 'option1', label: 'Option 1' },
        { value: 'option2', label: 'Option 2' },
        { value: 'option3', label: 'Option 3' },
      ];
      render(<RadioGroup options={options} defaultValue="option1" />);
      expect(screen.getByLabelText('Option 1')).toBeInTheDocument();
      expect(screen.getByLabelText('Option 2')).toBeInTheDocument();
      expect(screen.getByLabelText('Option 3')).toBeInTheDocument();
    });

    it('should render with label', () => {
      const options = [
        { value: 'option1', label: 'Option 1' },
        { value: 'option2', label: 'Option 2' },
      ];
      render(<RadioGroup options={options} label="Choose an option" defaultValue="option1" />);
      expect(screen.getByText('Choose an option')).toBeInTheDocument();
    });

    it('should render with helper text', () => {
      const options = [
        { value: 'option1', label: 'Option 1' },
        { value: 'option2', label: 'Option 2' },
      ];
      render(<RadioGroup options={options} helperText="Please select one" defaultValue="option1" />);
      expect(screen.getByText('Please select one')).toBeInTheDocument();
    });

    it('should render with error state', () => {
      const options = [
        { value: 'option1', label: 'Option 1' },
        { value: 'option2', label: 'Option 2' },
      ];
      render(<RadioGroup options={options} error="Selection is required" defaultValue="option1" />);
      expect(screen.getByText('Selection is required')).toBeInTheDocument();
    });

    it('should render in disabled state', () => {
      const options = [
        { value: 'option1', label: 'Option 1' },
        { value: 'option2', label: 'Option 2' },
      ];
      render(<RadioGroup options={options} disabled defaultValue="option1" />);
      expect(screen.getByLabelText('Option 1')).toBeDisabled();
      expect(screen.getByLabelText('Option 2')).toBeDisabled();
    });

    it('should render with horizontal layout', () => {
      const options = [
        { value: 'option1', label: 'Option 1' },
        { value: 'option2', label: 'Option 2' },
      ];
      render(<RadioGroup options={options} orientation="horizontal" defaultValue="option1" />);
      expect(screen.getByLabelText('Option 1')).toBeInTheDocument();
    });
  });

  describe('Value Handling', () => {
    it('should use defaultValue', () => {
      const options = [
        { value: 'option1', label: 'Option 1' },
        { value: 'option2', label: 'Option 2' },
      ];
      render(<RadioGroup options={options} defaultValue="option2" />);
      expect(screen.getByLabelText('Option 2')).toBeChecked();
    });

    it('should use controlled value', () => {
      const options = [
        { value: 'option1', label: 'Option 1' },
        { value: 'option2', label: 'Option 2' },
      ];
      render(<RadioGroup options={options} value="option1" onValueChange={() => {}} />);
      expect(screen.getByLabelText('Option 1')).toBeChecked();
    });

    it('should call onValueChange when selection changes', () => {
      const onValueChange = vi.fn();
      const options = [
        { value: 'option1', label: 'Option 1' },
        { value: 'option2', label: 'Option 2' },
      ];
      render(<RadioGroup options={options} defaultValue="option1" onValueChange={onValueChange} />);
      fireEvent.click(screen.getByLabelText('Option 2'));
      expect(onValueChange).toHaveBeenCalledWith('option2');
    });
  });

  describe('Accessibility', () => {
    it('should have correct role and attributes', () => {
      const options = [
        { value: 'option1', label: 'Option 1' },
        { value: 'option2', label: 'Option 2' },
      ];
      render(<RadioGroup options={options} label="Choose an option" defaultValue="option1" />);
      const group = screen.getByRole('radiogroup');
      expect(group).toBeInTheDocument();
      expect(group).toHaveAttribute('aria-label', 'Choose an option');
    });
  });
});
