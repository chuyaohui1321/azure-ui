import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useTimer, useStopwatch, useCountdown, useInterval, useTimeout } from './useTimer';

describe('useTimer', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('should start at initial value', () => {
    const { result } = renderHook(() => useTimer(10));
    expect(result.current.seconds).toBe(10);
  });

  it('should start counting when start is called', () => {
    const { result } = renderHook(() => useTimer(0));
    
    act(() => {
      result.current.start();
    });

    act(() => {
      vi.advanceTimersByTime(1000);
    });

    expect(result.current.seconds).toBe(1);
  });

  it('should pause counting when pause is called', () => {
    const { result } = renderHook(() => useTimer(0));
    
    act(() => {
      result.current.start();
    });

    act(() => {
      vi.advanceTimersByTime(1000);
    });

    act(() => {
      result.current.pause();
    });

    act(() => {
      vi.advanceTimersByTime(1000);
    });

    expect(result.current.seconds).toBe(1);
  });

  it('should reset to initial value', () => {
    const { result } = renderHook(() => useTimer(0));
    
    act(() => {
      result.current.start();
    });

    act(() => {
      vi.advanceTimersByTime(3000);
    });

    act(() => {
      result.current.reset();
    });

    expect(result.current.seconds).toBe(0);
  });

  it('should set custom value', () => {
    const { result } = renderHook(() => useTimer(0));
    
    act(() => {
      result.current.set(100);
    });

    expect(result.current.seconds).toBe(100);
  });
});

describe('useCountdown', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('should start at initial value', () => {
    const { result } = renderHook(() => useCountdown(10));
    expect(result.current.timeLeft).toBe(10);
  });

  it('should count down when started', () => {
    const { result } = renderHook(() => useCountdown(5));
    
    act(() => {
      result.current.start();
    });

    act(() => {
      vi.advanceTimersByTime(3000);
    });

    expect(result.current.timeLeft).toBe(2);
  });

  it('should call onEnd when countdown reaches 0', () => {
    const onEnd = vi.fn();
    const { result } = renderHook(() => useCountdown(2, { onEnd }));
    
    act(() => {
      result.current.start();
    });

    act(() => {
      vi.advanceTimersByTime(2000);
    });

    expect(onEnd).toHaveBeenCalled();
    expect(result.current.isFinished).toBe(true);
  });

  it('should call onTick on each tick', () => {
    const onTick = vi.fn();
    const { result } = renderHook(() => useCountdown(3, { onTick }));
    
    act(() => {
      result.current.start();
    });

    act(() => {
      vi.advanceTimersByTime(3000);
    });

    expect(onTick).toHaveBeenCalledTimes(3);
  });
});

describe('useInterval', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('should call callback at specified intervals', () => {
    const callback = vi.fn();
    renderHook(() => useInterval(callback, 100));

    act(() => {
      vi.advanceTimersByTime(300);
    });

    expect(callback).toHaveBeenCalledTimes(3);
  });

  it('should not call callback when delay is null', () => {
    const callback = vi.fn();
    renderHook(() => useInterval(callback, null));

    act(() => {
      vi.advanceTimersByTime(1000);
    });

    expect(callback).not.toHaveBeenCalled();
  });
});

describe('useTimeout', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('should call callback after delay', () => {
    const callback = vi.fn();
    renderHook(() => useTimeout(callback, 100));

    expect(callback).not.toHaveBeenCalled();

    act(() => {
      vi.advanceTimersByTime(100);
    });

    expect(callback).toHaveBeenCalledTimes(1);
  });

  it('should not call callback when delay is null', () => {
    const callback = vi.fn();
    renderHook(() => useTimeout(callback, null));

    act(() => {
      vi.advanceTimersByTime(1000);
    });

    expect(callback).not.toHaveBeenCalled();
  });
});
