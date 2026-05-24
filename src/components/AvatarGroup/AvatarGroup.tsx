import React from 'react';
import { cn } from '../../lib/utils';
import { Avatar, AvatarProps } from '../Avatar';

export interface AvatarGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  max?: number;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  spacing?: 'compact' | 'normal' | 'loose';
  countClassName?: string;
}

export function AvatarGroup({
  children,
  max,
  size = 'md',
  spacing = 'normal',
  countClassName,
  className,
  ...props
}: AvatarGroupProps) {
  const childrenArray = React.Children.toArray(children);
  const validChildren = childrenArray.filter(
    (child): child is React.ReactElement<AvatarProps> =>
      React.isValidElement(child) && child.type === Avatar
  );

  const count = validChildren.length;
  const excess = max ? Math.max(0, count - max) : 0;
  const visibleCount = max ? Math.min(count, max) : count;
  const visibleChildren = validChildren.slice(0, visibleCount);

  const spacingClasses = {
    compact: '[-ms-1.5]',
    normal: '[-ms-2]',
    loose: '[-ms-3]',
  };

  const sizeClasses = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-10 h-10 text-sm',
    lg: 'w-12 h-12 text-base',
    xl: 'w-16 h-16 text-xl',
  };

  return (
    <div
      className={cn("flex items-center", className)}
      role="group"
      {...props}
    >
      {visibleChildren.map((child, index) =>
        React.cloneElement(child, {
          key: index,
          size,
          className: cn(
            child.props.className,
            "border-2 border-white",
            index > 0 && spacingClasses[spacing]
          ),
        })
      )}
      
      {excess > 0 && (
        <div
          className={cn(
            "flex items-center justify-center bg-azure-200 text-azure-600 font-medium border-2 border-white rounded-full",
            sizeClasses[size],
            countClassName
          )}
        >
          +{excess}
        </div>
      )}
    </div>
  );
}
