'use client'

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/context/auth-context'
import { useNotificationCount } from '@/context/notification-count-context'
import DashboardShell from '@/components/layout/dashboard-shell'
import {
  getMyNotifications,
  markNotificationAsRead,
} from '@/lib/api/notifications.api'
import type { NotificationItem } from '@/types/notification'
import { useToast } from '@/context/toast-context'

function getNotificationHref(item: NotificationItem) {
  if (item.freightId) {
    return `/freights/${item.freightId}`
  }

  return '/notifications'
}

function getNotificationTypeLabel(type: NotificationItem['type']) {
  switch (type) {
    case 'new_bid':
      return 'Новая ставка'
    case 'bid_accepted':
      return 'Ставка принята'
    default:
      return 'Уведомление'
  }
}

export default function NotificationsPage() {
  const { user, loading, isAuthenticated } = useAuth()
  const { refreshCount, decrementCount } = useNotificationCount()
  const { showToast } = useToast()
  const router = useRouter()

  const [items, setItems] = useState<NotificationItem[]>([])
  const [pageLoading, setPageLoading] = useState(true)
  const [error, setError] = useState('')
  const [updatingId, setUpdatingId] = useState<string | null>(null)

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.push('/login')
      return
    }

    if (!loading && isAuthenticated) {
      ;(async () => {
        try {
          const data = await getMyNotifications()
          setItems(data)
          await refreshCount()
        } catch (e: any) {
          const message =
            e?.response?.data?.message ||
            e?.message ||
            'Не удалось загрузить уведомления'
          setError(Array.isArray(message) ? message.join(', ') : message)
        } finally {
          setPageLoading(false)
        }
      })()
    }
  }, [loading, isAuthenticated, router, refreshCount])

  const unreadCount = useMemo(
    () => items.filter((item) => !item.isRead).length,
    [items],
  )

  const handleOpen = async (item: NotificationItem) => {
    try {
      if (!item.isRead) {
        setUpdatingId(item.id)
        const updated = await markNotificationAsRead(item.id)

        setItems((prev) =>
          prev.map((current) => (current.id === item.id ? updated : current)),
        )

        decrementCount()
      }

      router.push(getNotificationHref(item))
    } catch (e: any) {
      const message =
        e?.response?.data?.message ||
        e?.message ||
        'Не удалось открыть уведомление'

      showToast({
        type: 'error',
        title: 'Ошибка',
        description: Array.isArray(message) ? message.join(', ') : message,
      })
    } finally {
      setUpdatingId(null)
    }
  }

  if (loading || pageLoading) {
    return <div className="p-8">Загрузка...</div>
  }

  if (!user) {
    return null
  }

  return (
    <DashboardShell
      title="Уведомления"
      description={`Непрочитанных: ${unreadCount}`}
    >
      <div className="space-y-3">
        {error && (
          <div className="rounded-xl border border-red-300 bg-red-50 p-4 text-red-700">
            {error}
          </div>
        )}

        {!error &&
          (items.length === 0 ? (
            <div className="rounded-xl border border-gray-200 bg-white p-4">
              У вас пока нет уведомлений
            </div>
          ) : (
            items.map((item) => {
              const href = getNotificationHref(item)
              const isUpdating = updatingId === item.id

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleOpen(item)}
                  className={`block w-full rounded-2xl border p-4 text-left transition hover:bg-gray-50 ${
                    item.isRead
                      ? 'border-gray-200 bg-white'
                      : 'border-black bg-gray-50'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="font-semibold text-black">{item.title}</h2>

                        <span className="rounded-full border border-gray-300 px-2 py-0.5 text-xs text-gray-600">
                          {getNotificationTypeLabel(item.type)}
                        </span>

                        {!item.isRead && (
                          <span className="rounded-full bg-black px-2 py-0.5 text-xs text-white">
                            Новое
                          </span>
                        )}
                      </div>

                      <p className="mt-2 text-gray-700">{item.message}</p>

                      <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-gray-500">
                        <span>
                          {new Date(item.createdAt).toLocaleString('ru-RU')}
                        </span>

                        {item.freightId && (
                          <span className="text-black underline">
                            Перейти к грузу
                          </span>
                        )}

                        {!item.freightId && (
                          <span className="text-gray-500 underline">
                            Открыть уведомление
                          </span>
                        )}
                      </div>
                    </div>

                    {isUpdating && (
                      <span className="shrink-0 text-sm text-gray-500">
                        Открытие...
                      </span>
                    )}
                  </div>
                </button>
              )
            })
          ))}
      </div>
    </DashboardShell>
  )
}