import React, { useState, useMemo } from 'react';
import { ChevronLeft, ChevronRight, Calendar } from 'lucide-react';
import { Button } from '../Button';
import { cn } from '../../lib/utils';

export interface DatePickerProps {
  value?: Date;
  defaultValue?: Date;
  onChange?: (date: Date) => void;
  placeholder?: string;
  label?: string;
  disabled?: boolean;
  minDate?: Date;
  maxDate?: Date;
  className?: string;
  disabledDates?: (date: Date) => boolean;
}

export function DatePicker({
  value,
  defaultValue,
  onChange,
  placeholder = 'Select a date',
  label,
  disabled,
  minDate,
  maxDate,
  className,
  disabledDates,
}: DatePickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(defaultValue);
  const [viewDate, setViewDate] = useState(() => value || defaultValue || new Date());

  const displayedDate = value ?? selectedDate;

  const handleSelectDate = (date: Date) => {
    setSelectedDate(date);
    onChange?.(date);
    setIsOpen(false);
  };

  const isDateDisabled = (date: Date): boolean => {
    if (disabledDates?.(date)) return true;
    if (minDate && date < minDate) return true;
    if (maxDate && date > maxDate) return true;
    return false;
  };

  const daysInMonth = useMemo(() => {
    const days: Date[] = [];
    const firstDay = new Date(viewDate.getFullYear(), viewDate.getMonth(), 1);
    const lastDay = new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 0);

    for (let i = firstDay.getDay(); i > 0; i--) {
      const prevMonthDay = new Date(firstDay);
      prevMonthDay.setDate(prevMonthDay.getDate() - i);
      days.push(prevMonthDay);
    }

    for (let i = 1; i <= lastDay.getDate(); i++) {
      days.push(new Date(viewDate.getFullYear(), viewDate.getMonth(), i));
    }

    const remainingDays = 42 - days.length;
    for (let i = 1; i <= remainingDays; i++) {
      days.push(new Date(lastDay.getFullYear(), lastDay.getMonth(), lastDay.getDate() + i));
    }

    return days;
  }, [viewDate]);

  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const formatDate = (date: Date | undefined) => {
    if (!date) return '';
    return `${date.getMonth() + 1}/${date.getDate()}/${date.getFullYear()}`;
  };

  const isSameMonth = (date: Date) => {
    return date.getMonth() === viewDate.getMonth() &&
      date.getFullYear() === viewDate.getFullYear();
  };

  const isToday = (date: Date) => {
    const today = new Date();
    return date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear();
  };

  const isSelected = (date: Date) => {
    return displayedDate &&
      date.getDate() === displayedDate.getDate() &&
      date.getMonth() === displayedDate.getMonth() &&
      date.getFullYear() === displayedDate.getFullYear();
  };

  return (
    <div className={cn("w-full", className)}>
      {label && (
        <label className="block text-sm font-medium text-azure-900 mb-2">
          {label}
        </label>
      )}
      <div className="relative">
        <button
          type="button"
          onClick={() => !disabled && setIsOpen(!isOpen)}
          disabled={disabled}
          className={cn(
            "w-full flex items-center justify-between px-3 py-2 border text-left text-sm rounded-lg",
            "border-azure-300 focus:border-azure-600 focus:ring-1 focus:ring-azure-600",
            disabled && "bg-azure-50 cursor-not-allowed text-azure-400",
            className
          )}
        >
          <span className={cn(!displayedDate && "text-azure-400")}>
            {displayedDate ? formatDate(displayedDate) : placeholder}
          </span>
          <Calendar className="w-4 h-4 text-azure-500" />
        </button>

        {isOpen && (
          <div className="absolute top-full left-0 right-0 z-50 mt-1 bg-white border border-azure-200 shadow-lg p-4 rounded-lg">
            <div className="flex items-center justify-between mb-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() =>
                  setViewDate(new Date(viewDate.setMonth(viewDate.getMonth() - 1)))
                }
              >
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <h3 className="text-sm font-semibold text-azure-900">
                {monthNames[viewDate.getMonth()]} {viewDate.getFullYear()}
              </h3>
              <Button
                variant="ghost"
                size="sm"
                onClick={() =>
                  setViewDate(new Date(viewDate.setMonth(viewDate.getMonth() + 1)))
                }
              >
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>

            <div className="grid grid-cols-7 gap-1 mb-2">
              {weekDays.map((day) => (
                <div
                  key={day}
                  className="text-center text-xs font-medium text-azure-500 py-2"
                >
                  {day}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-1">
              {daysInMonth.map((date, index) => {
                const disabled = isDateDisabled(date);
                const sameMonth = isSameMonth(date);
                const today = isToday(date);
                const selected = isSelected(date);

                return (
                  <button
                    key={index}
                    type="button"
                    onClick={() => !disabled && handleSelectDate(date)}
                    disabled={disabled}
                    className={cn(
                      "w-8 h-8 text-sm flex items-center justify-center rounded transition-colors",
                      !sameMonth && "text-azure-300",
                      sameMonth && "text-azure-700",
                      today && "border border-azure-300",
                      selected && "bg-azure-600 text-white",
                      !selected && !disabled && sameMonth && "hover:bg-azure-100",
                      disabled && "text-azure-300 cursor-not-allowed"
                    )}
                  >
                    {date.getDate()}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
