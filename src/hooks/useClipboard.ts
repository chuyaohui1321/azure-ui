import { useState, useCallback } from 'react';

type UseClipboardOptions = {
  timeout?: number;
};

export function useClipboard(options?: UseClipboardOptions) {
  const [copiedText, setCopiedText] = useState<string | null>(null);
  const [isCopied, setIsCopied] = useState(false);
  const { timeout = 2000 } = options || {};

  const copy = useCallback(async (text: string) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const textArea = document.createElement('textarea');
        textArea.value = text;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        textArea.style.top = '-999999px';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();

        try {
          document.execCommand('copy');
        } catch (error) {
          console.error('Failed to copy text:', error);
          throw error;
        } finally {
          document.body.removeChild(textArea);
        }
      }

      setCopiedText(text);
      setIsCopied(true);

      if (timeout > 0) {
        setTimeout(() => {
          setIsCopied(false);
        }, timeout);
      }

      return true;
    } catch (error) {
      console.error('Failed to copy text:', error);
      setCopiedText(null);
      setIsCopied(false);
      return false;
    }
  }, [timeout]);

  const read = useCallback(async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        const text = await navigator.clipboard.readText();
        setCopiedText(text);
        return text;
      }
      console.warn('Clipboard API not available in insecure context');
      return null;
    } catch (error) {
      console.error('Failed to read clipboard:', error);
      return null;
    }
  }, []);

  const reset = useCallback(() => {
    setCopiedText(null);
    setIsCopied(false);
  }, []);

  return {
    copy,
    read,
    reset,
    copiedText,
    isCopied,
  };
}

export function useCopyToClipboard(options?: UseClipboardOptions) {
  return useClipboard(options);
}

export function usePasteFromClipboard() {
  const [pastedText, setPastedText] = useState<string | null>(null);
  const [isPasted, setIsPasted] = useState(false);

  const paste = useCallback(async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        const text = await navigator.clipboard.readText();
        setPastedText(text);
        setIsPasted(true);

        setTimeout(() => {
          setIsPasted(false);
        }, 2000);

        return text;
      }
      console.warn('Clipboard API not available in insecure context');
      return null;
    } catch (error) {
      console.error('Failed to read clipboard:', error);
      return null;
    }
  }, []);

  const reset = useCallback(() => {
    setPastedText(null);
    setIsPasted(false);
  }, []);

  return {
    paste,
    reset,
    pastedText,
    isPasted,
  };
}
