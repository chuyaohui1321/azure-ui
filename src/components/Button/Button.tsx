import { forwardRef } from 'react'
import { cn } from '../../lib/utils'
import { ButtonProps } from '../../types'

const variantClasses = {
  primary: 'bg-azure-600 text-white hover:bg-azure-700 active:bg-azure-800 border-azure-600 shadow-azure',
  secondary: 'bg-white text-azure-900 border border-azure-200 hover:bg-azure-50 active:bg-azure-100',
  outline: 'bg-transparent text-azure-700 border border-azure-600 hover:bg-azure-50 active:bg-azure-100',
  ghost: 'bg-transparent text-azure-700 hover:bg-azure-50 active:bg-azure-100',
  danger: 'bg-red-600 text-white hover:bg-red-700 active:bg-red-800 border-red-600',
  success: 'bg-green-600 text-white hover:bg-green-700 active:bg-green-800 border-green-600'
}

const sizeClasses = {
  xs: 'px-2 py-1 text-xs',
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2 text-sm',
  lg: 'px-5 py-2.5 text-base',
  xl: 'px-6 py-3 text-lg'
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = 'primary',
      size = 'md',
      disabled = false,
      loading = false,
      type = 'button',
      onClick,
      leftIcon,
      rightIcon,
      fullWidth = false,
      children,
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled || loading}
        onClick={onClick}
        className={cn(
          'inline-flex items-center justify-center gap-2 font-medium rounded-lg transition-all duration-200',
          'focus:outline-none focus:ring-2 focus:ring-azure-500/50 focus:ring-offset-1',
          'disabled:opacity-50 disabled:cursor-not-allowed',
          variantClasses[variant],
          sizeClasses[size],
          fullWidth && 'w-full',
          className
        )}
        {...props}
      >
        {loading && (
          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
        )}
        {leftIcon && !loading && leftIcon}
        {children}
        {rightIcon && !loading && rightIcon}
      </button>
    )
  }
)

Button.displayName = 'Button'
