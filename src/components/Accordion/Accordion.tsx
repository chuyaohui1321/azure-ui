import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { cn } from '../../lib/utils';

export interface AccordionProps {
  items: {
    id: string;
    title: string;
    content: React.ReactNode;
  }[];
  type?: 'single' | 'multiple';
  defaultValue?: string | string[];
  className?: string;
}

export function Accordion({
  items,
  type = 'single',
  defaultValue,
  className,
}: AccordionProps) {
  const [openItems, setOpenItems] = useState<Set<string>>(() => {
    if (defaultValue) {
      return new Set(Array.isArray(defaultValue) ? defaultValue : [defaultValue]);
    }
    return new Set();
  });

  const toggleItem = (id: string) => {
    let newOpenItems: Set<string>;
    
    if (type === 'single') {
      newOpenItems = openItems.has(id) ? new Set() : new Set([id]);
    } else {
      newOpenItems = new Set(openItems);
      if (newOpenItems.has(id)) {
        newOpenItems.delete(id);
      } else {
        newOpenItems.add(id);
      }
    }
    
    setOpenItems(newOpenItems);
  };

  return (
    <div className={cn("divide-y divide-azure-200 border border-azure-200 rounded-lg", className)}>
      {items.map((item) => {
        const isOpen = openItems.has(item.id);
        return (
          <div key={item.id}>
            <button
              type="button"
              onClick={() => toggleItem(item.id)}
              className="flex w-full items-center justify-between px-4 py-4 text-left font-medium text-azure-900 hover:text-azure-700 transition-colors"
            >
              <span>{item.title}</span>
              {isOpen ? (
                <ChevronUp className="w-5 h-5 text-azure-500" />
              ) : (
                <ChevronDown className="w-5 h-5 text-azure-500" />
              )}
            </button>
            <div
              className={cn(
                "overflow-hidden transition-all duration-300 ease-in-out",
                isOpen ? "max-h-[1000px] opacity-100 pb-4 px-4" : "max-h-0 opacity-0 px-4"
              )}
            >
              <div className="text-azure-600">{item.content}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
