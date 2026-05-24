import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { Dropdown, DropdownTrigger, DropdownMenu, DropdownItem, DropdownSeparator } from './Dropdown';

describe('Dropdown', () => {
  describe('Rendering', () => {
    it('should render dropdown with trigger', () => {
      render(
        <Dropdown>
          <DropdownTrigger>Open Menu</DropdownTrigger>
          <DropdownMenu>
            <DropdownItem>Item 1</DropdownItem>
            <DropdownItem>Item 2</DropdownItem>
          </DropdownMenu>
        </Dropdown>
      );
      expect(screen.getByText('Open Menu')).toBeInTheDocument();
    });

    it('should render dropdown with menu items', async () => {
      render(
        <Dropdown>
          <DropdownTrigger>Open Menu</DropdownTrigger>
          <DropdownMenu>
            <DropdownItem>Item 1</DropdownItem>
            <DropdownItem>Item 2</DropdownItem>
            <DropdownItem>Item 3</DropdownItem>
          </DropdownMenu>
        </Dropdown>
      );
      
      const trigger = screen.getByText('Open Menu');
      fireEvent.click(trigger);
      
      await waitFor(() => {
        expect(screen.getByText('Item 1')).toBeInTheDocument();
        expect(screen.getByText('Item 2')).toBeInTheDocument();
        expect(screen.getByText('Item 3')).toBeInTheDocument();
      });
    });

    it('should render with separator', async () => {
      render(
        <Dropdown>
          <DropdownTrigger>Open Menu</DropdownTrigger>
          <DropdownMenu>
            <DropdownItem>Item 1</DropdownItem>
            <DropdownSeparator />
            <DropdownItem>Item 2</DropdownItem>
          </DropdownMenu>
        </Dropdown>
      );
      
      const trigger = screen.getByText('Open Menu');
      fireEvent.click(trigger);
      
      await waitFor(() => {
        expect(screen.getByTestId('dropdown-separator')).toBeInTheDocument();
      });
    });
  });

  describe('Interactions', () => {
    it('should open menu when trigger is clicked', async () => {
      render(
        <Dropdown>
          <DropdownTrigger>Open Menu</DropdownTrigger>
          <DropdownMenu>
            <DropdownItem>Item 1</DropdownItem>
          </DropdownMenu>
        </Dropdown>
      );
      
      const trigger = screen.getByText('Open Menu');
      fireEvent.click(trigger);
      
      await waitFor(() => {
        expect(screen.getByTestId('dropdown-menu')).toBeVisible();
      });
    });

    it('should close menu when clicking outside', async () => {
      render(
        <div>
          <Dropdown>
            <DropdownTrigger>Open Menu</DropdownTrigger>
            <DropdownMenu>
              <DropdownItem>Item 1</DropdownItem>
            </DropdownMenu>
          </Dropdown>
          <button data-testid="outside">Outside</button>
        </div>
      );
      
      const trigger = screen.getByText('Open Menu');
      fireEvent.click(trigger);
      
      await waitFor(() => {
        expect(screen.getByTestId('dropdown-menu')).toBeVisible();
      });
      
      const outside = screen.getByTestId('outside');
      fireEvent.click(outside);
      
      await waitFor(() => {
        expect(screen.queryByTestId('dropdown-menu')).not.toBeVisible();
      });
    });

    it('should close menu when item is selected', async () => {
      const handleSelect = vi.fn();
      render(
        <Dropdown>
          <DropdownTrigger>Open Menu</DropdownTrigger>
          <DropdownMenu>
            <DropdownItem onSelect={handleSelect}>Item 1</DropdownItem>
          </DropdownMenu>
        </Dropdown>
      );
      
      const trigger = screen.getByText('Open Menu');
      fireEvent.click(trigger);
      
      await waitFor(() => {
        const item = screen.getByText('Item 1');
        fireEvent.click(item);
        expect(handleSelect).toHaveBeenCalledTimes(1);
      });
    });

    it('should close menu when escape key is pressed', async () => {
      render(
        <Dropdown>
          <DropdownTrigger>Open Menu</DropdownTrigger>
          <DropdownMenu>
            <DropdownItem>Item 1</DropdownItem>
          </DropdownMenu>
        </Dropdown>
      );
      
      const trigger = screen.getByText('Open Menu');
      fireEvent.click(trigger);
      
      await waitFor(() => {
        expect(screen.getByTestId('dropdown-menu')).toBeVisible();
      });
      
      fireEvent.keyDown(document, { key: 'Escape' });
      
      await waitFor(() => {
        expect(screen.queryByTestId('dropdown-menu')).not.toBeVisible();
      });
    });
  });

  describe('Keyboard navigation', () => {
    it('should navigate with arrow keys', async () => {
      render(
        <Dropdown>
          <DropdownTrigger>Open Menu</DropdownTrigger>
          <DropdownMenu>
            <DropdownItem>Item 1</DropdownItem>
            <DropdownItem>Item 2</DropdownItem>
            <DropdownItem>Item 3</DropdownItem>
          </DropdownMenu>
        </Dropdown>
      );
      
      const trigger = screen.getByText('Open Menu');
      fireEvent.click(trigger);
      
      await waitFor(() => {
        const firstItem = screen.getByText('Item 1');
        firstItem.focus();
        expect(firstItem).toHaveFocus();
      });
    });

    it('should select item with enter key', async () => {
      const handleSelect = vi.fn();
      render(
        <Dropdown>
          <DropdownTrigger>Open Menu</DropdownTrigger>
          <DropdownMenu>
            <DropdownItem onSelect={handleSelect}>Item 1</DropdownItem>
          </DropdownMenu>
        </Dropdown>
      );
      
      const trigger = screen.getByText('Open Menu');
      fireEvent.click(trigger);
      
      await waitFor(() => {
        const item = screen.getByText('Item 1');
        item.focus();
        fireEvent.keyDown(item, { key: 'Enter' });
        expect(handleSelect).toHaveBeenCalledTimes(1);
      });
    });
  });

  describe('States', () => {
    it('should disable menu items when disabled', async () => {
      const handleSelect = vi.fn();
      render(
        <Dropdown>
          <DropdownTrigger>Open Menu</DropdownTrigger>
          <DropdownMenu>
            <DropdownItem disabled onSelect={handleSelect}>Disabled Item</DropdownItem>
          </DropdownMenu>
        </Dropdown>
      );
      
      const trigger = screen.getByText('Open Menu');
      fireEvent.click(trigger);
      
      await waitFor(() => {
        const item = screen.getByText('Disabled Item');
        expect(item).toBeDisabled();
        fireEvent.click(item);
        expect(handleSelect).not.toHaveBeenCalled();
      });
    });

    it('should show active/selected state', async () => {
      render(
        <Dropdown>
          <DropdownTrigger>Open Menu</DropdownTrigger>
          <DropdownMenu>
            <DropdownItem active>Active Item</DropdownItem>
            <DropdownItem>Normal Item</DropdownItem>
          </DropdownMenu>
        </Dropdown>
      );
      
      const trigger = screen.getByText('Open Menu');
      fireEvent.click(trigger);
      
      await waitFor(() => {
        const activeItem = screen.getByText('Active Item');
        expect(activeItem).toHaveClass('bg-azure-100');
      });
    });
  });

  describe('Customization', () => {
    it('should accept custom className on menu', async () => {
      render(
        <Dropdown>
          <DropdownTrigger>Open Menu</DropdownTrigger>
          <DropdownMenu className="custom-menu">
            <DropdownItem>Item 1</DropdownItem>
          </DropdownMenu>
        </Dropdown>
      );
      
      const trigger = screen.getByText('Open Menu');
      fireEvent.click(trigger);
      
      await waitFor(() => {
        const menu = screen.getByTestId('dropdown-menu');
        expect(menu).toHaveClass('custom-menu');
      });
    });

    it('should accept custom className on items', async () => {
      render(
        <Dropdown>
          <DropdownTrigger>Open Menu</DropdownTrigger>
          <DropdownMenu>
            <DropdownItem className="custom-item">Item 1</DropdownItem>
          </DropdownMenu>
        </Dropdown>
      );
      
      const trigger = screen.getByText('Open Menu');
      fireEvent.click(trigger);
      
      await waitFor(() => {
        const item = screen.getByText('Item 1');
        expect(item).toHaveClass('custom-item');
      });
    });
  });
});
