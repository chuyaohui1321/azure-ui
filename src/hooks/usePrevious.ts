import { useRef, useEffect, useState } from 'react';

export function usePrevious<T>(value: T): T | undefined {
  const ref = useRef<T>();

  useEffect(() => {
    ref.current = value;
  }, [value]);

  return ref.current;
}

export function usePreviousDistinct<T>(value: T, compare?: (prev: T, next: T) => boolean): T | undefined {
  const [previous, setPrevious] = useState<T>();
  const [current, setCurrent] = useState<T>(value);

  useEffect(() => {
    const isEqual = compare ? compare(current, value) : current === value;

    if (!isEqual) {
      setPrevious(current);
      setCurrent(value);
    }
  }, [value, current, compare]);

  return previous;
}

export function useHistory<T>(value: T, capacity: number = 10): {
  history: T[];
  back: () => T | undefined;
  forward: () => T | undefined;
  go: (index: number) => T | undefined;
  current: T;
  index: number;
} {
  const [history, setHistory] = useState<T[]>([value]);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    setHistory((prev) => {
      const newHistory = prev.slice(0, index + 1);
      newHistory.push(value);
      if (newHistory.length > capacity) {
        return newHistory.slice(newHistory.length - capacity);
      }
      return newHistory;
    });
    setIndex((prev) => prev + 1);
  }, [value, capacity]);

  const back = () => {
    if (index > 0) {
      const newIndex = index - 1;
      setIndex(newIndex);
      return history[newIndex];
    }
    return undefined;
  };

  const forward = () => {
    if (index < history.length - 1) {
      const newIndex = index + 1;
      setIndex(newIndex);
      return history[newIndex];
    }
    return undefined;
  };

  const go = (targetIndex: number) => {
    if (targetIndex >= 0 && targetIndex < history.length) {
      setIndex(targetIndex);
      return history[targetIndex];
    }
    return undefined;
  };

  return {
    history,
    back,
    forward,
    go,
    current: history[index],
    index,
  };
}

export function useUpdateEffect(
  effect: React.EffectCallback,
  deps?: React.DependencyList,
) {
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    return effect();
  }, deps);
}

export function useCompare<T>(value: T) {
  const previous = usePrevious(value);
  const changed = previous !== value;

  return {
    changed,
    previous,
    current: value,
  };
}

export function useDidUpdate(): () => boolean {
  const firstRenderRef = useRef(true);

  useEffect(() => {
    firstRenderRef.current = false;
  }, []);

  return () => !firstRenderRef.current;
}

export function useFirstMountState(): boolean {
  const isFirst = useRef(true);

  if (isFirst.current) {
    isFirst.current = false;
    return true;
  }

  return isFirst.current;
}

export function useCounter(initialValue: number = 0, options?: {
  min?: number;
  max?: number;
  step?: number;
}) {
  const [count, setCount] = useState(initialValue);
  const { min, max, step = 1 } = options || {};

  const increment = useCallback(() => {
    setCount((prev) => {
      const next = prev + step;
      return max !== undefined ? Math.min(next, max) : next;
    });
  }, [step, max]);

  const decrement = useCallback(() => {
    setCount((prev) => {
      const next = prev - step;
      return min !== undefined ? Math.max(next, min) : next;
    });
  }, [step, min]);

  const reset = useCallback(() => {
    setCount(initialValue);
  }, [initialValue]);

  const set = useCallback((value: number) => {
    setCount(() => {
      let newValue = value;
      if (min !== undefined) {
        newValue = Math.max(newValue, min);
      }
      if (max !== undefined) {
        newValue = Math.min(newValue, max);
      }
      return newValue;
    });
  }, [min, max]);

  return {
    count,
    increment,
    decrement,
    reset,
    set,
  };
}
