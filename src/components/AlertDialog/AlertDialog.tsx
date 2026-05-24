import React from 'react';
import { X, AlertCircle, CheckCircle, AlertTriangle, Info } from 'lucide-react';
import { Button } from '../Button';
import { cn } from '../../lib/utils';

export interface AlertDialogProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children?: React.ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'error' | 'info';
  confirmText?: string;
  cancelText?: string;
  onConfirm?: () => void;
  showCancel?: boolean;
  disabled?: boolean;
  loading?: boolean;
  className?: string;
}

const iconMap = {
  default: AlertCircle,
  success: CheckCircle,
  warning: AlertTriangle,
  error: AlertCircle,
  info: Info,
};

const variantClasses = {
  default: 'text-azure-600 bg-azure-100',
  success: 'text-green-600 bg-green-100',
  warning: 'text-yellow-600 bg-yellow-100',
  error: 'text-red-600 bg-red-100',
  info: 'text-azure-600 bg-azure-100',
};

export function AlertDialog({
  isOpen,
  onClose,
  title,
  description,
  children,
  variant = 'default',
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  onConfirm,
  showCancel = true,
  disabled = false,
  loading = false,
  className,
}: AlertDialogProps) {
  const Icon = iconMap[variant];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div 
        className="fixed inset-0 bg-azure-900/50"
        onClick={onClose}
      />
      <div className={cn(
        "relative bg-white rounded-lg shadow-xl w-full max-w-md mx-4",
        className
      )}>
        <div className="flex items-start justify-between p-6 border-b border-azure-200">
          <div className="flex items-start gap-3">
            <div className={cn(
              "p-2 rounded-full",
              variantClasses[variant]
            )}>
              <Icon className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-azure-900">{title}</h3>
              {description && (
                <p className="mt-1 text-sm text-azure-600">{description}</p>
              )}
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 hover:bg-azure-100 rounded transition-colors"
          >
            <X className="w-5 h-5 text-azure-500" />
          </button>
        </div>
        
        {children && (
          <div className="p-6">
            {children}
          </div>
        )}
        
        <div className="flex justify-end gap-3 p-6 border-t border-azure-200">
          {showCancel && (
            <Button
              variant="ghost"
              onClick={onClose}
              disabled={disabled || loading}
            >
              {cancelText}
            </Button>
          )}
          <Button
            variant={variant === 'error' ? 'destructive' : 'default'}
            onClick={() => {
              onConfirm?.();
              onClose();
            }}
            disabled={disabled || loading}
            loading={loading}
          >
            {confirmText}
          </Button>
        </div>
      </div>
    </div>
  );
}
