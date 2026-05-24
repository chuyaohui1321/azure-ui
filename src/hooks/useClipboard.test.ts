import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useClipboard, useCopyToClipboard, usePasteFromClipboard } from './useClipboard';

describe('useClipboard', () => {
  const writeTextMock = vi.fn();
  const readTextMock = vi.fn();

  beforeEach(() => {
    Object.assign(navigator, {
      clipboard: {
        writeText: writeTextMock,
        readText: readTextMock,
      },
    });
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  it('should copy text to clipboard', async () => {
    writeTextMock.mockResolvedValue(undefined);
    const { result } = renderHook(() => useClipboard());

    let success;
    await act(async () => {
      success = await result.current.copy('test text');
    });

    expect(success).toBe(true);
    expect(writeTextMock).toHaveBeenCalledWith('test text');
    expect(result.current.copiedText).toBe('test text');
    expect(result.current.isCopied).toBe(true);
  });

  it('should handle copy failure', async () => {
    writeTextMock.mockRejectedValue(new Error('Copy failed'));
    const { result } = renderHook(() => useClipboard());

    let success;
    await act(async () => {
      success = await result.current.copy('test text');
    });

    expect(success).toBe(false);
    expect(result.current.copiedText).toBeNull();
    expect(result.current.isCopied).toBe(false);
  });

  it('should read text from clipboard', async () => {
    readTextMock.mockResolvedValue('pasted text');
    const { result } = renderHook(() => useClipboard());

    let text;
    await act(async () => {
      text = await result.current.read();
    });

    expect(text).toBe('pasted text');
    expect(result.current.copiedText).toBe('pasted text');
  });

  it('should handle read failure', async () => {
    readTextMock.mockRejectedValue(new Error('Read failed'));
    const { result } = renderHook(() => useClipboard());

    let text;
    await act(async () => {
      text = await result.current.read();
    });

    expect(text).toBeNull();
  });

  it('should reset state', () => {
    const { result } = renderHook(() => useClipboard());

    act(() => {
      result.current.reset();
    });

    expect(result.current.copiedText).toBeNull();
    expect(result.current.isCopied).toBe(false);
  });
});

describe('useCopyToClipboard', () => {
  const writeTextMock = vi.fn();

  beforeEach(() => {
    Object.assign(navigator, {
      clipboard: {
        writeText: writeTextMock,
      },
    });
  });

  it('should be an alias for useClipboard', async () => {
    writeTextMock.mockResolvedValue(undefined);
    const { result } = renderHook(() => useCopyToClipboard());

    await act(async () => {
      await result.current.copy('test');
    });

    expect(writeTextMock).toHaveBeenCalledWith('test');
  });
});

describe('usePasteFromClipboard', () => {
  const readTextMock = vi.fn();

  beforeEach(() => {
    Object.assign(navigator, {
      clipboard: {
        readText: readTextMock,
      },
    });
  });

  it('should paste text from clipboard', async () => {
    readTextMock.mockResolvedValue('pasted text');
    const { result } = renderHook(() => usePasteFromClipboard());

    let text;
    await act(async () => {
      text = await result.current.paste();
    });

    expect(text).toBe('pasted text');
    expect(result.current.pastedText).toBe('pasted text');
    expect(result.current.isPasted).toBe(true);
  });

  it('should reset paste state', () => {
    const { result } = renderHook(() => usePasteFromClipboard());

    act(() => {
      result.current.reset();
    });

    expect(result.current.pastedText).toBeNull();
    expect(result.current.isPasted).toBe(false);
  });
});
