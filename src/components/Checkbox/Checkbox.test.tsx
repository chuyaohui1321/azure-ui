import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { Checkbox } from './Checkbox';

describe('Checkbox', () => {
  describe('Rendering', () => {
    it('should render checkbox element', () => {
      render(<Checkbox />);
      expect(screen.getByRole('checkbox')).toBeInTheDocument();
    });

    it('should render with label when children are provided', () => {
      render(<Checkbox>Accept terms</Checkbox>);
      expect(screen.getByText('Accept terms')).toBeInTheDocument();
    });
  });

  describe('Interactions', () => {
    it('should toggle checked state when clicked', () => {
      render(<Checkbox>Click me</Checkbox>);
      const checkbox = screen.getByRole('checkbox');
      
      expect(checkbox).not.toBeChecked();
      fireEvent.click(checkbox);
      expect(checkbox).toBeChecked();
      fireEvent.click(checkbox);
      expect(checkbox).not.toBeChecked();
    });

    it('should call onChange handler when clicked', () => {
      const handleChange = vi.fn();
      render(<Checkbox onChange={handleChange}>Change</Checkbox>);
      
      fireEvent.click(screen.getByRole('checkbox'));
      expect(handleChange).toHaveBeenCalledTimes(1);
    });

    it('should update checked state when defaultChecked is set', () => {
      render(<Checkbox defaultChecked>Default checked</Checkbox>);
      const checkbox = screen.getByRole('checkbox');
      expect(checkbox).toBeChecked();
    });

    it('should be controlled by checked prop', () => {
      const handleChange = vi.fn();
      render(<Checkbox checked={true} onChange={handleChange}>Controlled</Checkbox>);
      const checkbox = screen.getByRole('checkbox');
      
      expect(checkbox).toBeChecked();
      fireEvent.click(checkbox);
      expect(handleChange).toHaveBeenCalledTimes(1);
    });
  });

  describe('States', () => {
    it('should be disabled when disabled prop is true', () => {
      render(<Checkbox disabled>Disabled</Checkbox>);
      const checkbox = screen.getByRole('checkbox');
      expect(checkbox).toBeDisabled();
    });

    it('should not toggle when disabled', () => {
      const handleChange = vi.fn();
      render(<Checkbox disabled onChange={handleChange}>Disabled</Checkbox>);
      const checkbox = screen.getByRole('checkbox');
      
      fireEvent.click(checkbox);
      expect(handleChange).not.toHaveBeenCalled();
    });

    it('should show indeterminate state', () => {
      render(<Checkbox indeterminate>Indeterminate</Checkbox>);
      const checkbox = screen.getByRole('checkbox');
      expect(checkbox).toHaveAttribute('data-state', 'indeterminate');
    });

    it('should have required attribute when required', () => {
      render(<Checkbox required>Required</Checkbox>);
      const checkbox = screen.getByRole('checkbox');
      expect(checkbox).toBeRequired();
    });
  });

  describe('Accessibility', () => {
    it('should be focusable', () => {
      render(<Checkbox>Focusable</Checkbox>);
      const checkbox = screen.getByRole('checkbox');
      checkbox.focus();
      expect(checkbox).toHaveFocus();
    });

    it('should toggle on space key', () => {
      render(<Checkbox>Space toggle</Checkbox>);
      const checkbox = screen.getByRole('checkbox');
      
      checkbox.focus();
      fireEvent.keyDown(checkbox, { key: ' ' });
      expect(checkbox).toBeChecked();
    });

    it('should accept id attribute', () => {
      render(<Checkbox id="accept-terms">Terms</Checkbox>);
      const checkbox = screen.getByRole('checkbox');
      expect(checkbox).toHaveAttribute('id', 'accept-terms');
    });

    it('should accept name attribute', () => {
      render(<Checkbox name="terms">Terms</Checkbox>);
      const checkbox = screen.getByRole('checkbox');
      expect(checkbox).toHaveAttribute('name', 'terms');
    });
  });

  describe('Customization', () => {
    it('should accept custom className', () => {
      render(<Checkbox className="custom-checkbox">Custom</Checkbox>);
      const checkbox = screen.getByRole('checkbox').closest('label');
      expect(checkbox).toHaveClass('custom-checkbox');
    });

    it('should accept custom classNames object', () => {
      render(
        <Checkbox 
          classNames={{
            root: 'root-class',
            checkbox: 'checkbox-class',
            label: 'label-class'
          }}
        >
          Custom classes
        </Checkbox>
      );
      const label = screen.getByText('Custom classes');
      expect(label).toHaveClass('label-class');
    });
  });
});
