import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useDebounce, useDebouncedCallback, useDebouncedState } from './useDebounce';

describe('useDebounce', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('should return initial value immediately', () => {
    const { result } = renderHook(() => useDebounce('initial', 100));
    expect(result.current).toBe('initial');
  });

  it('should update value after delay', () => {
    const { result, rerender } = renderHook(
      (props) => useDebounce(props.value, props.delay),
      { initialProps: { value: 'initial', delay: 100 } }
    );

    expect(result.current).toBe('initial');

    rerender({ value: 'updated', delay: 100 });
    expect(result.current).toBe('initial');

    act(() => {
      vi.advanceTimersByTime(100);
    });

    expect(result.current).toBe('updated');
  });

  it('should cancel previous timeout on update', () => {
    const { result, rerender } = renderHook(
      (props) => useDebounce(props.value, props.delay),
      { initialProps: { value: 'v1', delay: 100 } }
    );

    rerender({ value: 'v2', delay: 100 });
    act(() => {
      vi.advanceTimersByTime(50);
    });

    rerender({ value: 'v3', delay: 100 });
    act(() => {
      vi.advanceTimersByTime(50);
    });

    expect(result.current).toBe('v1');

    act(() => {
      vi.advanceTimersByTime(50);
    });

    expect(result.current).toBe('v3');
  });
});

describe('useDebouncedCallback', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('should call callback after delay', () => {
    const callback = vi.fn();
    const { result } = renderHook(() => useDebouncedCallback(callback, 100));

    act(() => {
      result.current.run();
    });

    expect(callback).not.toHaveBeenCalled();

    act(() => {
      vi.advanceTimersByTime(100);
    });

    expect(callback).toHaveBeenCalledTimes(1);
  });

  it('should call callback with arguments', () => {
    const callback = vi.fn();
    const { result } = renderHook(() => useDebouncedCallback(callback, 100));

    act(() => {
      result.current.run('arg1', 'arg2');
    });

    act(() => {
      vi.advanceTimersByTime(100);
    });

    expect(callback).toHaveBeenCalledWith('arg1', 'arg2');
  });

  it('should cancel pending callback', () => {
    const callback = vi.fn();
    const { result } = renderHook(() => useDebouncedCallback(callback, 100));

    act(() => {
      result.current.run();
    });

    act(() => {
      result.current.cancel();
    });

    act(() => {
      vi.advanceTimersByTime(100);
    });

    expect(callback).not.toHaveBeenCalled();
  });

  it('should flush pending callback immediately', () => {
    const callback = vi.fn();
    const { result } = renderHook(() => useDebouncedCallback(callback, 100));

    act(() => {
      result.current.run();
    });

    act(() => {
      result.current.flush();
    });

    expect(callback).toHaveBeenCalledTimes(1);
  });
});

describe('useDebouncedState', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('should return initial value immediately', () => {
    const { result } = renderHook(() => useDebouncedState('initial', 100));
    const [value, debouncedValue] = result.current;
    expect(value).toBe('initial');
    expect(debouncedValue).toBe('initial');
  });

  it('should update value immediately but debounce debouncedValue', () => {
    const { result } = renderHook(() => useDebouncedState('initial', 100));
    const [, , setValue] = result.current;

    act(() => {
      setValue('updated');
    });

    let [value, debouncedValue] = result.current;
    expect(value).toBe('updated');
    expect(debouncedValue).toBe('initial');

    act(() => {
      vi.advanceTimersByTime(100);
    });

    [value, debouncedValue] = result.current;
    expect(value).toBe('updated');
    expect(debouncedValue).toBe('updated');
  });

  it('should update value with function updater', () => {
    const { result } = renderHook(() => useDebouncedState(0, 100));
    const [, , setValue] = result.current;

    act(() => {
      setValue((prev) => prev + 1);
    });

    let [value] = result.current;
    expect(value).toBe(1);

    act(() => {
      vi.advanceTimersByTime(100);
    });

    [value] = result.current;
    expect(value).toBe(1);
  });
});
