'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'
import { useAuth } from '@/context/auth-context'
import { getAccessToken } from '@/lib/auth/token-storage'
import { getUnreadNotificationsCount } from '@/lib/api/notifications.api'

interface NotificationCountContextType {
  count: number
  loading: boolean
  refreshCount: () => Promise<void>
  resetCount: () => void
  decrementCount: () => void
}

const NotificationCountContext = createContext<
  NotificationCountContextType | undefined
>(undefined)

export function NotificationCountProvider({
  children,
}: {
  children: React.ReactNode
}) {
  const { isAuthenticated, loading: authLoading } = useAuth()

  const [count, setCount] = useState(0)
  const [loading, setLoading] = useState(false)

  const resetCount = useCallback(() => {
    setCount(0)
  }, [])

  const decrementCount = useCallback(() => {
    setCount((prev) => (prev > 0 ? prev - 1 : 0))
  }, [])

  const refreshCount = useCallback(async () => {
    const token = getAccessToken()

    if (!token || !isAuthenticated) {
      setCount(0)
      return
    }

    try {
      setLoading(true)
      const unread = await getUnreadNotificationsCount()
      setCount(unread)
    } catch {
      setCount(0)
    } finally {
      setLoading(false)
    }
  }, [isAuthenticated])

  useEffect(() => {
    if (authLoading) return

    const token = getAccessToken()

    if (!token || !isAuthenticated) {
      setCount(0)
      return
    }

    refreshCount()
  }, [authLoading, isAuthenticated, refreshCount])

  const value = useMemo(
    () => ({
      count,
      loading,
      refreshCount,
      resetCount,
      decrementCount,
    }),
    [count, loading, refreshCount, resetCount, decrementCount],
  )

  return (
    <NotificationCountContext.Provider value={value}>
      {children}
    </NotificationCountContext.Provider>
  )
}

export function useNotificationCount() {
  const context = useContext(NotificationCountContext)

  if (!context) {
    throw new Error(
      'useNotificationCount must be used inside NotificationCountProvider',
    )
  }

  return context
}