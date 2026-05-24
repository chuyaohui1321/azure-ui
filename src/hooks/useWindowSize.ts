import { useState, useEffect, useCallback } from 'react';

type WindowSize = {
  width: number;
  height: number;
};

type UseWindowSizeOptions = {
  debounce?: number;
  initialWidth?: number;
  initialHeight?: number;
};

export function useWindowSize(options: UseWindowSizeOptions = {}): WindowSize {
  const { debounce = 100, initialWidth, initialHeight } = options;

  const [windowSize, setWindowSize] = useState<WindowSize>({
    width: typeof window !== 'undefined' ? window.innerWidth : initialWidth || 0,
    height: typeof window !== 'undefined' ? window.innerHeight : initialHeight || 0,
  });

  const handleResize = useCallback(() => {
    setWindowSize({
      width: window.innerWidth,
      height: window.innerHeight,
    });
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    let timeoutId: NodeJS.Timeout | null = null;

    const debouncedHandleResize = () => {
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
      timeoutId = setTimeout(handleResize, debounce);
    };

    window.addEventListener('resize', debouncedHandleResize);
    window.addEventListener('orientationchange', debouncedHandleResize);

    return () => {
      window.removeEventListener('resize', debouncedHandleResize);
      window.removeEventListener('orientationchange', debouncedHandleResize);
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
    };
  }, [debounce, handleResize]);

  return windowSize;
}

export function useIsMobile(breakpoint: number = 768): boolean {
  const { width } = useWindowSize();
  return width < breakpoint;
}

export function useIsTablet(minBreakpoint: number = 768, maxBreakpoint: number = 1024): boolean {
  const { width } = useWindowSize();
  return width >= minBreakpoint && width < maxBreakpoint;
}

export function useIsDesktop(breakpoint: number = 1024): boolean {
  const { width } = useWindowSize();
  return width >= breakpoint;
}

export function useBreakpoint(breakpoints: Record<string, number> = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
}): string {
  const { width } = useWindowSize();
  
  const sortedBreakpoints = Object.entries(breakpoints)
    .sort(([, a], [, b]) => b - a);

  for (const [name, breakpoint] of sortedBreakpoints) {
    if (width >= breakpoint) {
      return name;
    }
  }

  return 'xs';
}

export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState<boolean>(
    typeof window !== 'undefined' ? window.matchMedia(query).matches : false,
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const mediaQueryList = window.matchMedia(query);
    
    const handleMediaQueryChange = (event: MediaQueryListEvent) => {
      setMatches(event.matches);
    };

    mediaQueryList.addEventListener('change', handleMediaQueryChange);

    return () => {
      mediaQueryList.removeEventListener('change', handleMediaQueryChange);
    };
  }, [query]);

  return matches;
}
