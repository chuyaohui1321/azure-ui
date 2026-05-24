import React, { useState, useRef, useEffect } from 'react';
import { cn } from '../../lib/utils';

export interface ContextMenuItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  shortcut?: string[];
  disabled?: boolean;
  destructive?: boolean;
  onClick?: () => void;
  separator?: boolean;
}

export interface ContextMenuProps {
  children: React.ReactNode;
  items: ContextMenuItem[];
  className?: string;
  contentClassName?: string;
}

export function ContextMenu({
  children,
  items,
  className,
  contentClassName,
}: ContextMenuProps) {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    const x = Math.min(e.clientX, window.innerWidth - 200);
    const y = Math.min(e.clientY, window.innerHeight - 200);
    
    setPosition({ x, y });
    setIsOpen(true);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    document.addEventListener('contextmenu', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
      document.removeEventListener('contextmenu', handleClickOutside);
    };
  }, []);

  const handleItemClick = (item: ContextMenuItem) => {
    if (!item.disabled && item.onClick) {
      item.onClick();
      setIsOpen(false);
    }
  };

  return (
    <div className={className} onContextMenu={handleContextMenu}>
      {children}
      
      {isOpen && (
        <div
          ref={menuRef}
          className={cn(
            "fixed z-50 bg-white border border-azure-200 rounded-lg shadow-lg min-w-[180px] py-1",
            contentClassName
          )}
          style={{ left: position.x, top: position.y }}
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

            return (
              <button
                key={item.id}
                onClick={() => handleItemClick(item)}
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
      )}
    </div>
  );
}
