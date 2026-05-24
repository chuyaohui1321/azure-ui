import React, { useState, useRef, useEffect } from "react";
import { cn } from "../../lib/utils";

export interface DropdownItem {
  id?: string;
  label: string;
  icon?: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  separator?: boolean;
  type?: "separator";
  danger?: boolean;
}

export interface DropdownProps {
  trigger: React.ReactNode;
  items: DropdownItem[];
  className?: string;
  align?: "left" | "right";
}

export function Dropdown({
  trigger,
  items,
  className,
  align = "left",
  ...props
}: DropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleItemClick = (item: DropdownItem) => {
    if (!item.disabled && item.onClick) {
      item.onClick();
      setIsOpen(false);
    }
  };

  return (
    <div ref={containerRef} className={cn("relative inline-block", className)} {...props}>
      <div onClick={() => setIsOpen(!isOpen)}>{trigger}</div>
      
      {isOpen && (
        <div
          className={cn(
            "absolute top-full mt-1 min-w-[180px] bg-white border border-azure-200 z-50 rounded-lg shadow-lg",
            align === "right" ? "right-0" : "left-0"
          )}
        >
          {items.map((item, index) => {
            const itemId = item.id || `item-${index}`;
            if (item.separator || item.type === 'separator') {
              return (
                <div
                  key={itemId}
                  className="h-px bg-azure-200 my-1"
                  role="separator"
                />
              );
            }

            return (
              <button
                key={itemId}
                onClick={() => handleItemClick(item)}
                disabled={item.disabled}
                className={cn(
                  "w-full flex items-center gap-2 px-4 py-2 text-left text-sm transition-colors",
                  item.disabled
                    ? "text-azure-400 cursor-not-allowed"
                    : item.danger
                      ? "text-red-600 hover:bg-red-50"
                      : "hover:bg-azure-100 cursor-pointer text-azure-800"
                )}
              >
                {item.icon && <span className="w-4 h-4 text-azure-600">{item.icon}</span>}
                {item.label}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
