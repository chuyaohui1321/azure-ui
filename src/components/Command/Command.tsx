import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Search, X } from 'lucide-react';
import { cn } from '../../lib/utils';

export interface CommandItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  shortcut?: string[];
  value?: string;
  disabled?: boolean;
  onClick?: () => void;
}

export interface CommandGroup {
  id: string;
  heading?: string;
  items: CommandItem[];
}

export interface CommandProps {
  groups: CommandGroup[];
  placeholder?: string;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  onSelect?: (item: CommandItem) => void;
  className?: string;
  emptyMessage?: React.ReactNode;
  loop?: boolean;
}

export function Command({
  groups,
  placeholder = 'Search...',
  value: controlledValue,
  defaultValue = '',
  onValueChange,
  onSelect,
  className,
  emptyMessage,
  loop = true,
}: CommandProps) {
  const [value, setValue] = useState(defaultValue);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const itemsRef = useRef<(HTMLButtonElement | null)[]>([]);

  const currentValue = controlledValue ?? value;

  const filteredGroups = groups.map(group => ({
    ...group,
    items: group.items.filter(item =>
      item.label.toLowerCase().includes(currentValue.toLowerCase()) ||
      (item.value && item.value.toLowerCase().includes(currentValue.toLowerCase()))
    )
  })).filter(group => group.items.length > 0);

  const allItems = filteredGroups.flatMap(group => group.items);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setSelectedIndex(prev => {
          const next = prev + 1;
          if (next >= allItems.length) {
            return loop ? 0 : prev;
          }
          return next;
        });
        break;
      case 'ArrowUp':
        e.preventDefault();
        setSelectedIndex(prev => {
          const next = prev - 1;
          if (next < 0) {
            return loop ? allItems.length - 1 : prev;
          }
          return next;
        });
        break;
      case 'Enter':
        e.preventDefault();
        if (allItems[selectedIndex]) {
          const item = allItems[selectedIndex];
          if (!item.disabled) {
            onSelect?.(item);
            item.onClick?.();
          }
        }
        break;
      case 'Escape':
        e.preventDefault();
        if (inputRef.current) {
          inputRef.current.blur();
        }
        break;
    }
  }, [allItems, selectedIndex, loop, onSelect]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [currentValue]);

  useEffect(() => {
    if (itemsRef.current[selectedIndex]) {
      itemsRef.current[selectedIndex]?.scrollIntoView({
        block: 'nearest'
      });
    }
  }, [selectedIndex]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    if (onValueChange) {
      onValueChange(newValue);
    } else {
      setValue(newValue);
    }
  };

  const handleItemClick = (item: CommandItem, index: number) => {
    if (!item.disabled) {
      setSelectedIndex(index);
      onSelect?.(item);
      item.onClick?.();
    }
  };

  return (
    <div className={cn("border border-azure-200 rounded-lg overflow-hidden", className)}>
      <div className="flex items-center border-b border-azure-200 px-3">
        <Search className="w-4 h-4 text-azure-500 mr-2" />
        <input
          ref={inputRef}
          type="text"
          placeholder={placeholder}
          value={currentValue}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          className="flex-1 py-3 text-sm bg-transparent border-0 focus:ring-0 text-azure-900 placeholder:text-azure-400"
        />
        {currentValue && (
          <button
            onClick={() => {
              if (onValueChange) {
                onValueChange('');
              } else {
                setValue('');
              }
            }}
            className="p-1 hover:bg-azure-100 rounded"
          >
            <X className="w-4 h-4 text-azure-500" />
          </button>
        )}
      </div>
      
      <div className="max-h-80 overflow-auto">
        {filteredGroups.length === 0 ? (
          <div className="p-4 text-center text-azure-500">
            {emptyMessage || 'No results found'}
          </div>
        ) : (
          filteredGroups.map(group => (
            <div key={group.id}>
              {group.heading && (
                <div className="px-3 py-2 text-xs font-semibold text-azure-500 uppercase tracking-wider">
                  {group.heading}
                </div>
              )}
              {group.items.map((item, itemIndex) => {
                const globalIndex = allItems.indexOf(item);
                const isSelected = globalIndex === selectedIndex;
                
                return (
                  <button
                    key={item.id}
                    ref={el => itemsRef.current[globalIndex] = el}
                    onClick={() => handleItemClick(item, globalIndex)}
                    disabled={item.disabled}
                    className={cn(
                      "w-full flex items-center justify-between px-3 py-2 text-sm transition-colors",
                      isSelected ? "bg-azure-100 text-azure-900" : "text-azure-700 hover:bg-azure-50",
                      item.disabled && "text-azure-300 cursor-not-allowed"
                    )}
                  >
                    <div className="flex items-center gap-2">
                      {item.icon && (
                        <span className="text-azure-500">{item.icon}</span>
                      )}
                      <span>{item.label}</span>
                    </div>
                    {item.shortcut && (
                      <div className="flex gap-1">
                        {item.shortcut.map((key, i) => (
                          <span
                            key={i}
                            className="px-1.5 py-0.5 text-xs bg-azure-100 text-azure-600 rounded"
                          >
                            {key}
                          </span>
                        ))}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
