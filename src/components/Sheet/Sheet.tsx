import React, { createContext, useContext, useState, useRef, useEffect } from 'react';
import { X } from 'lucide-react';
import { createPortal } from 'react-dom';
import { cn } from '../../lib/utils';

type SheetSide = 'left' | 'right' | 'top' | 'bottom';

interface SheetContextType {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  side: SheetSide;
}

const SheetContext = createContext<SheetContextType | undefined>(undefined);

export interface SheetProps {
  children: React.ReactNode;
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  side?: SheetSide;
}

export function Sheet({
  children,
  defaultOpen = false,
  open: controlledOpen,
  onOpenChange,
  side = 'right',
}: SheetProps) {
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const isOpen = controlledOpen ?? internalOpen;

  const setIsOpen = (open: boolean) => {
    if (onOpenChange) {
      onOpenChange(open);
    } else {
      setInternalOpen(open);
    }
  };

  return (
    <SheetContext.Provider value={{ isOpen, setIsOpen, side }}>
      {children}
    </SheetContext.Provider>
  );
}

export interface SheetTriggerProps {
  children: React.ReactNode;
  asChild?: boolean;
  className?: string;
}

export function SheetTrigger({
  children,
  asChild = false,
  className,
}: SheetTriggerProps) {
  const context = useContext(SheetContext);
  if (!context) throw new Error('SheetTrigger must be used within Sheet');

  const { setIsOpen } = context;

  if (asChild) {
    return React.cloneElement(React.Children.only(children as React.ReactElement), {
      onClick: () => setIsOpen(true),
    });
  }

  return (
    <button onClick={() => setIsOpen(true)} className={className}>
      {children}
    </button>
  );
}

export interface SheetContentProps {
  children: React.ReactNode;
  className?: string;
  overlayClassName?: string;
  closeButtonClassName?: string;
  hideCloseButton?: boolean;
  preventCloseOnOverlayClick?: boolean;
}

export function SheetContent({
  children,
  className,
  overlayClassName,
  closeButtonClassName,
  hideCloseButton = false,
  preventCloseOnOverlayClick = false,
}: SheetContentProps) {
  const context = useContext(SheetContext);
  if (!context) throw new Error('SheetContent must be used within Sheet');

  const { isOpen, setIsOpen, side } = context;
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
        setIsOpen(false);
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, setIsOpen]);

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (!preventCloseOnOverlayClick && e.target === overlayRef.current) {
      setIsOpen(false);
    }
  };

  if (!isOpen) return null;

  const sideStyles = {
    left: 'left-0 top-0 h-full w-3/4 max-w-sm translate-x-[-100%]',
    right: 'right-0 top-0 h-full w-3/4 max-w-sm translate-x-[100%]',
    top: 'top-0 left-0 w-full h-auto max-h-[50vh] translate-y-[-100%]',
    bottom: 'bottom-0 left-0 w-full h-auto max-h-[50vh] translate-y-[100%]',
  };

  return createPortal(
    <div className="fixed inset-0 z-50">
      <div
        ref={overlayRef}
        className={cn(
          'fixed inset-0 bg-azure-900/50 transition-opacity duration-300',
          overlayClassName
        )}
        onClick={handleOverlayClick}
      />
      <div
        className={cn(
          'fixed bg-white shadow-xl transition-transform duration-300 ease-out',
          sideStyles[side],
          isOpen && 'translate-x-0 translate-y-0',
          className
        )}
      >
        <div className="flex flex-col h-full">
          {!hideCloseButton && (
            <div className="flex items-center justify-end p-4 border-b border-azure-200">
              <button
                onClick={() => setIsOpen(false)}
                className={cn(
                  'p-2 hover:bg-azure-100 rounded-lg transition-colors',
                  closeButtonClassName
                )}
              >
                <X className="w-5 h-5 text-azure-600" />
              </button>
            </div>
          )}
          <div className="flex-1 overflow-auto p-4">
            {children}
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}

export interface SheetHeaderProps {
  children: React.ReactNode;
  className?: string;
}

export function SheetHeader({ children, className }: SheetHeaderProps) {
  return (
    <div className={cn('flex flex-col space-y-1.5 text-center sm:text-left', className)}>
      {children}
    </div>
  );
}

export interface SheetTitleProps {
  children: React.ReactNode;
  className?: string;
}

export function SheetTitle({ children, className }: SheetTitleProps) {
  return (
    <h2 className={cn('text-lg font-semibold text-azure-900', className)}>
      {children}
    </h2>
  );
}

export interface SheetDescriptionProps {
  children: React.ReactNode;
  className?: string;
}

export function SheetDescription({ children, className }: SheetDescriptionProps) {
  return (
    <p className={cn('text-sm text-azure-600', className)}>
      {children}
    </p>
  );
}

export interface SheetFooterProps {
  children: React.ReactNode;
  className?: string;
}

export function SheetFooter({ children, className }: SheetFooterProps) {
  return (
    <div className={cn('flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2 mt-4', className)}>
      {children}
    </div>
  );
}
