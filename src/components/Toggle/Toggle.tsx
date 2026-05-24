import React from 'react';
import { cn } from '../../lib/utils';

export interface ToggleProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'outline' | 'ghost';
  size?: 'default' | 'sm' | 'lg';
  pressed?: boolean;
  defaultPressed?: boolean;
  onPressedChange?: (pressed: boolean) => void;
}

export function Toggle({
  className,
  variant = 'default',
  size = 'default',
  pressed: controlledPressed,
  defaultPressed = false,
  onPressedChange,
  children,
  ...props
}: ToggleProps) {
  const [internalPressed, setInternalPressed] = React.useState(defaultPressed);
  const isPressed = controlledPressed ?? internalPressed;

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (onPressedChange) {
      onPressedChange(!isPressed);
    } else {
      setInternalPressed(!isPressed);
    }
    props.onClick?.(e);
  };

  const variantStyles = {
    default: cn(
      'bg-azure-100 text-azure-900 hover:bg-azure-200',
      isPressed && 'bg-azure-600 text-white hover:bg-azure-700'
    ),
    outline: cn(
      'border border-azure-300 bg-transparent text-azure-900 hover:bg-azure-100',
      isPressed && 'bg-azure-600 text-white hover:bg-azure-700 border-transparent'
    ),
    ghost: cn(
      'bg-transparent text-azure-900 hover:bg-azure-100',
      isPressed && 'bg-azure-600 text-white hover:bg-azure-700'
    ),
  };

  const sizeStyles = {
    sm: 'h-8 px-2 text-xs',
    default: 'h-10 px-3 text-sm',
    lg: 'h-12 px-4 text-base',
  };

  return (
    <button
      type="button"
      aria-pressed={isPressed}
      data-state={isPressed ? 'on' : 'off'}
      className={cn(
        'inline-flex items-center justify-center rounded-lg font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-azure-600 focus:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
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
