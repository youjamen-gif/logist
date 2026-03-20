'use client'

import { useCallback, useEffect, useState } from 'react'
import { useAuth } from '@/context/auth-context'
import { getUnreadNotificationsCount } from '@/lib/api/notifications.api'

export function useNotificationCount() {
  const { isAuthenticated, loading } = useAuth()
  const [count, setCount] = useState(0)
  const [countLoading, setCountLoading] = useState(false)

  const refreshCount = useCallback(async () => {
    if (!isAuthenticated) {
      setCount(0)
      return
    }

    try {
      setCountLoading(true)
      const unread = await getUnreadNotificationsCount()
      setCount(unread)
    } catch {
      setCount(0)
    } finally {
      setCountLoading(false)
    }
  }, [isAuthenticated])

  useEffect(() => {
    if (!loading) {
      refreshCount()
    }
  }, [loading, refreshCount])

  return {
    count,
    countLoading,
    refreshCount,
  }
}