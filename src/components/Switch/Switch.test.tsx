import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { Switch } from './Switch';

describe('Switch', () => {
  describe('Rendering', () => {
    it('should render switch element', () => {
      render(<Switch />);
      expect(screen.getByRole('switch')).toBeInTheDocument();
    });

    it('should render with label when children are provided', () => {
      render(<Switch>Enable notifications</Switch>);
      expect(screen.getByText('Enable notifications')).toBeInTheDocument();
    });
  });

  describe('Interactions', () => {
    it('should toggle checked state when clicked', () => {
      render(<Switch>Toggle</Switch>);
      const switchEl = screen.getByRole('switch');
      
      expect(switchEl).not.toBeChecked();
      fireEvent.click(switchEl);
      expect(switchEl).toBeChecked();
      fireEvent.click(switchEl);
      expect(switchEl).not.toBeChecked();
    });

    it('should call onChange handler when toggled', () => {
      const handleChange = vi.fn();
      render(<Switch onChange={handleChange}>Change</Switch>);
      
      fireEvent.click(screen.getByRole('switch'));
      expect(handleChange).toHaveBeenCalledTimes(1);
    });

    it('should start in checked state with defaultChecked', () => {
      render(<Switch defaultChecked>On by default</Switch>);
      const switchEl = screen.getByRole('switch');
      expect(switchEl).toBeChecked();
    });

    it('should be controlled by checked prop', () => {
      const handleChange = vi.fn();
      render(<Switch checked={true} onChange={handleChange}>Controlled</Switch>);
      const switchEl = screen.getByRole('switch');
      
      expect(switchEl).toBeChecked();
      fireEvent.click(switchEl);
      expect(handleChange).toHaveBeenCalledTimes(1);
    });
  });

  describe('States', () => {
    it('should be disabled when disabled prop is true', () => {
      render(<Switch disabled>Disabled</Switch>);
      const switchEl = screen.getByRole('switch');
      expect(switchEl).toBeDisabled();
    });

    it('should not toggle when disabled', () => {
      const handleChange = vi.fn();
      render(<Switch disabled onChange={handleChange}>Disabled</Switch>);
      const switchEl = screen.getByRole('switch');
      
      fireEvent.click(switchEl);
      expect(handleChange).not.toHaveBeenCalled();
    });

    it('should show loading state', () => {
      render(<Switch loading>Loading</Switch>);
      const switchEl = screen.getByRole('switch');
      expect(switchEl).toBeDisabled();
    });
  });

  describe('Sizes', () => {
    it('should apply default size', () => {
      render(<Switch>Default</Switch>);
      const switchEl = screen.getByRole('switch').closest('label');
      expect(switchEl).toHaveClass('h-6');
    });

    it('should apply small size', () => {
      render(<Switch size="sm">Small</Switch>);
      const switchEl = screen.getByRole('switch').closest('label');
      expect(switchEl).toHaveClass('h-5');
    });

    it('should apply large size', () => {
      render(<Switch size="lg">Large</Switch>);
      const switchEl = screen.getByRole('switch').closest('label');
      expect(switchEl).toHaveClass('h-7');
    });
  });

  describe('Accessibility', () => {
    it('should have role="switch"', () => {
      render(<Switch>Switch</Switch>);
      expect(screen.getByRole('switch')).toBeInTheDocument();
    });

    it('should have correct aria-checked state', () => {
      render(<Switch defaultChecked>Checked</Switch>);
      const switchEl = screen.getByRole('switch');
      expect(switchEl).toHaveAttribute('aria-checked', 'true');
    });

    it('should be focusable', () => {
      render(<Switch>Focusable</Switch>);
      const switchEl = screen.getByRole('switch');
      switchEl.focus();
      expect(switchEl).toHaveFocus();
    });

    it('should toggle on space key', () => {
      render(<Switch>Space toggle</Switch>);
      const switchEl = screen.getByRole('switch');
      
      switchEl.focus();
      fireEvent.keyDown(switchEl, { key: ' ' });
      expect(switchEl).toBeChecked();
    });
  });

  describe('Customization', () => {
    it('should accept custom className', () => {
      render(<Switch className="custom-switch">Custom</Switch>);
      const switchEl = screen.getByRole('switch').closest('label');
      expect(switchEl).toHaveClass('custom-switch');
    });

    it('should accept custom classNames object', () => {
      render(
        <Switch 
          classNames={{
            root: 'root-class',
            switch: 'switch-class',
            thumb: 'thumb-class',
            label: 'label-class'
          }}
        >
          Custom classes
        </Switch>
      );
      const label = screen.getByText('Custom classes');
      expect(label).toHaveClass('label-class');
    });
  });
});
