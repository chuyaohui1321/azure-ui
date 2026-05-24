import { forwardRef, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '../../lib/utils'
import { SelectProps } from '../../types'

const sizeClasses = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2 text-sm',
  lg: 'px-5 py-2.5 text-base'
}

const variantClasses = {
  default: 'border border-azure-200 bg-white focus:border-azure-500',
  outlined: 'border-2 border-azure-300 bg-transparent focus:border-azure-500',
  filled: 'border border-transparent bg-azure-50 focus:bg-white focus:border-azure-500'
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  (
    {
      className,
      options,
      value: controlledValue,
      defaultValue,
      onChange,
      disabled = false,
      placeholder,
      size = 'md',
      variant = 'default',
      children,
      ...props
    },
    ref
  ) => {
    const [internalValue, setInternalValue] = useState(defaultValue || '')
    const isControlled = controlledValue !== undefined
    const currentValue = isControlled ? controlledValue : internalValue

    const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
      const newValue = e.target.value
      if (!isControlled) {
        setInternalValue(newValue)
      }
      onChange?.(newValue)
    }

    return (
      <div className={cn('relative', className)}>
        <select
          ref={ref}
          disabled={disabled}
          value={currentValue}
          onChange={handleChange}
          className={cn(
            'w-full appearance-none rounded-lg transition-all duration-200 outline-none',
            'focus:ring-2 focus:ring-azure-500/20',
            'disabled:opacity-50 disabled:cursor-not-allowed',
            'pr-10',
            variantClasses[variant],
            sizeClasses[size]
          )}
          {...props}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-azure-500">
          <ChevronDown className="w-4 h-4" />
        </div>
      </div>
    )
  }
)

Select.displayName = 'Select'
