import { describe, it, expect } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useToggle, useBoolean, useSwitch, useFlag } from './useToggle';

describe('useToggle', () => {
  it('should initialize with false by default', () => {
    const { result } = renderHook(() => useToggle());
    expect(result.current.value).toBe(false);
  });

  it('should initialize with provided initial value', () => {
    const { result } = renderHook(() => useToggle(true));
    expect(result.current.value).toBe(true);
  });

  it('should toggle value', () => {
    const { result } = renderHook(() => useToggle(false));
    
    act(() => {
      result.current.toggle();
    });

    expect(result.current.value).toBe(true);

    act(() => {
      result.current.toggle();
    });

    expect(result.current.value).toBe(false);
  });

  it('should set value to true', () => {
    const { result } = renderHook(() => useToggle(false));
    
    act(() => {
      result.current.setTrue();
    });

    expect(result.current.value).toBe(true);
  });

  it('should set value to false', () => {
    const { result } = renderHook(() => useToggle(true));
    
    act(() => {
      result.current.setFalse();
    });

    expect(result.current.value).toBe(false);
  });

  it('should set custom value', () => {
    const { result } = renderHook(() => useToggle(false));
    
    act(() => {
      result.current.setValue(true);
    });

    expect(result.current.value).toBe(true);

    act(() => {
      result.current.setValue(false);
    });

    expect(result.current.value).toBe(false);
  });
});

describe('useBoolean', () => {
  it('should be an alias for useToggle', () => {
    const { result } = renderHook(() => useBoolean(true));
    expect(result.current.value).toBe(true);
  });
});

describe('useSwitch', () => {
  it('should initialize with false by default', () => {
    const { result } = renderHook(() => useSwitch());
    expect(result.current.value).toBe(false);
  });

  it('should turn on', () => {
    const { result } = renderHook(() => useSwitch(false));
    
    act(() => {
      result.current.on();
    });

    expect(result.current.value).toBe(true);
  });

  it('should turn off', () => {
    const { result } = renderHook(() => useSwitch(true));
    
    act(() => {
      result.current.off();
    });

    expect(result.current.value).toBe(false);
  });

  it('should toggle', () => {
    const { result } = renderHook(() => useSwitch(false));
    
    act(() => {
      result.current.toggle();
    });

    expect(result.current.value).toBe(true);
  });

  it('should reset to initial value', () => {
    const { result } = renderHook(() => useSwitch(true));
    
    act(() => {
      result.current.off();
    });

    expect(result.current.value).toBe(false);

    act(() => {
      result.current.reset();
    });

    expect(result.current.value).toBe(true);
  });
});

describe('useFlag', () => {
  it('should initialize with false by default', () => {
    const { result } = renderHook(() => useFlag());
    expect(result.current.value).toBe(false);
    expect(result.current.isEnabled).toBe(false);
    expect(result.current.isDisabled).toBe(true);
  });

  it('should initialize with provided initial value', () => {
    const { result } = renderHook(() => useFlag(true));
    expect(result.current.value).toBe(true);
    expect(result.current.isEnabled).toBe(true);
    expect(result.current.isDisabled).toBe(false);
  });

  it('should enable flag', () => {
    const { result } = renderHook(() => useFlag(false));
    
    act(() => {
      result.current.enable();
    });

    expect(result.current.isEnabled).toBe(true);
  });

  it('should disable flag', () => {
    const { result } = renderHook(() => useFlag(true));
    
    act(() => {
      result.current.disable();
    });

    expect(result.current.isDisabled).toBe(true);
  });

  it('should toggle flag', () => {
    const { result } = renderHook(() => useFlag(false));
    
    act(() => {
      result.current.toggle();
    });

    expect(result.current.isEnabled).toBe(true);

    act(() => {
      result.current.toggle();
    });

    expect(result.current.isDisabled).toBe(true);
  });

  it('should set custom value', () => {
    const { result } = renderHook(() => useFlag(false));
    
    act(() => {
      result.current.set(true);
    });

    expect(result.current.isEnabled).toBe(true);

    act(() => {
      result.current.set(false);
    });

    expect(result.current.isDisabled).toBe(true);
  });
});
