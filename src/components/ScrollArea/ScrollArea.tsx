import React, { useRef, useState, useEffect } from 'react';
import { cn } from '../../lib/utils';

export interface ScrollAreaProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  viewportClassName?: string;
  scrollbars?: 'vertical' | 'horizontal' | 'both';
  type?: 'auto' | 'always' | 'hover' | 'scroll' | 'never';
  orientation?: 'vertical' | 'horizontal';
}

export function ScrollArea({
  children,
  className,
  viewportClassName,
  scrollbars = 'both',
  type = 'hover',
  orientation = 'vertical',
  ...props
}: ScrollAreaProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [isScrolling, setIsScrolling] = useState(false);
  const [hasVerticalScroll, setHasVerticalScroll] = useState(false);
  const [hasHorizontalScroll, setHasHorizontalScroll] = useState(false);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const checkScroll = () => {
      setHasVerticalScroll(viewport.scrollHeight > viewport.clientHeight);
      setHasHorizontalScroll(viewport.scrollWidth > viewport.clientWidth);
    };

    checkScroll();

    const resizeObserver = new ResizeObserver(checkScroll);
    resizeObserver.observe(viewport);

    return () => {
      resizeObserver.disconnect();
    };
  }, []);

  const handleScroll = () => {
    setIsScrolling(true);
    const timer = setTimeout(() => setIsScrolling(false), 150);
    return () => clearTimeout(timer);
  };

  const showScrollbars = type === 'always' || type === 'scroll' || (type === 'hover' && isScrolling);

  return (
    <div className={cn('relative overflow-hidden', className)} {...props}>
      <div
        ref={viewportRef}
        className={cn(
          'w-full h-full overflow-auto',
          (scrollbars === 'both' || scrollbars === 'vertical') && 'pr-2',
          (scrollbars === 'both' || scrollbars === 'horizontal') && 'pb-2',
          viewportClassName
        )}
        onScroll={handleScroll}
      >
        {children}
      </div>
      
      {showScrollbars && (scrollbars === 'both' || scrollbars === 'vertical') && hasVerticalScroll && (
        <Scrollbar orientation="vertical" viewportRef={viewportRef} />
      )}
      
      {showScrollbars && (scrollbars === 'both' || scrollbars === 'horizontal') && hasHorizontalScroll && (
        <Scrollbar orientation="horizontal" viewportRef={viewportRef} />
      )}
    </div>
  );
}

interface ScrollbarProps {
  orientation: 'vertical' | 'horizontal';
  viewportRef: React.RefObject<HTMLDivElement>;
}

function Scrollbar({ orientation, viewportRef }: ScrollbarProps) {
  const [thumbSize, setThumbSize] = useState(0);
  const [thumbPosition, setThumbPosition] = useState(0);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const updateScrollbar = () => {
      const isVertical = orientation === 'vertical';
      const scrollSize = isVertical ? viewport.scrollHeight : viewport.scrollWidth;
      const clientSize = isVertical ? viewport.clientHeight : viewport.clientWidth;
      const scrollPos = isVertical ? viewport.scrollTop : viewport.scrollLeft;

      const thumbSizeRatio = Math.min(clientSize / scrollSize, 1);
      const thumbSizeValue = Math.max(thumbSizeRatio * clientSize, 40);
      
      const thumbPositionRatio = scrollPos / (scrollSize - clientSize) || 0;
      const thumbPositionValue = thumbPositionRatio * (clientSize - thumbSizeValue);

      setThumbSize(thumbSizeValue);
      setThumbPosition(thumbPositionValue);
    };

    updateScrollbar();
    viewport.addEventListener('scroll', updateScrollbar);
    window.addEventListener('resize', updateScrollbar);

    return () => {
      viewport.removeEventListener('scroll', updateScrollbar);
      window.removeEventListener('resize', updateScrollbar);
    };
  }, [orientation, viewportRef]);

  const isVertical = orientation === 'vertical';

  return (
    <div
      className={cn(
        'absolute bg-azure-100 rounded-full transition-colors hover:bg-azure-200',
        isVertical
          ? 'right-0.5 top-0 bottom-0 w-2.5'
          : 'bottom-0.5 left-0 right-0 h-2.5'
      )}
    >
      <div
        className="bg-azure-400 rounded-full hover:bg-azure-500"
        style={
          isVertical
            ? { height: thumbSize, transform: `translateY(${thumbPosition}px)` }
            : { width: thumbSize, transform: `translateX(${thumbPosition}px)` }
        }
      />
    </div>
  );
}
