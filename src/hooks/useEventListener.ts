import { useEffect, useRef, useCallback } from 'react';

type EventTarget = HTMLElement | Window | Document | null;

export function useEventListener<K extends keyof HTMLElementEventMap>(
  eventName: K,
  handler: (event: HTMLElementEventMap[K]) => void,
  element?: EventTarget,
  options?: boolean | AddEventListenerOptions,
): void;

export function useEventListener<K extends keyof WindowEventMap>(
  eventName: K,
  handler: (event: WindowEventMap[K]) => void,
  element?: EventTarget,
  options?: boolean | AddEventListenerOptions,
): void;

export function useEventListener<K extends keyof DocumentEventMap>(
  eventName: K,
  handler: (event: DocumentEventMap[K]) => void,
  element?: EventTarget,
  options?: boolean | AddEventListenerOptions,
): void;

export function useEventListener(
  eventName: string,
  handler: (event: Event) => void,
  element: EventTarget = typeof window !== 'undefined' ? window : null,
  options?: boolean | AddEventListenerOptions,
) {
  const savedHandler = useRef<(event: Event) => void>();

  useEffect(() => {
    savedHandler.current = handler;
  }, [handler]);

  useEffect(() => {
    if (!element) return;

    const eventListener = (event: Event) => {
      savedHandler.current?.(event);
    };

    element.addEventListener(eventName, eventListener, options);

    return () => {
      element.removeEventListener(eventName, eventListener, options);
    };
  }, [eventName, element, options]);
}

export function useClickOutside(
  ref: React.RefObject<HTMLElement>,
  handler: (event: MouseEvent | TouchEvent) => void,
) {
  useEventListener(
    'mousedown',
    (event) => {
      const el = ref.current;
      if (!el || el.contains(event.target as Node)) {
        return;
      }
      handler(event);
    },
    typeof window !== 'undefined' ? window : null,
  );

  useEventListener(
    'touchstart',
    (event) => {
      const el = ref.current;
      if (!el || el.contains(event.target as Node)) {
        return;
      }
      handler(event);
    },
    typeof window !== 'undefined' ? window : null,
  );
}

export function useKeyPress(
  targetKey: string,
  handler: (event: KeyboardEvent) => void,
  options?: {
    preventDefault?: boolean;
    stopPropagation?: boolean;
  },
) {
  const { preventDefault = false, stopPropagation = false } = options || {};

  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (event.key === targetKey) {
        if (preventDefault) {
          event.preventDefault();
        }
        if (stopPropagation) {
          event.stopPropagation();
        }
        handler(event);
      }
    },
    [targetKey, handler, preventDefault, stopPropagation],
  );

  useEventListener('keydown', handleKeyDown);
}

export function useHotkeys(
  hotkeys: Record<string, (event: KeyboardEvent) => void>,
  options?: {
    preventDefault?: boolean;
    stopPropagation?: boolean;
    enableOnFormTags?: boolean;
  },
) {
  const {
    preventDefault = true,
    stopPropagation = false,
    enableOnFormTags = false,
  } = options || {};

  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      const target = event.target as HTMLElement;
      const tagName = target.tagName.toLowerCase();
      const isFormTag = ['input', 'textarea', 'select'].includes(tagName);

      if (isFormTag && !enableOnFormTags) {
        return;
      }

      const keys: string[] = [];
      if (event.ctrlKey) keys.push('ctrl');
      if (event.shiftKey) keys.push('shift');
      if (event.altKey) keys.push('alt');
      if (event.metaKey) keys.push('meta');

      if (!['ctrl', 'shift', 'alt', 'meta'].includes(event.key.toLowerCase())) {
        keys.push(event.key.toLowerCase());
      }

      const hotkey = keys.join('+');
      const handler = hotkeys[hotkey];

      if (handler) {
        if (preventDefault) {
          event.preventDefault();
        }
        if (stopPropagation) {
          event.stopPropagation();
        }
        handler(event);
      }
    },
    [hotkeys, preventDefault, stopPropagation, enableOnFormTags],
  );

  useEventListener('keydown', handleKeyDown);
}

export function useScroll(
  handler: (event: Event) => void,
  element: EventTarget = typeof window !== 'undefined' ? window : null,
  options?: {
    debounce?: number;
  },
) {
  const { debounce = 0 } = options || {};

  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const debouncedHandler = useCallback(
    (event: Event) => {
      if (debounce > 0) {
        if (timeoutRef.current) {
          clearTimeout(timeoutRef.current);
        }
        timeoutRef.current = setTimeout(() => handler(event), debounce);
      } else {
        handler(event);
      }
    },
    [handler, debounce],
  );

  useEventListener('scroll', debouncedHandler, element);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);
}
