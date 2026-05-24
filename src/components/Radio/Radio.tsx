import { forwardRef, useState, useCallback, useMemo, createContext, useContext } from 'react'
import { cn } from '../../lib/utils'
import { RadioProps, RadioGroupProps } from '../../types'

interface RadioContextValue {
  value?: string
  onChange?: (value: string) => void
  size?: 'sm' | 'md' | 'lg'
  disabled?: boolean
  name?: string
}

const RadioContext = createContext<RadioContextValue | undefined>(undefined)

const sizeClasses = {
  sm: {
    wrapper: 'w-4 h-4',
    dot: 'w-2 h-2',
    label: 'text-sm'
  },
  md: {
    wrapper: 'w-5 h-5',
    dot: 'w-2.5 h-2.5',
    label: 'text-sm'
  },
  lg: {
    wrapper: 'w-6 h-6',
    dot: 'w-3 h-3',
    label: 'text-base'
  }
}

export const Radio = forwardRef<HTMLInputElement, RadioProps>(
  (
    {
      className,
      checked,
      disabled,
      size: propSize,
      value,
      label,
      ...props
    },
    ref
  ) => {
    const context = useContext(RadioContext)
    const size = propSize || context?.size || 'md'
    const isDisabled = disabled || context?.disabled
    const isChecked = context?.value !== undefined ? context?.value === value : checked
    const groupName = context?.name || `radio-${Math.random().toString(36).substr(2, 9)}`

    const handleChange = () => {
      if (isDisabled) return
      if (context?.onChange && value !== undefined) {
        context.onChange(value)
      }
    }

    return (
      <label
        htmlFor={props.id}
        className={cn(
          'inline-flex items-center gap-2 cursor-pointer select-none',
          isDisabled && 'opacity-50 cursor-not-allowed',
          className
        )}
      >
        <div
          className={cn(
            'relative rounded-full border-2 transition-all duration-200 flex items-center justify-center',
            isChecked ? 'border-azure-600' : 'border-azure-300 hover:border-azure-400',
            sizeClasses[size].wrapper
          )}
          onClick={handleChange}
        >
          {isChecked && (
            <div className={cn('bg-azure-600 rounded-full animate-pulse-azure', sizeClasses[size].dot)} />
          )}
          <input
            ref={ref}
            type="radio"
            name={groupName}
            value={value}
            checked={isChecked}
            disabled={isDisabled}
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

Radio.displayName = 'Radio'

export function RadioGroup({
  value: controlledValue,
  defaultValue,
  onChange,
  size = 'md',
  disabled = false,
  direction = 'vertical',
  name,
  children,
  className,
  ...props
}: RadioGroupProps) {
  const [internalValue, setInternalValue] = useState<string | undefined>(defaultValue)
  const value = controlledValue !== undefined ? controlledValue : internalValue
  const groupName = useMemo(() => name || `radio-group-${Math.random().toString(36).substr(2, 9)}`, [name])

  const handleChange = useCallback(
    (newValue: string) => {
      if (controlledValue === undefined) {
        setInternalValue(newValue)
      }
      onChange?.(newValue)
    },
    [controlledValue, onChange]
  )

  const contextValue = useMemo(
    () => ({
      value,
      onChange: handleChange,
      size,
      disabled,
      name: groupName
    }),
    [value, handleChange, size, disabled, groupName]
  )

  return (
    <RadioContext.Provider value={contextValue}>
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
    </RadioContext.Provider>
  )
}
