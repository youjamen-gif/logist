'use client'

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react'

type ToastType = 'success' | 'error' | 'info'

interface ToastItem {
  id: string
  title: string
  description?: string
  type: ToastType
}

interface ToastContextType {
  showToast: (input: {
    title: string
    description?: string
    type?: ToastType
  }) => void
}

const ToastContext = createContext<ToastContextType | undefined>(undefined)

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([])

  const removeToast = useCallback((id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id))
  }, [])

  const showToast = useCallback(
    ({
      title,
      description,
      type = 'info',
    }: {
      title: string
      description?: string
      type?: ToastType
    }) => {
      const id = crypto.randomUUID()

      setItems((prev) => [...prev, { id, title, description, type }])

      window.setTimeout(() => {
        removeToast(id)
      }, 3500)
    },
    [removeToast],
  )

  const value = useMemo(() => ({ showToast }), [showToast])

  return (
    <ToastContext.Provider value={value}>
      {children}

      <div className="pointer-events-none fixed right-4 top-4 z-[100] flex w-full max-w-sm flex-col gap-3">
        {items.map((item) => (
          <div
            key={item.id}
            className={`pointer-events-auto rounded-2xl border p-4 shadow-lg ${
              item.type === 'success'
                ? 'border-green-200 bg-green-50 text-green-900'
                : item.type === 'error'
                ? 'border-red-200 bg-red-50 text-red-900'
                : 'border-gray-200 bg-white text-gray-900'
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-semibold">{item.title}</p>
                {item.description && (
                  <p className="mt-1 text-sm opacity-80">{item.description}</p>
                )}
              </div>

              <button
                onClick={() => removeToast(item.id)}
                className="rounded-md px-2 py-1 text-sm opacity-70 hover:opacity-100"
              >
                ✕
              </button>
            </div>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}

export function useToast() {
  const context = useContext(ToastContext)

  if (!context) {
    throw new Error('useToast must be used inside ToastProvider')
  }

  return context
}