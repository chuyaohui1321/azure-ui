import React, { useMemo } from 'react';
import { ChevronLeft, ChevronRight, MoreHorizontal } from 'lucide-react';
import { Button } from '../Button';
import { cn } from '../../lib/utils';

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  showFirstLast?: boolean;
  showPreviousNext?: boolean;
  showPageNumbers?: boolean;
  siblings?: number;
  boundaries?: number;
  className?: string;
}

export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  showFirstLast = true,
  showPreviousNext = true,
  showPageNumbers = true,
  siblings = 1,
  boundaries = 1,
  className,
}: PaginationProps) {
  const range = (start: number, end: number) => {
    const length = end - start + 1;
    return Array.from({ length }, (_, idx) => idx + start);
  };

  const pageNumbers = useMemo(() => {
    const totalPageNumbers = siblings * 2 + 3 + boundaries * 2;
    
    if (totalPageNumbers >= totalPages) {
      return range(1, totalPages);
    }

    const leftSiblingIndex = Math.max(currentPage - siblings, boundaries);
    const rightSiblingIndex = Math.min(currentPage + siblings, totalPages - boundaries + 1);

    const shouldShowLeftDots = leftSiblingIndex > boundaries + 1;
    const shouldShowRightDots = rightSiblingIndex < totalPages - boundaries;

    if (!shouldShowLeftDots && shouldShowRightDots) {
      const leftItemCount = 2 * boundaries + 2 * siblings + 1;
      const leftRange = range(1, leftItemCount);
      return [...leftRange, '...', totalPages];
    }

    if (shouldShowLeftDots && !shouldShowRightDots) {
      const rightItemCount = 2 * boundaries + 2 * siblings + 1;
      const rightRange = range(totalPages - rightItemCount + 1, totalPages);
      return [1, '...', ...rightRange];
    }

    if (shouldShowLeftDots && shouldShowRightDots) {
      const middleRange = range(leftSiblingIndex, rightSiblingIndex);
      return [1, '...', ...middleRange, '...', totalPages];
    }

    return range(1, totalPages);
  }, [currentPage, totalPages, siblings, boundaries]);

  return (
    <nav
      className={cn("flex items-center justify-center gap-1", className)}
      aria-label="Pagination"
    >
      {showFirstLast && (
        <Button
          variant="ghost"
          size="sm"
          disabled={currentPage === 1}
          onClick={() => onPageChange(1)}
        >
          First
        </Button>
      )}
      
      {showPreviousNext && (
        <Button
          variant="ghost"
          size="sm"
          disabled={currentPage === 1}
          onClick={() => onPageChange(currentPage - 1)}
        >
          <ChevronLeft className="w-4 h-4 text-azure-700" />
        </Button>
      )}
      
      {showPageNumbers && pageNumbers.map((pageNum, index) => {
        if (pageNum === '...') {
          return (
            <span
              key={`ellipsis-${index}`}
              className="flex items-center justify-center w-10 h-10 text-azure-500"
            >
              <MoreHorizontal className="w-4 h-4" />
            </span>
          );
        }

        return (
          <Button
            key={pageNum}
            variant={pageNum === currentPage ? 'default' : 'ghost'}
            size="sm"
            onClick={() => onPageChange(pageNum as number)}
          >
            {pageNum}
          </Button>
        );
      })}
      
      {showPreviousNext && (
        <Button
          variant="ghost"
          size="sm"
          disabled={currentPage === totalPages}
          onClick={() => onPageChange(currentPage + 1)}
        >
          <ChevronRight className="w-4 h-4 text-azure-700" />
        </Button>
      )}
      
      {showFirstLast && (
        <Button
          variant="ghost"
          size="sm"
          disabled={currentPage === totalPages}
          onClick={() => onPageChange(totalPages)}
        >
          Last
        </Button>
      )}
    </nav>
  );
}
