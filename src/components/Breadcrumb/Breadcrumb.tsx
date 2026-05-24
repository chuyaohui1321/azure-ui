import React from 'react';
import { ChevronRight, Home } from 'lucide-react';
import { cn } from '../../lib/utils';

export interface BreadcrumbItem {
  id?: string;
  label: string;
  href?: string;
  onClick?: () => void;
  icon?: React.ReactNode;
}

export interface BreadcrumbProps {
  items: BreadcrumbItem[];
  separator?: React.ReactNode;
  showHome?: boolean;
  className?: string;
}

export function Breadcrumb({
  items,
  separator = <ChevronRight className="w-4 h-4 text-azure-400" />,
  showHome = true,
  className,
}: BreadcrumbProps) {
  return (
    <nav className={cn("flex items-center text-sm", className)} aria-label="Breadcrumb">
      <ol className="flex items-center gap-2">
        {showHome && (
          <li className="flex items-center">
            <a
              href="#"
              className="text-azure-600 hover:text-azure-900 transition-colors"
            >
              <Home className="w-4 h-4" />
            </a>
            <span className="mx-2">{separator}</span>
          </li>
        )}
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          
          return (
            <li key={item.id || `breadcrumb-${index}`} className="flex items-center">
              {item.href ? (
                <a
                  href={item.href}
                  onClick={item.onClick}
                  className={cn(
                    "flex items-center gap-1 transition-colors",
                    isLast
                      ? "text-azure-900 font-medium"
                      : "text-azure-600 hover:text-azure-900"
                  )}
                >
                  {item.icon}
                  {item.label}
                </a>
              ) : (
                <span className={cn(
                  "flex items-center gap-1",
                  isLast ? "text-azure-900 font-medium" : "text-azure-600"
                )}>
                  {item.icon}
                  {item.label}
                </span>
              )}
              {!isLast && <span className="mx-2">{separator}</span>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
