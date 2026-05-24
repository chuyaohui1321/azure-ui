import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { Input } from './Input';

describe('Input', () => {
  describe('Rendering', () => {
    it('should render input element', () => {
      render(<Input placeholder="Enter text" />);
      expect(screen.getByPlaceholderText('Enter text')).toBeInTheDocument();
    });

    it('should render with label when provided', () => {
      render(<Input label="Email" placeholder="Enter your email" />);
      expect(screen.getByText('Email')).toBeInTheDocument();
    });

    it('should render with help text when provided', () => {
      render(<Input helpText="Enter a valid email" />);
      expect(screen.getByText('Enter a valid email')).toBeInTheDocument();
    });

    it('should render with error message when error is provided', () => {
      render(<Input error="Email is required" />);
      expect(screen.getByText('Email is required')).toBeInTheDocument();
    });
  });

  describe('Types', () => {
    it('should render with text type', () => {
      render(<Input type="text" placeholder="Text" />);
      const input = screen.getByPlaceholderText('Text');
      expect(input).toHaveAttribute('type', 'text');
    });

    it('should render with email type', () => {
      render(<Input type="email" placeholder="Email" />);
      const input = screen.getByPlaceholderText('Email');
      expect(input).toHaveAttribute('type', 'email');
    });

    it('should render with password type', () => {
      render(<Input type="password" placeholder="Password" />);
      const input = screen.getByPlaceholderText('Password');
      expect(input).toHaveAttribute('type', 'password');
    });

    it('should render with number type', () => {
      render(<Input type="number" placeholder="Number" />);
      const input = screen.getByPlaceholderText('Number');
      expect(input).toHaveAttribute('type', 'number');
    });

    it('should render with tel type', () => {
      render(<Input type="tel" placeholder="Phone" />);
      const input = screen.getByPlaceholderText('Phone');
      expect(input).toHaveAttribute('type', 'tel');
    });
  });

  describe('Interactions', () => {
    it('should update value when user types', () => {
      render(<Input placeholder="Type here" />);
      const input = screen.getByPlaceholderText('Type here');
      
      fireEvent.change(input, { target: { value: 'Hello World' } });
      expect(input).toHaveValue('Hello World');
    });

    it('should call onChange handler when value changes', () => {
      const handleChange = vi.fn();
      render(<Input onChange={handleChange} />);
      const input = screen.getByRole('textbox');
      
      fireEvent.change(input, { target: { value: 'test' } });
      expect(handleChange).toHaveBeenCalledTimes(1);
    });

    it('should call onFocus handler when focused', () => {
      const handleFocus = vi.fn();
      render(<Input onFocus={handleFocus} />);
      const input = screen.getByRole('textbox');
      
      fireEvent.focus(input);
      expect(handleFocus).toHaveBeenCalledTimes(1);
    });

    it('should call onBlur handler when blurred', () => {
      const handleBlur = vi.fn();
      render(<Input onBlur={handleBlur} />);
      const input = screen.getByRole('textbox');
      
      fireEvent.focus(input);
      fireEvent.blur(input);
      expect(handleBlur).toHaveBeenCalledTimes(1);
    });
  });

  describe('States', () => {
    it('should be disabled when disabled prop is true', () => {
      render(<Input disabled placeholder="Disabled" />);
      const input = screen.getByPlaceholderText('Disabled');
      expect(input).toBeDisabled();
    });

    it('should be read-only when readOnly prop is true', () => {
      render(<Input readOnly placeholder="Read only" />);
      const input = screen.getByPlaceholderText('Read only');
      expect(input).toHaveAttribute('readonly');
    });

    it('should have required attribute when required', () => {
      render(<Input required placeholder="Required" />);
      const input = screen.getByPlaceholderText('Required');
      expect(input).toBeRequired();
    });

    it('should show clear button when clearable and has value', () => {
      render(<Input clearable defaultValue="Value" />);
      const clearButton = screen.getByRole('button', { name: /clear/i });
      expect(clearButton).toBeInTheDocument();
    });

    it('should clear value when clear button is clicked', () => {
      const handleChange = vi.fn();
      render(<Input clearable defaultValue="Value" onChange={handleChange} />);
      const clearButton = screen.getByRole('button', { name: /clear/i });
      
      fireEvent.click(clearButton);
      expect(handleChange).toHaveBeenCalled();
    });
  });

  describe('Sizes', () => {
    it('should apply sm size styles', () => {
      render(<Input size="sm" placeholder="Small" />);
      const input = screen.getByPlaceholderText('Small');
      expect(input).toHaveClass('h-8');
    });

    it('should apply md size styles', () => {
      render(<Input size="md" placeholder="Medium" />);
      const input = screen.getByPlaceholderText('Medium');
      expect(input).toHaveClass('h-10');
    });

    it('should apply lg size styles', () => {
      render(<Input size="lg" placeholder="Large" />);
      const input = screen.getByPlaceholderText('Large');
      expect(input).toHaveClass('h-12');
    });
  });

  describe('Icons', () => {
    it('should render left icon when provided', () => {
      const LeftIcon = () => <span data-testid="left-icon">Left</span>;
      render(<Input leftIcon={<LeftIcon />} />);
      expect(screen.getByTestId('left-icon')).toBeInTheDocument();
    });

    it('should render right icon when provided', () => {
      const RightIcon = () => <span data-testid="right-icon">Right</span>;
      render(<Input rightIcon={<RightIcon />} />);
      expect(screen.getByTestId('right-icon')).toBeInTheDocument();
    });
  });

  describe('Accessibility', () => {
    it('should be focusable', () => {
      render(<Input />);
      const input = screen.getByRole('textbox');
      input.focus();
      expect(input).toHaveFocus();
    });

    it('should have correct aria attributes when error', () => {
      render(<Input error="Error message" />);
      const input = screen.getByRole('textbox');
      expect(input).toHaveAttribute('aria-invalid', 'true');
    });

    it('should link label to input', () => {
      render(<Input label="Email" id="email-input" />);
      const label = screen.getByText('Email');
      const input = screen.getByLabelText('Email');
      expect(label).toHaveAttribute('for', 'email-input');
      expect(input).toHaveAttribute('id', 'email-input');
    });
  });

  describe('Customization', () => {
    it('should accept custom className', () => {
      render(<Input className="custom-input" />);
      const container = screen.getByTestId('input-container');
      expect(container).toHaveClass('custom-input');
    });
  });
});
