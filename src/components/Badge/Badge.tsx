import { cn } from '../../lib/utils'
import { BadgeProps } from '../../types'

const variantClasses = {
  default: 'bg-azure-100 text-azure-800',
  primary: 'bg-azure-500 text-white',
  success: 'bg-green-100 text-green-800',
  warning: 'bg-yellow-100 text-yellow-800',
  danger: 'bg-red-100 text-red-800',
  info: 'bg-blue-100 text-blue-800'
}

const sizeClasses = {
  sm: 'px-2 py-0.5 text-xs',
  md: 'px-2.5 py-1 text-xs',
  lg: 'px-3 py-1.5 text-sm'
}

export function Badge({
  className,
  variant = 'default',
  size = 'md',
  dot = false,
  children,
  ...props
}: BadgeProps) {
  if (dot) {
    return (
      <div
        className={cn(
          'relative flex items-center',
          className
        )}
        {...props}
      >
        {children}
        <span
          className={cn(
            'absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full',
            variant === 'success' ? 'bg-green-500' :
            variant === 'danger' ? 'bg-red-500' :
            variant === 'warning' ? 'bg-yellow-500' : 'bg-azure-500'
          )}
        />
      </div>
    )
  }

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full font-medium',
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
      {...props}
    >
      {children}
    </span>
  )
}
