import React, { createContext, useContext, useState, useCallback } from 'react';
import { cn } from '../../lib/utils';

type ToggleGroupType = 'single' | 'multiple';

interface ToggleGroupContextValue {
  type: ToggleGroupType;
  value: string | string[];
  onValueChange: (value: string | string[]) => void;
  disabled?: boolean;
  variant?: 'default' | 'outline' | 'ghost';
  size?: 'default' | 'sm' | 'lg';
}

const ToggleGroupContext = createContext<ToggleGroupContextValue | undefined>(undefined);

export interface ToggleGroupSingleProps {
  type: 'single';
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  children: React.ReactNode;
  className?: string;
  disabled?: boolean;
  variant?: 'default' | 'outline' | 'ghost';
  size?: 'default' | 'sm' | 'lg';
}

export interface ToggleGroupMultipleProps {
  type: 'multiple';
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
  children: React.ReactNode;
  className?: string;
  disabled?: boolean;
  variant?: 'default' | 'outline' | 'ghost';
  size?: 'default' | 'sm' | 'lg';
}

export type ToggleGroupProps = ToggleGroupSingleProps | ToggleGroupMultipleProps;

export function ToggleGroup(props: ToggleGroupProps) {
  const {
    type,
    value: controlledValue,
    defaultValue,
    onValueChange,
    children,
    className,
    disabled = false,
    variant = 'default',
    size = 'default',
  } = props;

  const [internalValue, setInternalValue] = useState(() => {
    if (type === 'single') {
      return defaultValue ?? '';
    }
    return defaultValue ?? [];
  });

  const value = controlledValue ?? internalValue;

  const handleValueChange = useCallback(
    (newValue: string | string[]) => {
      if (onValueChange) {
        if (type === 'single') {
          (onValueChange as (value: string) => void)(newValue as string);
        } else {
          (onValueChange as (value: string[]) => void)(newValue as string[]);
        }
      } else {
        setInternalValue(newValue);
      }
    },
    [type, onValueChange]
  );

  return (
    <ToggleGroupContext.Provider
      value={{
        type,
        value,
        onValueChange: handleValueChange,
        disabled,
        variant,
        size,
      }}
    >
      <div className={cn('inline-flex items-center gap-1 bg-azure-100 p-1 rounded-lg', className)}>
        {children}
      </div>
    </ToggleGroupContext.Provider>
  );
}

export interface ToggleGroupItemProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  value: string;
  children: React.ReactNode;
  className?: string;
}

export function ToggleGroupItem({
  value: itemValue,
  children,
  className,
  disabled: itemDisabled,
  ...props
}: ToggleGroupItemProps) {
  const context = useContext(ToggleGroupContext);
  if (!context) throw new Error('ToggleGroupItem must be used within ToggleGroup');

  const { type, value, onValueChange, disabled: groupDisabled, variant, size } = context;
  const isPressed = type === 'single' ? value === itemValue : (value as string[]).includes(itemValue);
  const disabled = groupDisabled || itemDisabled;

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (disabled) return;

    if (type === 'single') {
      onValueChange(itemValue);
    } else {
      const currentValue = value as string[];
      const newValue = currentValue.includes(itemValue)
        ? currentValue.filter((v) => v !== itemValue)
        : [...currentValue, itemValue];
      onValueChange(newValue);
    }

    props.onClick?.(e);
  };

  const variantStyles = {
    default: cn(
      'bg-transparent text-azure-700 hover:text-azure-900',
      isPressed && 'bg-white text-azure-900 shadow-sm'
    ),
    outline: cn(
      'bg-transparent text-azure-700 hover:text-azure-900 border border-azure-300',
      isPressed && 'bg-white text-azure-900 shadow-sm border-azure-600'
    ),
    ghost: cn(
      'bg-transparent text-azure-700 hover:text-azure-900',
      isPressed && 'bg-white text-azure-900 shadow-sm'
    ),
  };

  const sizeStyles = {
    sm: 'h-7 px-2 text-xs',
    default: 'h-9 px-3 text-sm',
    lg: 'h-11 px-4 text-base',
  };

  return (
    <button
      type="button"
      aria-pressed={isPressed}
      data-state={isPressed ? 'on' : 'off'}
      data-value={itemValue}
      disabled={disabled}
      className={cn(
        'inline-flex items-center justify-center rounded-md font-medium transition-all focus:outline-none focus:ring-2 focus:ring-azure-600 focus:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
      onClick={handleClick}
      {...props}
    >
      {children}
    </button>
  );
}
