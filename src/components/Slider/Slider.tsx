import React, { forwardRef, useState, useCallback } from 'react';
import { cn } from '../../lib/utils';

export interface SliderProps {
  value?: number;
  defaultValue?: number;
  onChange?: (value: number) => void;
  label?: string;
  min?: number;
  max?: number;
  step?: number;
  className?: string;
  disabled?: boolean;
}

export const Slider = forwardRef<HTMLInputElement, SliderProps>(
  (
    {
      value: controlledValue,
      defaultValue = 0,
      onChange,
      label,
      min = 0,
      max = 100,
      step = 1,
      className,
      disabled,
    },
    ref
  ) => {
    const [internalValue, setInternalValue] = useState(defaultValue);
    const value = controlledValue ?? internalValue;

    const handleChange = useCallback(
      (e: React.ChangeEvent<HTMLInputElement>) => {
        const newValue = parseFloat(e.target.value);
        if (!disabled) {
          setInternalValue(newValue);
          onChange?.(newValue);
        }
      },
      [onChange, disabled]
    );

    return (
      <div className={cn('w-full', className)}>
        {label && (
          <div className="flex items-center justify-between mb-2">
            <label className="block text-sm font-medium text-azure-900">{label}</label>
            <span className="text-sm text-azure-500">{value}</span>
          </div>
        )}
        <input
          ref={ref}
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={handleChange}
          disabled={disabled}
          className={cn(
            'w-full h-2 cursor-pointer bg-azure-200 rounded-lg appearance-none',
            'accent-azure-600',
            disabled && 'opacity-50 cursor-not-allowed'
          )}
        />
      </div>
    );
  }
);

Slider.displayName = 'Slider';
