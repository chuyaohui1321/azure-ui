import React, { useState, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '../Button';
import { cn } from '../../lib/utils';

export interface CarouselProps {
  children: React.ReactNode;
  slidesPerView?: number;
  autoplay?: boolean;
  autoplayInterval?: number;
  showControls?: boolean;
  showIndicators?: boolean;
  className?: string;
  slideClassName?: string;
}

export function Carousel({
  children,
  slidesPerView = 1,
  autoplay = false,
  autoplayInterval = 3000,
  showControls = true,
  showIndicators = true,
  className,
  slideClassName,
}: CarouselProps) {
  const slides = React.Children.toArray(children);
  const [currentIndex, setCurrentIndex] = useState(0);
  const maxIndex = Math.max(0, slides.length - slidesPerView);

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  }, [maxIndex]);

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  }, [maxIndex]);

  const handleDotClick = useCallback((index: number) => {
    setCurrentIndex(index);
  }, []);

  React.useEffect(() => {
    if (autoplay) {
      const interval = setInterval(handleNext, autoplayInterval);
      return () => clearInterval(interval);
    }
  }, [autoplay, autoplayInterval, handleNext]);

  const visibleSlides = slides.slice(
    currentIndex,
    currentIndex + slidesPerView
  );

  return (
    <div className={cn("relative", className)}>
      <div className="overflow-hidden rounded-lg border border-azure-200">
        <div
          className="flex transition-transform duration-300 ease-out"
          style={{
            transform: `translateX(-${currentIndex * (100 / slidesPerView)}%)`,
          }}
        >
          {slides.map((slide, index) => (
            <div
              key={index}
              className={cn(
                "flex-shrink-0",
                slideClassName
              )}
              style={{
                width: `${100 / slidesPerView}%`,
              }}
            >
              {slide}
            </div>
          ))}
        </div>
      </div>

      {showControls && slides.length > slidesPerView && (
        <>
          <Button
            variant="ghost"
            size="sm"
            className="absolute left-2 top-1/2 -translate-y-1/2 z-10 bg-white/90 hover:bg-white"
            onClick={handlePrev}
          >
            <ChevronLeft className="w-4 h-4 text-azure-700" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="absolute right-2 top-1/2 -translate-y-1/2 z-10 bg-white/90 hover:bg-white"
            onClick={handleNext}
          >
            <ChevronRight className="w-4 h-4 text-azure-700" />
          </Button>
        </>
      )}

      {showIndicators && slides.length > slidesPerView && (
        <div className="flex justify-center gap-2 mt-4">
          {Array.from({ length: maxIndex + 1 }).map((_, index) => (
            <button
              key={index}
              onClick={() => handleDotClick(index)}
              className={cn(
                "w-2 h-2 rounded-full transition-colors",
                currentIndex === index ? "bg-azure-600" : "bg-azure-300"
              )}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
