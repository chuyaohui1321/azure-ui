import { describe, it, expect, vi, fireEvent } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { Select } from './Select';

describe('Select', () => {
  const options = [
    { value: 'option1', label: 'Option 1' },
    { value: 'option2', label: 'Option 2' },
    { value: 'option3', label: 'Option 3' },
  ];

  describe('Rendering', () => {
    it('should render with default props', () => {
      render(<Select options={options} placeholder="Select an option" />);
      expect(screen.getByText('Select an option')).toBeInTheDocument();
    });

    it('should render with different variants', () => {
      const { rerender } = render(<Select options={options} variant="default" />);
      expect(screen.getByRole('combobox')).toBeInTheDocument();

      rerender(<Select options={options} variant="primary" />);
      expect(screen.getByRole('combobox')).toBeInTheDocument();

      rerender(<Select options={options} variant="outline" />);
      expect(screen.getByRole('combobox')).toBeInTheDocument();

      rerender(<Select options={options} variant="filled" />);
      expect(screen.getByRole('combobox')).toBeInTheDocument();
    });

    it('should render with different sizes', () => {
      const { rerender } = render(<Select options={options} size="sm" />);
      expect(screen.getByRole('combobox')).toBeInTheDocument();

      rerender(<Select options={options} size="md" />);
      expect(screen.getByRole('combobox')).toBeInTheDocument();

      rerender(<Select options={options} size="lg" />);
      expect(screen.getByRole('combobox')).toBeInTheDocument();
    });

    it('should render with label', () => {
      render(<Select options={options} label="Select" />);
      expect(screen.getByText('Select')).toBeInTheDocument();
    });

    it('should render with helper text', () => {
      render(<Select options={options} helperText="Please select an option" />);
      expect(screen.getByText('Please select an option')).toBeInTheDocument();
    });

    it('should render with error state', () => {
      render(<Select options={options} error="Selection is required" />);
      expect(screen.getByText('Selection is required')).toBeInTheDocument();
    });

    it('should render in disabled state', () => {
      render(<Select options={options} disabled />);
      expect(screen.getByRole('combobox')).toBeDisabled();
    });

    it('should render with selected value', () => {
      render(<Select options={options} value="option2" />);
      expect(screen.getByText('Option 2')).toBeInTheDocument();
    });

    it('should render with disabled options', () => {
      const disabledOptions = [
        ...options,
        { value: 'option4', label: 'Option 4', disabled: true },
      ];
      render(<Select options={disabledOptions} />);
      fireEvent.click(screen.getByRole('combobox'));
      expect(screen.getByText('Option 4')).toBeInTheDocument();
    });
  });

  describe('Interaction', () => {
    it('should open dropdown when clicked', async () => {
      render(<Select options={options} />);
      fireEvent.click(screen.getByRole('combobox'));
      await waitFor(() => {
        expect(screen.getByText('Option 1')).toBeInTheDocument();
      });
    });

    it('should select an option', async () => {
      const onValueChange = vi.fn();
      render(<Select options={options} onValueChange={onValueChange} />);
      
      fireEvent.click(screen.getByRole('combobox'));
      await waitFor(() => {
        fireEvent.click(screen.getByText('Option 2'));
      });
      
      expect(onValueChange).toHaveBeenCalledWith('option2');
    });

    it('should close dropdown after selection', async () => {
      render(<Select options={options} />);
      
      fireEvent.click(screen.getByRole('combobox'));
      await waitFor(() => {
        fireEvent.click(screen.getByText('Option 2'));
      });
      
      await waitFor(() => {
        expect(screen.queryByText('Option 1')).not.toBeInTheDocument();
      });
    });

    it('should call onOpenChange when dropdown opens/closes', async () => {
      const onOpenChange = vi.fn();
      render(<Select options={options} onOpenChange={onOpenChange} />);
      
      fireEvent.click(screen.getByRole('combobox'));
      expect(onOpenChange).toHaveBeenCalledWith(true);
    });
  });

  describe('Search', () => {
    it('should render search input when searchable', async () => {
      render(<Select options={options} searchable placeholder="Search..." />);
      fireEvent.click(screen.getByRole('combobox'));
      await waitFor(() => {
        expect(screen.getByPlaceholderText('Search...')).toBeInTheDocument();
      });
    });

    it('should filter options based on search', async () => {
      render(<Select options={options} searchable />);
      
      fireEvent.click(screen.getByRole('combobox'));
      await waitFor(() => {
        const searchInput = screen.getByPlaceholderText('Search...');
        fireEvent.change(searchInput, { target: { value: '2' } });
      });
      
      expect(screen.getByText('Option 2')).toBeInTheDocument();
      expect(screen.queryByText('Option 1')).not.toBeInTheDocument();
    });
  });

  describe('Multi-select', () => {
    it('should render with multiple selection', () => {
      render(<Select options={options} multiple value={['option1', 'option2']} />);
      expect(screen.getByText('Option 1')).toBeInTheDocument();
      expect(screen.getByText('Option 2')).toBeInTheDocument();
    });

    it('should select multiple options', async () => {
      const onValueChange = vi.fn();
      render(<Select options={options} multiple onValueChange={onValueChange} />);
      
      fireEvent.click(screen.getByRole('combobox'));
      await waitFor(() => {
        fireEvent.click(screen.getByText('Option 1'));
        fireEvent.click(screen.getByText('Option 2'));
      });
      
      expect(onValueChange).toHaveBeenCalled();
    });
  });

  describe('Accessibility', () => {
    it('should have correct ARIA attributes', () => {
      render(<Select options={options} label="Select an option" />);
      const select = screen.getByRole('combobox');
      expect(select).toHaveAttribute('aria-haspopup', 'listbox');
      expect(select).toHaveAttribute('aria-label', 'Select an option');
    });
  });
});
