import React, { useState, createContext, useContext } from "react";
import { cn } from "../../lib/utils";

export interface TabItem {
  id: string;
  label: string;
  content?: React.ReactNode;
}

export interface TabsProps extends React.HTMLAttributes<HTMLDivElement> {
  tabs?: TabItem[];
  defaultTab?: string;
  value?: string;
  onChange?: (tabId: string) => void;
  defaultValue?: string;
  children?: React.ReactNode;
}

interface TabsContextValue {
  value: string;
  onValueChange: (value: string) => void;
}

const TabsContext = createContext<TabsContextValue | undefined>(undefined);

export function Tabs({
  tabs,
  defaultTab,
  value: valueProp,
  onChange,
  defaultValue,
  className,
  children,
  ...props
}: TabsProps) {
  let initialValue = "";
  if (defaultValue) {
    initialValue = defaultValue;
  } else if (defaultTab) {
    initialValue = defaultTab;
  } else if (tabs && tabs.length > 0) {
    initialValue = tabs[0].id;
  }

  const [internalValue, setInternalValue] = useState<string>(initialValue);
  
  const currentValue = valueProp !== undefined ? valueProp : internalValue;

  const handleValueChange = (newValue: string) => {
    if (onChange) {
      onChange(newValue);
    } else {
      setInternalValue(newValue);
    }
  };

  if (tabs && tabs.length > 0) {
    const activeTab = tabs.find((tab) => tab.id === currentValue);
    return (
      <div className={className} {...props}>
        <div className="border-b border-azure-200">
          <nav className="flex gap-0" role="tablist">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => handleValueChange(tab.id)}
                role="tab"
                aria-selected={tab.id === currentValue}
                className={cn(
                  "px-4 py-3 text-sm font-medium transition-colors",
                  tab.id === currentValue
                    ? "border-b-2 border-azure-600 text-azure-900"
                    : "text-azure-600 hover:text-azure-900"
                )}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      
        {activeTab?.content && (
          <div className="pt-4" role="tabpanel">
            {activeTab.content}
          </div>
        )}
      
        {children}
      </div>
    );
  }

  return (
    <TabsContext.Provider value={{ value: currentValue, onValueChange: handleValueChange }}>
      <div className={className} {...props}>
        {children}
      </div>
    </TabsContext.Provider>
  );
}

export function TabsList({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("border-b border-azure-200", className)} {...props}>
      <nav className="flex gap-0" role="tablist">
        {children}
      </nav>
    </div>
  );
}

export function TabsTrigger({
  value,
  className,
  children,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { value: string }) {
  const context = useContext(TabsContext);
  if (!context) {
    throw new Error("TabsTrigger must be used within Tabs");
  }

  const isSelected = context.value === value;

  return (
    <button
      onClick={() => context.onValueChange(value)}
      role="tab"
      aria-selected={isSelected}
      className={cn(
        "px-4 py-3 text-sm font-medium transition-colors",
        isSelected
          ? "border-b-2 border-azure-600 text-azure-900"
          : "text-azure-600 hover:text-azure-900",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export function TabsContent({
  value,
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & { value: string }) {
  const context = useContext(TabsContext);
  if (!context) {
    throw new Error("TabsContent must be used within Tabs");
  }

  if (context.value !== value) {
    return null;
  }

  return (
    <div className={cn("pt-4", className)} role="tabpanel" {...props}>
      {children}
    </div>
  );
}
