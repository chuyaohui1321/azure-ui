import { useState, useEffect, useCallback } from 'react';

type UseLocalStorageOptions<T> = {
  serialize?: (value: T) => string;
  deserialize?: (value: string) => T;
  sync?: boolean;
};

const defaultOptions = {
  serialize: JSON.stringify,
  deserialize: JSON.parse,
  sync: true,
};

export function useLocalStorage<T>(
  key: string,
  initialValue: T,
  options: UseLocalStorageOptions<T> = {},
) {
  const { serialize, deserialize, sync } = { ...defaultOptions, ...options };

  const readValue = useCallback((): T => {
    if (typeof window === 'undefined') {
      return initialValue;
    }

    try {
      const item = window.localStorage.getItem(key);
      return item ? deserialize(item) : initialValue;
    } catch (error) {
      console.warn(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  }, [key, initialValue, deserialize]);

  const [storedValue, setStoredValue] = useState<T>(readValue);

  const setValue = useCallback(
    (value: T | ((val: T) => T)) => {
      try {
        const valueToStore = value instanceof Function ? value(storedValue) : value;
        setStoredValue(valueToStore);

        if (typeof window !== 'undefined') {
          window.localStorage.setItem(key, serialize(valueToStore));
        }
      } catch (error) {
        console.warn(`Error setting localStorage key "${key}":`, error);
      }
    },
    [key, storedValue, serialize],
  );

  const removeValue = useCallback(() => {
    try {
      setStoredValue(initialValue);
      if (typeof window !== 'undefined') {
        window.localStorage.removeItem(key);
      }
    } catch (error) {
      console.warn(`Error removing localStorage key "${key}":`, error);
    }
  }, [key, initialValue]);

  useEffect(() => {
    setStoredValue(readValue());
  }, [readValue]);

  useEffect(() => {
    if (!sync || typeof window === 'undefined') return;

    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === key && e.newValue !== null) {
        setStoredValue(deserialize(e.newValue));
      }
    };

    const handleCustomStorageChange = (e: CustomEvent) => {
      if (e.detail.key === key) {
        setStoredValue(readValue());
      }
    };

    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('local-storage', handleCustomStorageChange as EventListener);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('local-storage', handleCustomStorageChange as EventListener);
    };
  }, [key, readValue, deserialize, sync]);

  return [storedValue, setValue, removeValue] as const;
}

export function useLocalStorageBoolean(
  key: string,
  initialValue: boolean,
) {
  return useLocalStorage(key, initialValue, {
    serialize: (value) => String(value),
    deserialize: (value) => value === 'true',
  });
}

export function useLocalStorageNumber(
  key: string,
  initialValue: number,
) {
  return useLocalStorage(key, initialValue, {
    serialize: (value) => String(value),
    deserialize: (value) => Number(value),
  });
}

export function useLocalStorageString(
  key: string,
  initialValue: string,
) {
  return useLocalStorage(key, initialValue, {
    serialize: (value) => value,
    deserialize: (value) => value,
  });
}

export function useLocalStorageArray<T>(
  key: string,
  initialValue: T[],
) {
  return useLocalStorage(key, initialValue, {
    serialize: JSON.stringify,
    deserialize: JSON.parse,
  });
}

export function useLocalStorageObject<T extends Record<string, unknown>>(
  key: string,
  initialValue: T,
) {
  return useLocalStorage(key, initialValue, {
    serialize: JSON.stringify,
    deserialize: JSON.parse,
  });
}
