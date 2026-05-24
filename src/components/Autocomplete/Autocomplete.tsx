import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Search, X, Loader2 } from 'lucide-react';
import { cn } from '../../lib/utils';

export interface AutocompleteOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface AutocompleteProps {
  options: AutocompleteOption[] | ((input: string) => Promise<AutocompleteOption[]>);
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  onSelect?: (option: AutocompleteOption) => void;
  placeholder?: string;
  disabled?: boolean;
  loading?: boolean;
  emptyMessage?: string;
  minChars?: number;
  className?: string;
}

export function Autocomplete({
  options,
  value: controlledValue,
  defaultValue = '',
  onChange,
  onSelect,
  placeholder = 'Search...',
  disabled = false,
  loading = false,
  emptyMessage = 'No results found',
  minChars = 0,
  className,
}: AutocompleteProps) {
  const [value, setValue] = useState(defaultValue);
  const [localOptions, setLocalOptions] = useState<AutocompleteOption[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const currentValue = controlledValue ?? value;

  const visibleOptions = useMemo(() => {
    if (typeof options === 'function') {
      return localOptions;
    }
    if (currentValue.length < minChars) return [];
    return options.filter((option) =>
      option.label.toLowerCase().includes(currentValue.toLowerCase())
    );
  }, [options, localOptions, currentValue, minChars]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (typeof options === 'function' && currentValue.length >= minChars) {
      const fetchOptions = async () => {
        setIsLoading(true);
        try {
          const result = await options(currentValue);
          setLocalOptions(result);
        } catch (error) {
          console.error('Error fetching options:', error);
        } finally {
          setIsLoading(false);
        }
      };

      const timer = setTimeout(fetchOptions, 300);
      return () => clearTimeout(timer);
    }
  }, [currentValue, options, minChars]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    if (onChange) {
      onChange(newValue);
    } else {
      setValue(newValue);
    }
    setIsOpen(true);
  };

  const handleSelect = (option: AutocompleteOption) => {
    if (option.disabled) return;

    if (onChange) {
      onChange(option.label);
    } else {
      setValue(option.label);
    }

    onSelect?.(option);
    setIsOpen(false);
  };

  const handleClear = () => {
    if (onChange) {
      onChange('');
    } else {
      setValue('');
    }
    inputRef.current?.focus();
  };

  return (
    <div ref={containerRef} className={cn('relative w-full', className)}>
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-azure-400" />
        <input
          ref={inputRef}
          type="text"
          value={currentValue}
          onChange={handleChange}
          onFocus={() => setIsOpen(true)}
          placeholder={placeholder}
          disabled={disabled}
          className={cn(
            'w-full pl-10 pr-10 py-2 border rounded-lg text-sm transition-colors',
            disabled
              ? 'bg-azure-50 border-azure-200 text-azure-400 cursor-not-allowed'
              : 'border-azure-300 hover:border-azure-400 focus:border-azure-600 focus:ring-1 focus:ring-azure-600'
          )}
        />
        <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
          {(isLoading || loading) && <Loader2 className="w-4 h-4 text-azure-400 animate-spin" />}
          {currentValue && !disabled && (
            <button onClick={handleClear} className="hover:bg-azure-100 rounded p-0.5">
              <X className="w-4 h-4 text-azure-500" />
            </button>
          )}
        </div>
      </div>

      {isOpen && (currentValue.length >= minChars || typeof options !== 'function') && (
        <div className="absolute top-full left-0 right-0 z-50 mt-1 bg-white border border-azure-200 rounded-lg shadow-lg overflow-hidden">
          <div className="max-h-60 overflow-auto">
            {isLoading || loading ? (
              <div className="px-3 py-4 text-center text-azure-500 text-sm flex items-center justify-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin" />
                Loading...
              </div>
            ) : visibleOptions.length === 0 ? (
              <div className="px-3 py-4 text-center text-azure-500 text-sm">
                {emptyMessage}
              </div>
            ) : (
              visibleOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => handleSelect(option)}
                  disabled={option.disabled}
                  className={cn(
                    'w-full px-3 py-2 text-sm text-left transition-colors',
                    option.label === currentValue ? 'bg-azure-100 text-azure-900' : 'text-azure-700 hover:bg-azure-50',
                    option.disabled && 'text-azure-300 cursor-not-allowed hover:bg-transparent'
                  )}
                >
                  {option.label}
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
