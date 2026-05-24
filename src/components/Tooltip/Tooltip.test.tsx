import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Tooltip } from './Tooltip';

describe('Tooltip', () => {
  describe('Rendering', () => {
    it('should render tooltip with trigger', () => {
      render(
        <Tooltip content="Tooltip content">
          <button>Hover me</button>
        </Tooltip>
      );
      expect(screen.getByText('Hover me')).toBeInTheDocument();
    });

    it('should not show tooltip initially', () => {
      render(
        <Tooltip content="Tooltip content">
          <button>Hover me</button>
        </Tooltip>
      );
      expect(screen.queryByText('Tooltip content')).not.toBeVisible();
    });
  });

  describe('Interactions', () => {
    it('should show tooltip on hover', async () => {
      render(
        <Tooltip content="Tooltip content">
          <button>Hover me</button>
        </Tooltip>
      );
      
      const trigger = screen.getByText('Hover me');
      fireEvent.mouseEnter(trigger);
      
      await waitFor(() => {
        expect(screen.getByText('Tooltip content')).toBeVisible();
      });
    });

    it('should hide tooltip on mouse leave', async () => {
      render(
        <Tooltip content="Tooltip content">
          <button>Hover me</button>
        </Tooltip>
      );
      
      const trigger = screen.getByText('Hover me');
      fireEvent.mouseEnter(trigger);
      
      await waitFor(() => {
        expect(screen.getByText('Tooltip content')).toBeVisible();
      });
      
      fireEvent.mouseLeave(trigger);
      
      await waitFor(() => {
        expect(screen.queryByText('Tooltip content')).not.toBeVisible();
      });
    });

    it('should show tooltip on focus', async () => {
      render(
        <Tooltip content="Tooltip content">
          <button>Focus me</button>
        </Tooltip>
      );
      
      const trigger = screen.getByText('Focus me');
      fireEvent.focus(trigger);
      
      await waitFor(() => {
        expect(screen.getByText('Tooltip content')).toBeVisible();
      });
    });

    it('should hide tooltip on blur', async () => {
      render(
        <Tooltip content="Tooltip content">
          <button>Focus me</button>
        </Tooltip>
      );
      
      const trigger = screen.getByText('Focus me');
      fireEvent.focus(trigger);
      
      await waitFor(() => {
        expect(screen.getByText('Tooltip content')).toBeVisible();
      });
      
      fireEvent.blur(trigger);
      
      await waitFor(() => {
        expect(screen.queryByText('Tooltip content')).not.toBeVisible();
      });
    });

    it('should show tooltip on click when trigger is click', async () => {
      render(
        <Tooltip content="Tooltip content" trigger="click">
          <button>Click me</button>
        </Tooltip>
      );
      
      const trigger = screen.getByText('Click me');
      fireEvent.click(trigger);
      
      await waitFor(() => {
        expect(screen.getByText('Tooltip content')).toBeVisible();
      });
    });

    it('should hide tooltip on second click when trigger is click', async () => {
      render(
        <Tooltip content="Tooltip content" trigger="click">
          <button>Click me</button>
        </Tooltip>
      );
      
      const trigger = screen.getByText('Click me');
      fireEvent.click(trigger);
      
      await waitFor(() => {
        expect(screen.getByText('Tooltip content')).toBeVisible();
      });
      
      fireEvent.click(trigger);
      
      await waitFor(() => {
        expect(screen.queryByText('Tooltip content')).not.toBeVisible();
      });
    });
  });

  describe('Positions', () => {
    it('should render tooltip at top position', async () => {
      render(
        <Tooltip content="Top tooltip" position="top">
          <button>Hover me</button>
        </Tooltip>
      );
      
      const trigger = screen.getByText('Hover me');
      fireEvent.mouseEnter(trigger);
      
      await waitFor(() => {
        const tooltip = screen.getByTestId('tooltip');
        expect(tooltip).toHaveClass('bottom-full');
      });
    });

    it('should render tooltip at bottom position', async () => {
      render(
        <Tooltip content="Bottom tooltip" position="bottom">
          <button>Hover me</button>
        </Tooltip>
      );
      
      const trigger = screen.getByText('Hover me');
      fireEvent.mouseEnter(trigger);
      
      await waitFor(() => {
        const tooltip = screen.getByTestId('tooltip');
        expect(tooltip).toHaveClass('top-full');
      });
    });

    it('should render tooltip at left position', async () => {
      render(
        <Tooltip content="Left tooltip" position="left">
          <button>Hover me</button>
        </Tooltip>
      );
      
      const trigger = screen.getByText('Hover me');
      fireEvent.mouseEnter(trigger);
      
      await waitFor(() => {
        const tooltip = screen.getByTestId('tooltip');
        expect(tooltip).toHaveClass('right-full');
      });
    });

    it('should render tooltip at right position', async () => {
      render(
        <Tooltip content="Right tooltip" position="right">
          <button>Hover me</button>
        </Tooltip>
      );
      
      const trigger = screen.getByText('Hover me');
      fireEvent.mouseEnter(trigger);
      
      await waitFor(() => {
        const tooltip = screen.getByTestId('tooltip');
        expect(tooltip).toHaveClass('left-full');
      });
    });
  });

  describe('Variants', () => {
    it('should apply default variant styles', async () => {
      render(
        <Tooltip content="Default tooltip" variant="default">
          <button>Hover me</button>
        </Tooltip>
      );
      
      const trigger = screen.getByText('Hover me');
      fireEvent.mouseEnter(trigger);
      
      await waitFor(() => {
        const tooltip = screen.getByTestId('tooltip');
        expect(tooltip).toHaveClass('bg-gray-800');
      });
    });

    it('should apply primary variant styles', async () => {
      render(
        <Tooltip content="Primary tooltip" variant="primary">
          <button>Hover me</button>
        </Tooltip>
      );
      
      const trigger = screen.getByText('Hover me');
      fireEvent.mouseEnter(trigger);
      
      await waitFor(() => {
        const tooltip = screen.getByTestId('tooltip');
        expect(tooltip).toHaveClass('bg-azure-600');
      });
    });

    it('should apply success variant styles', async () => {
      render(
        <Tooltip content="Success tooltip" variant="success">
          <button>Hover me</button>
        </Tooltip>
      );
      
      const trigger = screen.getByText('Hover me');
      fireEvent.mouseEnter(trigger);
      
      await waitFor(() => {
        const tooltip = screen.getByTestId('tooltip');
        expect(tooltip).toHaveClass('bg-green-600');
      });
    });

    it('should apply warning variant styles', async () => {
      render(
        <Tooltip content="Warning tooltip" variant="warning">
          <button>Hover me</button>
        </Tooltip>
      );
      
      const trigger = screen.getByText('Hover me');
      fireEvent.mouseEnter(trigger);
      
      await waitFor(() => {
        const tooltip = screen.getByTestId('tooltip');
        expect(tooltip).toHaveClass('bg-yellow-600');
      });
    });

    it('should apply error variant styles', async () => {
      render(
        <Tooltip content="Error tooltip" variant="error">
          <button>Hover me</button>
        </Tooltip>
      );
      
      const trigger = screen.getByText('Hover me');
      fireEvent.mouseEnter(trigger);
      
      await waitFor(() => {
        const tooltip = screen.getByTestId('tooltip');
        expect(tooltip).toHaveClass('bg-red-600');
      });
    });
  });

  describe('Delays', () => {
    it('should respect show delay', async () => {
      render(
        <Tooltip content="Delayed tooltip" showDelay={500}>
          <button>Hover me</button>
        </Tooltip>
      );
      
      const trigger = screen.getByText('Hover me');
      fireEvent.mouseEnter(trigger);
      
      // Should not show immediately
      expect(screen.queryByText('Delayed tooltip')).not.toBeVisible();
    });

    it('should respect hide delay', async () => {
      render(
        <Tooltip content="Delayed hide tooltip" hideDelay={500}>
          <button>Hover me</button>
        </Tooltip>
      );
      
      const trigger = screen.getByText('Hover me');
      fireEvent.mouseEnter(trigger);
      
      await waitFor(() => {
        expect(screen.getByText('Delayed hide tooltip')).toBeVisible();
      });
      
      fireEvent.mouseLeave(trigger);
      // Should not hide immediately
      expect(screen.getByText('Delayed hide tooltip')).toBeVisible();
    });
  });

  describe('Customization', () => {
    it('should accept custom className', async () => {
      render(
        <Tooltip content="Custom tooltip" className="custom-tooltip">
          <button>Hover me</button>
        </Tooltip>
      );
      
      const trigger = screen.getByText('Hover me');
      fireEvent.mouseEnter(trigger);
      
      await waitFor(() => {
        const tooltip = screen.getByTestId('tooltip');
        expect(tooltip).toHaveClass('custom-tooltip');
      });
    });

    it('should render with arrow by default', async () => {
      render(
        <Tooltip content="Tooltip with arrow">
          <button>Hover me</button>
        </Tooltip>
      );
      
      const trigger = screen.getByText('Hover me');
      fireEvent.mouseEnter(trigger);
      
      await waitFor(() => {
        expect(screen.getByTestId('tooltip-arrow')).toBeInTheDocument();
      });
    });

    it('should not render arrow when disabled', async () => {
      render(
        <Tooltip content="Tooltip without arrow" arrow={false}>
          <button>Hover me</button>
        </Tooltip>
      );
      
      const trigger = screen.getByText('Hover me');
      fireEvent.mouseEnter(trigger);
      
      await waitFor(() => {
        expect(screen.queryByTestId('tooltip-arrow')).not.toBeInTheDocument();
      });
    });
  });

  describe('Accessibility', () => {
    it('should have correct ARIA attributes', async () => {
      render(
        <Tooltip content="Accessible tooltip">
          <button>Hover me</button>
        </Tooltip>
      );
      
      const trigger = screen.getByText('Hover me');
      fireEvent.mouseEnter(trigger);
      
      await waitFor(() => {
        const tooltip = screen.getByTestId('tooltip');
        expect(tooltip).toHaveAttribute('role', 'tooltip');
      });
    });

    it('should have aria-describedby on trigger', async () => {
      render(
        <Tooltip content="Accessible tooltip">
          <button>Hover me</button>
        </Tooltip>
      );
      
      const trigger = screen.getByText('Hover me');
      expect(trigger).toHaveAttribute('aria-describedby');
    });
  });
});
