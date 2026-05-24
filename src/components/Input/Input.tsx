import { forwardRef } from 'react'
import { cn } from '../../lib/utils'
import { InputProps } from '../../types'

const variantClasses = {
  default: 'border border-azure-200 bg-white focus:border-azure-500',
  outlined: 'border-2 border-azure-300 bg-transparent focus:border-azure-500',
  filled: 'border border-transparent bg-azure-50 focus:bg-white focus:border-azure-500'
}

const sizeClasses = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2 text-sm',
  lg: 'px-5 py-2.5 text-base'
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      variant = 'default',
      size = 'md',
      disabled = false,
      error = false,
      leftIcon,
      rightIcon,
      onChange,
      ...props
    },
    ref
  ) => {
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      onChange?.(e.target.value)
    }

    return (
      <div className={cn('relative', className)}>
        {leftIcon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-azure-500">
            {leftIcon}
          </div>
        )}
        <input
          ref={ref}
          disabled={disabled}
          onChange={handleChange}
          className={cn(
            'w-full rounded-lg transition-all duration-200 outline-none',
            'placeholder:text-azure-400',
            'focus:ring-2 focus:ring-azure-500/20',
            'disabled:opacity-50 disabled:cursor-not-allowed',
            leftIcon && 'pl-10',
            rightIcon && 'pr-10',
            error ? 'border-red-400 focus:border-red-500 focus:ring-red-500/20' : '',
            variantClasses[variant],
            sizeClasses[size]
          )}
          {...props}
        />
        {rightIcon && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2 text-azure-500">
            {rightIcon}
          </div>
        )}
      </div>
    )
  }
)

Input.displayName = 'Input'
