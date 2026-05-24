import { forwardRef, useState, useEffect } from 'react'
import { cn } from '../../lib/utils'
import { SwitchProps } from '../../types'

const sizeClasses = {
  sm: {
    wrapper: 'w-9 h-5',
    dot: 'w-3.5 h-3.5 translate-x-0.5',
    label: 'text-sm'
  },
  md: {
    wrapper: 'w-11 h-6',
    dot: 'w-4.5 h-4.5 translate-x-0.5',
    label: 'text-base'
  },
  lg: {
    wrapper: 'w-14 h-8',
    dot: 'w-6 h-6 translate-x-1',
    label: 'text-lg'
  }
}

export const Switch = forwardRef<HTMLInputElement, SwitchProps>(
  (
    {
      className,
      checked: controlledChecked,
      defaultChecked = false,
      onChange,
      onCheckedChange,
      disabled = false,
      label,
      size = 'md',
      ...props
    },
    ref
  ) => {
    const [checked, setChecked] = useState(defaultChecked)
    const isControlled = controlledChecked !== undefined
    const currentChecked = isControlled ? controlledChecked : checked

    const handleClick = () => {
      if (disabled) return
      const newChecked = !currentChecked
      if (!isControlled) {
        setChecked(newChecked)
      }
      onChange?.(newChecked)
      onCheckedChange?.(newChecked)
    }

    return (
      <label className={cn('inline-flex items-center gap-3 cursor-pointer', disabled && 'opacity-50 cursor-not-allowed', className)}>
        <div
          className={cn(
            'relative rounded-full transition-colors duration-200',
            currentChecked ? 'bg-azure-600' : 'bg-azure-200',
            sizeClasses[size].wrapper
          )}
          onClick={handleClick}
        >
          <div
            className={cn(
              'absolute top-0.5 bg-white rounded-full shadow transition-transform duration-200',
              currentChecked ? `translate-x-full ${sizeClasses[size].dot}` : `translate-x-0.5 ${sizeClasses[size].dot}`
            )}
            style={{ 
              transform: currentChecked ? `translateX(calc(100% - 0.25rem))` : 'translateX(0.125rem)' 
            }}
          />
          <input
            ref={ref}
            type="checkbox"
            checked={currentChecked}
            disabled={disabled}
            onChange={() => {}}
            className="sr-only"
            {...props}
          />
        </div>
        {label && (
          <span className={cn('text-gray-900 font-medium', sizeClasses[size].label)}>
            {label}
          </span>
        )}
      </label>
    )
  }
)

Switch.displayName = 'Switch'
