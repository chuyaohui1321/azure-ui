import React, { useState, useRef, useEffect } from 'react';
import { cn } from '../../lib/utils';

export interface ResizableProps {
  children: React.ReactNode;
  defaultSize?: number;
  minSize?: number;
  maxSize?: number;
  className?: string;
  handleClassName?: string;
  direction?: 'horizontal' | 'vertical';
  onResize?: (size: number) => void;
}

export function Resizable({
  children,
  defaultSize = 200,
  minSize = 100,
  maxSize = 500,
  className,
  handleClassName,
  direction = 'horizontal',
  onResize,
}: ResizableProps) {
  const [size, setSize] = useState(defaultSize);
  const [isResizing, setIsResizing] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const startPositionRef = useRef(0);
  const startSizeRef = useRef(0);

  const isHorizontal = direction === 'horizontal';

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsResizing(true);
    startPositionRef.current = isHorizontal ? e.clientX : e.clientY;
    startSizeRef.current = size;
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isResizing) return;

      const currentPosition = isHorizontal ? e.clientX : e.clientY;
      const diff = currentPosition - startPositionRef.current;
      let newSize = isHorizontal 
        ? startSizeRef.current + diff 
        : startSizeRef.current + diff;
      
      newSize = Math.max(minSize, Math.min(maxSize, newSize));
      
      setSize(newSize);
      onResize?.(newSize);
    };

    const handleMouseUp = () => {
      setIsResizing(false);
    };

    if (isResizing) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      document.body.style.cursor = isHorizontal ? 'ew-resize' : 'ns-resize';
      document.body.style.userSelect = 'none';
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
    };
  }, [isResizing, minSize, maxSize, isHorizontal, onResize]);

  return (
    <div
      ref={containerRef}
      className={cn("relative flex", className)}
      style={{
        [isHorizontal ? 'width' : 'height']: `${size}px`,
      }}
    >
      {children}
      <div
        className={cn(
          "absolute z-10 flex items-center justify-center bg-transparent transition-colors",
          isHorizontal
            ? "top-0 bottom-0 right-0 w-1 cursor-ew-resize hover:w-2 hover:bg-azure-200"
            : "left-0 right-0 bottom-0 h-1 cursor-ns-resize hover:h-2 hover:bg-azure-200",
          handleClassName
        )}
        onMouseDown={handleMouseDown}
      >
        <div className={cn(
          "bg-azure-300 rounded-full",
          isHorizontal ? "w-1 h-8" : "w-8 h-1"
        )} />
      </div>
    </div>
  );
}

export interface ResizablePanelProps {
  children: React.ReactNode;
  className?: string;
  defaultSize?: number;
  minSize?: number;
  maxSize?: number;
}

export function ResizablePanel({
  children,
  className,
}: ResizablePanelProps) {
  return (
    <div className={cn("flex-1 overflow-auto", className)}>
      {children}
    </div>
  );
}

export interface ResizableHandleProps {
  className?: string;
}

export function ResizableHandle({
  className,
}: ResizableHandleProps) {
  return (
    <div className={cn("w-1 h-full cursor-col-resize bg-azure-200 hover:bg-azure-400", className)} />
  );
}
