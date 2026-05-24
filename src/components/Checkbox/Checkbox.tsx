import { forwardRef, useState, useRef, useEffect } from 'react'
import { Check, Minus } from 'lucide-react'
import { cn } from '../../lib/utils'
import { CheckboxProps } from '../../types'

const sizeClasses = {
  sm: {
    wrapper: 'w-4 h-4',
    icon: 'w-2.5 h-2.5',
    label: 'text-sm'
  },
  md: {
    wrapper: 'w-5 h-5',
    icon: 'w-3 h-3',
    label: 'text-sm'
  },
  lg: {
    wrapper: 'w-6 h-6',
    icon: 'w-4 h-4',
    label: 'text-base'
  }
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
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
      indeterminate = false,
      ...props
    },
    ref
  ) => {
    const [internalChecked, setInternalChecked] = useState(defaultChecked)
    const inputRef = useRef<HTMLInputElement>(null)
    const isControlled = controlledChecked !== undefined
    const currentChecked = isControlled ? controlledChecked : internalChecked

    useEffect(() => {
      if (inputRef.current) {
        inputRef.current.indeterminate = indeterminate
      }
    }, [indeterminate])

    const handleClick = () => {
      if (disabled) return
      const newChecked = !currentChecked
      if (!isControlled) {
        setInternalChecked(newChecked)
      }
      onChange?.(newChecked)
      onCheckedChange?.(newChecked)
    }

    return (
      <label
        className={cn(
          'inline-flex items-center gap-2 cursor-pointer select-none',
          disabled && 'opacity-50 cursor-not-allowed',
          className
        )}
      >
        <div
          className={cn(
            'relative flex items-center justify-center rounded border-2 transition-all duration-200',
            currentChecked || indeterminate ? 'bg-azure-600 border-azure-600' : 'bg-white border-azure-300 hover:border-azure-400',
            sizeClasses[size].wrapper
          )}
          onClick={handleClick}
        >
          {(currentChecked || indeterminate) && (
            <div className="text-white">
              {indeterminate ? (
                <Minus className={sizeClasses[size].icon} />
              ) : (
                <Check className={sizeClasses[size].icon} />
              )}
            </div>
          )}
          <input
            ref={(el) => {
              inputRef.current = el
              if (typeof ref === 'function') {
                ref(el)
              } else if (ref) {
                ref.current = el
              }
            }}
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

Checkbox.displayName = 'Checkbox'

export function CheckboxGroup({
  value: controlledValue,
  defaultValue = [],
  onChange,
  size = 'md',
  disabled = false,
  direction = 'vertical',
  children,
  className,
  ...props
}: any) {
  const [internalValue, setInternalValue] = useState(defaultValue)
  const isControlled = controlledValue !== undefined
  const currentValue = isControlled ? controlledValue : internalValue

  const handleChange = (itemValue: string) => {
    const newValue = currentValue.includes(itemValue)
      ? currentValue.filter((v: string) => v !== itemValue)
      : [...currentValue, itemValue]
    if (!isControlled) {
      setInternalValue(newValue)
    }
    onChange?.(newValue)
  }

  const contextValue = {
    value: currentValue,
    onChange: handleChange,
    size,
    disabled
  }

  return (
    <div
      className={cn(
        'flex',
        direction === 'vertical' ? 'flex-col gap-2' : 'flex-row gap-4 flex-wrap',
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}
