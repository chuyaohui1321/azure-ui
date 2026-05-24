import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { Button, ButtonGroup } from './Button';

describe('ButtonGroup', () => {
  describe('Rendering', () => {
    it('should render button group with buttons', () => {
      render(
        <ButtonGroup>
          <Button>Button 1</Button>
          <Button>Button 2</Button>
          <Button>Button 3</Button>
        </ButtonGroup>
      );
      expect(screen.getByText('Button 1')).toBeInTheDocument();
      expect(screen.getByText('Button 2')).toBeInTheDocument();
      expect(screen.getByText('Button 3')).toBeInTheDocument();
    });
  });

  describe('Variants', () => {
    it('should apply variant to all buttons', () => {
      render(
        <ButtonGroup variant="secondary">
          <Button>Button 1</Button>
          <Button>Button 2</Button>
        </ButtonGroup>
      );
      const buttons = screen.getAllByRole('button');
      buttons.forEach(button => {
        expect(button).toHaveClass('bg-azure-100');
      });
    });

    it('should prioritize button variant over group variant', () => {
      render(
        <ButtonGroup variant="secondary">
          <Button>Default</Button>
          <Button variant="destructive">Destructive</Button>
        </ButtonGroup>
      );
      const destructiveButton = screen.getByText('Destructive');
      expect(destructiveButton).toHaveClass('bg-red-600');
    });
  });

  describe('Sizes', () => {
    it('should apply size to all buttons', () => {
      render(
        <ButtonGroup size="sm">
          <Button>Small</Button>
          <Button>Button</Button>
        </ButtonGroup>
      );
      const buttons = screen.getAllByRole('button');
      buttons.forEach(button => {
        expect(button).toHaveClass('h-9');
      });
    });

    it('should prioritize button size over group size', () => {
      render(
        <ButtonGroup size="sm">
          <Button>Small</Button>
          <Button size="lg">Large</Button>
        </ButtonGroup>
      );
      const largeButton = screen.getByText('Large');
      expect(largeButton).toHaveClass('h-11');
    });
  });

  describe('Orientation', () => {
    it('should render horizontal by default', () => {
      render(
        <ButtonGroup>
          <Button>Button 1</Button>
          <Button>Button 2</Button>
        </ButtonGroup>
      );
      const group = screen.getByTestId('button-group');
      expect(group).toHaveClass('flex-row');
    });

    it('should render vertical when orientation is vertical', () => {
      render(
        <ButtonGroup orientation="vertical">
          <Button>Button 1</Button>
          <Button>Button 2</Button>
        </ButtonGroup>
      );
      const group = screen.getByTestId('button-group');
      expect(group).toHaveClass('flex-col');
    });
  });

  describe('Disabled', () => {
    it('should disable all buttons when disabled is true', () => {
      render(
        <ButtonGroup disabled>
          <Button>Button 1</Button>
          <Button>Button 2</Button>
        </ButtonGroup>
      );
      const buttons = screen.getAllByRole('button');
      buttons.forEach(button => {
        expect(button).toBeDisabled();
      });
    });
  });

  describe('Customization', () => {
    it('should accept custom className', () => {
      render(
        <ButtonGroup className="custom-group">
          <Button>Button</Button>
        </ButtonGroup>
      );
      const group = screen.getByTestId('button-group');
      expect(group).toHaveClass('custom-group');
    });
  });
});
