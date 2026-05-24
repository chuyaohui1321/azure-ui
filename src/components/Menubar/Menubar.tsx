import React, { useState, useRef, useEffect } from 'react';
import { cn } from '../../lib/utils';

export interface MenubarItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  disabled?: boolean;
  destructive?: boolean;
  onClick?: () => void;
  separator?: boolean;
  shortcut?: string[];
  subItems?: MenubarItem[];
}

export interface MenubarMenu {
  id: string;
  label: string;
  items: MenubarItem[];
}

export interface MenubarProps {
  menus: MenubarMenu[];
  className?: string;
  menuClassName?: string;
  itemClassName?: string;
}

export function Menubar({
  menus,
  className,
  menuClassName,
  itemClassName,
}: MenubarProps) {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setActiveMenu(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleMenuClick = (menuId: string) => {
    setActiveMenu(activeMenu === menuId ? null : menuId);
  };

  const handleItemClick = (item: MenubarItem) => {
    if (!item.disabled && item.onClick) {
      item.onClick();
      setActiveMenu(null);
    }
  };

  const handleMouseEnter = (menuId: string) => {
    if (activeMenu) {
      setActiveMenu(menuId);
    }
  };

  return (
    <div
      ref={containerRef}
      className={cn(
        "flex items-center gap-1 p-1 bg-white border border-azure-200 rounded-lg",
        className
      )}
    >
      {menus.map((menu) => (
        <div key={menu.id} className="relative" onMouseEnter={() => handleMouseEnter(menu.id)}>
          <button
            onClick={() => handleMenuClick(menu.id)}
            className={cn(
              "px-3 py-1.5 text-sm font-medium rounded-md transition-colors",
              activeMenu === menu.id
                ? "bg-azure-100 text-azure-900"
                : "text-azure-700 hover:bg-azure-50"
            )}
          >
            {menu.label}
          </button>
          
          {activeMenu === menu.id && (
            <div
              className={cn(
                "absolute left-0 top-full mt-1 z-50 bg-white border border-azure-200 rounded-lg shadow-lg min-w-[180px] py-1",
                menuClassName
              )}
            >
              {menu.items.map((item) => {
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
                        : "text-azure-700 hover:bg-azure-100",
                      itemClassName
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
      ))}
    </div>
  );
}
