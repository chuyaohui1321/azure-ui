import React from 'react';
import { cn } from '../../lib/utils';

export interface FormProps extends React.FormHTMLAttributes<HTMLFormElement> {
  children: React.ReactNode;
  className?: string;
}

export function Form({
  children,
  className,
  onSubmit,
  ...props
}: FormProps) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit?.(e);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={cn("space-y-6", className)}
      {...props}
    >
      {children}
    </form>
  );
}

export interface FormFieldProps {
  label?: string;
  helperText?: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
  className?: string;
  id?: string;
}

export function FormField({
  label,
  helperText,
  error,
  required = false,
  children,
  className,
  id,
}: FormFieldProps) {
  return (
    <div className={cn("space-y-2", className)}>
      {label && (
        <label
          htmlFor={id}
          className="block text-sm font-medium text-azure-900"
        >
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      {children}
      {(helperText || error) && (
        <p
          className={cn(
            "text-sm",
            error ? "text-red-500" : "text-azure-500"
          )}
        >
          {error || helperText}
        </p>
      )}
    </div>
  );
}

export interface FormLabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  children: React.ReactNode;
  className?: string;
  required?: boolean;
}

export function FormLabel({
  children,
  className,
  required = false,
  ...props
}: FormLabelProps) {
  return (
    <label
      className={cn("block text-sm font-medium text-azure-900", className)}
      {...props}
    >
      {children}
      {required && <span className="text-red-500 ml-1">*</span>}
    </label>
  );
}

export interface FormMessageProps {
  children: React.ReactNode;
  className?: string;
  type?: 'error' | 'helper' | 'success';
}

export function FormMessage({
  children,
  className,
  type = 'helper',
}: FormMessageProps) {
  const colorClasses = {
    error: 'text-red-500',
    helper: 'text-azure-500',
    success: 'text-green-600',
  };

  return (
    <p
      className={cn("text-sm", colorClasses[type], className)}
    >
      {children}
    </p>
  );
}
