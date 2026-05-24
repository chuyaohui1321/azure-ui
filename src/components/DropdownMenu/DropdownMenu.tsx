import React, { useState, useRef, useEffect } from 'react';
import { cn } from '../../lib/utils';

export interface DropdownMenuItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  shortcut?: string[];
  disabled?: boolean;
  destructive?: boolean;
  onClick?: () => void;
  separator?: boolean;
  subItems?: DropdownMenuItem[];
}

export interface DropdownMenuProps {
  trigger: React.ReactNode;
  items: DropdownMenuItem[];
  className?: string;
  contentClassName?: string;
  align?: 'start' | 'center' | 'end';
}

export function DropdownMenu({
  trigger,
  items,
  className,
  contentClassName,
  align = 'start',
}: DropdownMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [openSubMenu, setOpenSubMenu] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
        setOpenSubMenu(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleItemClick = (item: DropdownMenuItem) => {
    if (!item.disabled && item.onClick) {
      item.onClick();
      setIsOpen(false);
      setOpenSubMenu(null);
    }
  };

  const alignClasses = {
    start: 'left-0',
    center: 'left-1/2 -translate-x-1/2',
    end: 'right-0',
  };

  return (
    <div ref={containerRef} className={cn("relative inline-block", className)}>
      <div onClick={() => setIsOpen(!isOpen)}>
        {trigger}
      </div>
      
      {isOpen && (
        <div
          ref={menuRef}
          className={cn(
            "absolute z-50 mt-1 bg-white border border-azure-200 rounded-lg shadow-lg min-w-[180px] py-1",
            alignClasses[align],
            contentClassName
          )}
        >
          {items.map((item) => {
            if (item.separator) {
              return (
                <div
                  key={item.id}
                  className="h-px bg-azure-200 my-1"
                  role="separator"
                />
              );
            }

            const hasSubItems = item.subItems && item.subItems.length > 0;

            return (
              <div key={item.id} className="relative group">
                <button
                  onClick={() => !hasSubItems && handleItemClick(item)}
                  onMouseEnter={() => hasSubItems && setOpenSubMenu(item.id)}
                  disabled={item.disabled}
                  className={cn(
                    "w-full flex items-center justify-between px-3 py-2 text-sm transition-colors",
                    item.disabled
                      ? "text-azure-300 cursor-not-allowed"
                      : item.destructive
                      ? "text-red-600 hover:bg-red-50"
                      : "text-azure-700 hover:bg-azure-100"
                  )}
                >
                  <div className="flex items-center gap-2">
                    {item.icon && (
                      <span className={cn("w-4 h-4", item.destructive ? "text-red-500" : "text-azure-500")}>
                        {item.icon}
                      </span>
                    )}
                    <span>{item.label}</span>
                  </div>
                  <div className="flex items-center gap-2">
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
                    {hasSubItems && (
                      <span className="text-azure-400">›</span>
                    )}
                  </div>
                </button>

                {hasSubItems && openSubMenu === item.id && (
                  <div className="absolute left-full top-0 ml-1 bg-white border border-azure-200 rounded-lg shadow-lg min-w-[180px] py-1">
                    {item.subItems?.map((subItem) => {
                      if (subItem.separator) {
                        return (
                          <div
                            key={subItem.id}
                            className="h-px bg-azure-200 my-1"
                            role="separator"
                          />
                        );
                      }

                      return (
                        <button
                          key={subItem.id}
                          onClick={() => handleItemClick(subItem)}
                          disabled={subItem.disabled}
                          className={cn(
                            "w-full flex items-center justify-between px-3 py-2 text-sm transition-colors",
                            subItem.disabled
                              ? "text-azure-300 cursor-not-allowed"
                              : subItem.destructive
                              ? "text-red-600 hover:bg-red-50"
                              : "text-azure-700 hover:bg-azure-100"
                          )}
                        >
                          <div className="flex items-center gap-2">
                            {subItem.icon && (
                              <span className={cn("w-4 h-4", subItem.destructive ? "text-red-500" : "text-azure-500")}>
                                {subItem.icon}
                              </span>
                            )}
                            <span>{subItem.label}</span>
                          </div>
                          {subItem.shortcut && (
                            <div className="flex gap-1">
                              {subItem.shortcut.map((key, i) => (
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
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
