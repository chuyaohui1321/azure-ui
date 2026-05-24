import React from 'react';
import { cn } from '../../lib/utils';

export interface SeparatorProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: 'horizontal' | 'vertical';
  decorative?: boolean;
}

export function Separator({
  orientation = 'horizontal',
  decorative = true,
  className,
  ...props
}: SeparatorProps) {
  const ariaOrientation = orientation === 'horizontal' ? 'horizontal' : 'vertical';
  
  return (
    <div
      role={decorative ? 'none' : 'separator'}
      aria-orientation={ariaOrientation}
      className={cn(
        'shrink-0 bg-azure-200',
        orientation === 'horizontal' ? 'h-px w-full' : 'h-full w-px',
        className
      )}
      {...props}
    />
  );
}
