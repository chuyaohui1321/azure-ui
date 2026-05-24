import React, { useState, useRef, useEffect } from 'react';
import { cn } from '../../lib/utils';

export interface InputOTPProps {
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  length?: number;
  placeholder?: string;
  disabled?: boolean;
  error?: boolean;
  className?: string;
  inputClassName?: string;
}

export function InputOTP({
  value: controlledValue,
  defaultValue = '',
  onChange,
  length = 6,
  placeholder = '○',
  disabled = false,
  error = false,
  className,
  inputClassName,
}: InputOTPProps) {
  const [value, setValue] = useState(defaultValue);
  const inputsRef = useRef<(HTMLInputElement | null)[]>([]);
  const currentValue = controlledValue ?? value;

  const handleChange = (index: number, newValue: string) => {
    if (disabled) return;

    const digits = newValue.replace(/\D/g, '');
    const newValArray = currentValue.split('');

    if (digits.length > 0) {
      newValArray[index] = digits[digits.length - 1];
      
      if (digits.length > 1 && index < length - 1) {
        for (let i = 1; i < digits.length && index + i < length; i++) {
          newValArray[index + i] = digits[i];
        }
      }
    } else {
      newValArray[index] = '';
    }

    const newVal = newValArray.join('').slice(0, length);
    
    if (onChange) {
      onChange(newVal);
    } else {
      setValue(newVal);
    }

    if (digits.length > 0 && index < length - 1) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (disabled) return;

    if (e.key === 'Backspace' && !currentValue[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }

    if (e.key === 'ArrowLeft' && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }

    if (e.key === 'ArrowRight' && index < length - 1) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    if (disabled) return;
    e.preventDefault();
    
    const pastedData = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, length);
    const newVal = pastedData.padEnd(length, '');
    
    if (onChange) {
      onChange(newVal);
    } else {
      setValue(newVal);
    }

    const focusIndex = Math.min(pastedData.length, length - 1);
    inputsRef.current[focusIndex]?.focus();
  };

  return (
    <div className={cn("flex gap-2", className)}>
      {Array.from({ length }, (_, index) => (
        <input
          key={index}
          ref={el => inputsRef.current[index] = el}
          type="text"
          inputMode="numeric"
          maxLength={1}
          value={currentValue[index] || ''}
          placeholder={placeholder}
          disabled={disabled}
          onChange={(e) => handleChange(index, e.target.value)}
          onKeyDown={(e) => handleKeyDown(index, e)}
          onPaste={handlePaste}
          className={cn(
            "w-10 h-12 text-center text-xl font-semibold border rounded-lg transition-colors",
            error
              ? "border-red-500 focus:border-red-500 focus:ring-1 focus:ring-red-500"
              : "border-azure-300 focus:border-azure-600 focus:ring-1 focus:ring-azure-600",
            disabled && "bg-azure-50 cursor-not-allowed text-azure-400",
            inputClassName
          )}
        />
      ))}
    </div>
  );
}
