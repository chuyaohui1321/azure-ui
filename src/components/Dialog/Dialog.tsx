import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { createPortal } from 'react-dom';
import { cn } from '../../lib/utils';

export interface DialogProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  children?: React.ReactNode;
  className?: string;
  overlayClassName?: string;
  contentClassName?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  hideCloseButton?: boolean;
  preventCloseOnOverlayClick?: boolean;
}

const sizeClasses = {
  sm: 'max-w-sm',
  md: 'max-w-md',
  lg: 'max-w-lg',
  xl: 'max-w-xl',
  full: 'max-w-full mx-4',
};

export function Dialog({
  isOpen,
  onClose,
  title,
  description,
  children,
  className,
  overlayClassName,
  contentClassName,
  size = 'md',
  hideCloseButton = false,
  preventCloseOnOverlayClick = false,
}: DialogProps) {
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (!preventCloseOnOverlayClick && e.target === overlayRef.current) {
      onClose();
    }
  };

  if (!isOpen) return null;

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        ref={overlayRef}
        className={cn(
          "fixed inset-0 bg-azure-900/50 transition-opacity duration-300",
          overlayClassName
        )}
        onClick={handleOverlayClick}
      />
      
      <div className={cn(
        "relative bg-white rounded-lg shadow-xl w-full mx-4 transform transition-all duration-300 scale-100",
        sizeClasses[size],
        className
      )}>
        {(title || description || !hideCloseButton) && (
          <div className="flex items-start justify-between p-6 border-b border-azure-200">
            {(title || description) && (
              <div>
                {title && <h3 className="text-lg font-semibold text-azure-900">{title}</h3>}
                {description && (
                  <p className="mt-1 text-sm text-azure-600">{description}</p>
                )}
              </div>
            )}
            {!hideCloseButton && (
              <button
                onClick={onClose}
                className="p-1 hover:bg-azure-100 rounded transition-colors ml-4"
                aria-label="Close dialog"
              >
                <X className="w-5 h-5 text-azure-500" />
              </button>
            )}
          </div>
        )}
        
        <div className={cn("p-6", contentClassName)}>
          {children}
        </div>
      </div>
    </div>,
    document.body
  );
}
