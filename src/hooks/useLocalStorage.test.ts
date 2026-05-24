import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import {
  useLocalStorage,
  useLocalStorageBoolean,
  useLocalStorageNumber,
  useLocalStorageString,
  useLocalStorageArray,
  useLocalStorageObject,
} from './useLocalStorage';

describe('useLocalStorage', () => {
  const key = 'test-key';
  const initialValue = 'initial value';

  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should initialize with default value', () => {
    const { result } = renderHook(() => useLocalStorage(key, initialValue));
    expect(result.current[0]).toBe(initialValue);
  });

  it('should update value in localStorage', () => {
    const { result } = renderHook(() => useLocalStorage(key, initialValue));
    const newValue = 'new value';

    act(() => {
      result.current[1](newValue);
    });

    expect(result.current[0]).toBe(newValue);
    expect(localStorage.getItem(key)).toBe(JSON.stringify(newValue));
  });

  it('should update value using function updater', () => {
    const { result } = renderHook(() => useLocalStorage(key, 0));

    act(() => {
      result.current[1]((prev) => prev + 1);
    });

    expect(result.current[0]).toBe(1);
    expect(localStorage.getItem(key)).toBe(JSON.stringify(1));
  });

  it('should remove value from localStorage', () => {
    const { result } = renderHook(() => useLocalStorage(key, initialValue));

    act(() => {
      result.current[1]('test');
    });

    expect(localStorage.getItem(key)).not.toBeNull();

    act(() => {
      result.current[2]();
    });

    expect(localStorage.getItem(key)).toBeNull();
  });

  it('should read existing value from localStorage', () => {
    const existingValue = 'existing value';
    localStorage.setItem(key, JSON.stringify(existingValue));

    const { result } = renderHook(() => useLocalStorage(key, initialValue));
    expect(result.current[0]).toBe(existingValue);
  });

  it('should use custom serialize/deserialize', () => {
    const { result } = renderHook(() =>
      useLocalStorage(key, 42, {
        serialize: (value) => `custom-${value}`,
        deserialize: (value) => parseInt(value.split('-')[1]),
      })
    );

    expect(result.current[0]).toBe(42);

    act(() => {
      result.current[1](100);
    });

    expect(result.current[0]).toBe(100);
    expect(localStorage.getItem(key)).toBe('custom-100');
  });

  describe('type-specific hooks', () => {
    it('useLocalStorageBoolean should work correctly', () => {
      const { result } = renderHook(() => useLocalStorageBoolean('bool-key', false));
      
      expect(result.current[0]).toBe(false);

      act(() => {
        result.current[1](true);
      });

      expect(result.current[0]).toBe(true);
      expect(localStorage.getItem('bool-key')).toBe('true');
    });

    it('useLocalStorageNumber should work correctly', () => {
      const { result } = renderHook(() => useLocalStorageNumber('num-key', 42));
      
      expect(result.current[0]).toBe(42);

      act(() => {
        result.current[1](100);
      });

      expect(result.current[0]).toBe(100);
      expect(localStorage.getItem('num-key')).toBe('100');
    });

    it('useLocalStorageString should work correctly', () => {
      const { result } = renderHook(() => useLocalStorageString('str-key', 'hello'));
      
      expect(result.current[0]).toBe('hello');

      act(() => {
        result.current[1]('world');
      });

      expect(result.current[0]).toBe('world');
      expect(localStorage.getItem('str-key')).toBe('world');
    });

    it('useLocalStorageArray should work correctly', () => {
      const { result } = renderHook(() => useLocalStorageArray('arr-key', [1, 2, 3]));
      
      expect(result.current[0]).toEqual([1, 2, 3]);

      act(() => {
        result.current[1]([4, 5, 6]);
      });

      expect(result.current[0]).toEqual([4, 5, 6]);
      expect(localStorage.getItem('arr-key')).toBe('[4,5,6]');
    });

    it('useLocalStorageObject should work correctly', () => {
      const { result } = renderHook(() =>
        useLocalStorageObject('obj-key', { a: 1 })
      );
      
      expect(result.current[0]).toEqual({ a: 1 });

      act(() => {
        result.current[1]({ b: 2 });
      });

      expect(result.current[0]).toEqual({ b: 2 });
      expect(localStorage.getItem('obj-key')).toBe('{"b":2}');
    });
  });
});
