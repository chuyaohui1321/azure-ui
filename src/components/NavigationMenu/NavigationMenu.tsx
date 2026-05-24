import React, { useState } from 'react';
import { cn } from '../../lib/utils';

export interface NavigationMenuItem {
  id: string;
  label: string;
  href?: string;
  onClick?: () => void;
  icon?: React.ReactNode;
}

export interface NavigationMenuProps {
  items: NavigationMenuItem[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  className?: string;
  itemClassName?: string;
  orientation?: 'horizontal' | 'vertical';
}

export function NavigationMenu({
  items,
  value: controlledValue,
  defaultValue,
  onValueChange,
  className,
  itemClassName,
  orientation = 'horizontal',
}: NavigationMenuProps) {
  const [value, setValue] = useState(defaultValue || '');
  const currentValue = controlledValue ?? value;

  const handleItemClick = (item: NavigationMenuItem) => {
    if (onValueChange) {
      onValueChange(item.id);
    } else {
      setValue(item.id);
    }
    item.onClick?.();
  };

  const isHorizontal = orientation === 'horizontal';

  return (
    <nav
      className={cn(
        "flex",
        isHorizontal ? "flex-row gap-1" : "flex-col gap-1",
        className
      )}
    >
      {items.map((item) => {
        const isActive = currentValue === item.id;

        const content = (
          <button
            onClick={() => handleItemClick(item)}
            className={cn(
              "flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-md transition-colors",
              isActive
                ? "bg-azure-100 text-azure-900"
                : "text-azure-700 hover:bg-azure-50",
              itemClassName
            )}
          >
            {item.icon && (
              <span className="w-4 h-4">{item.icon}</span>
            )}
            <span>{item.label}</span>
          </button>
        );

        if (item.href) {
          return (
            <a
              key={item.id}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                handleItemClick(item);
              }}
            >
              {content}
            </a>
          );
        }

        return <div key={item.id}>{content}</div>;
      })}
    </nav>
  );
}
