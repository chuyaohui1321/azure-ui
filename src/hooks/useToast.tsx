import { useState, useContext, createContext, useCallback, ReactNode, useMemo } from 'react'

interface Toast {
  id: string
  message: string
  type: 'success' | 'error' | 'warning' | 'info'
  duration?: number
}

interface ToastContextType {
  toasts: Toast[]
  addToast: (toast: Omit<Toast, 'id'>) => void
  removeToast: (id: string) => void
}

const ToastContext = createContext<ToastContextType | undefined>(undefined)

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([])

  const addToast = useCallback((toast: Omit<Toast, 'id'>) => {
    const id = Math.random().toString(36).substring(2, 9)
    const newToast = { ...toast, id }
    setToasts(prevToasts => [...prevToasts, newToast])

    const duration = toast.duration ?? 5000
    if (duration > 0) {
      setTimeout(() => {
        removeToast(id)
      }, duration)
    }
  }, [])

  const removeToast = useCallback((id: string) => {
    setToasts(prevToasts => prevToasts.filter(toast => toast.id !== id))
  }, [])

  const value = useMemo(() => ({
    toasts,
    addToast,
    removeToast
  }), [toasts, addToast, removeToast])

  return (
    <ToastContext.Provider value={value}>
      {children}
    </ToastContext.Provider>
  )
}

export function useToast() {
  const context = useContext(ToastContext)
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider')
  }

  const { toasts, addToast, removeToast } = context

  const toast = useCallback((message: string, type: Toast['type'] = 'info', duration?: number) => {
    addToast({ message, type, duration })
  }, [addToast])

  const success = useCallback((message: string, duration?: number) => {
    toast(message, 'success', duration)
  }, [toast])

  const error = useCallback((message: string, duration?: number) => {
    toast(message, 'error', duration)
  }, [toast])

  const warning = useCallback((message: string, duration?: number) => {
    toast(message, 'warning', duration)
  }, [toast])

  const info = useCallback((message: string, duration?: number) => {
    toast(message, 'info', duration)
  }, [toast])

  return {
    toasts,
    toast,
    success,
    error,
    warning,
    info,
    removeToast
  }
}
