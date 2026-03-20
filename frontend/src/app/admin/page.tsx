'use client'

import { useEffect, useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/context/auth-context'
import DashboardShell from '@/components/layout/dashboard-shell'
import PageCard from '@/components/ui/page-card'
import StatCard from '@/components/ui/stat-card'
import ErrorState from '@/components/ui/error-state'
import Badge from '@/components/ui/badge'
import {
  getRoleBadgeClass,
  getRoleLabel,
  getStatusBadgeClass,
  getStatusLabel,
} from '@/lib/ui/labels'
import {
  blockAdminUser,
  getAdminDashboard,
  getAdminUsers,
} from '@/lib/api/admin.api'
import type { AdminUser } from '@/types/admin'
import { useToast } from '@/context/toast-context'

export default function AdminPage() {
  const { user, loading, isAuthenticated } = useAuth()
  const { showToast } = useToast()
  const router = useRouter()

  const [welcomeMessage, setWelcomeMessage] = useState('')
  const [users, setUsers] = useState<AdminUser[]>([])
  const [pageLoading, setPageLoading] = useState(true)
  const [error, setError] = useState('')
  const [blockingId, setBlockingId] = useState<string | null>(null)

  const totalUsers = useMemo(() => users.length, [users])
  const blockedUsers = useMemo(
    () => users.filter((item) => item.status === 'blocked').length,
    [users],
  )

  const loadAdminData = async () => {
    try {
      const [dashboard, usersList] = await Promise.all([
        getAdminDashboard(),
        getAdminUsers(),
      ])

      setWelcomeMessage(dashboard.message)
      setUsers(usersList)
      setError('')
    } catch (e: any) {
      const message =
        e?.response?.data?.message ||
        e?.message ||
        'Не удалось загрузить данные админ панели'

      setError(Array.isArray(message) ? message.join(', ') : message)
    } finally {
      setPageLoading(false)
    }
  }

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.push('/login')
      return
    }

    if (!loading && user && user.role !== 'admin') {
      router.push('/dashboard')
      return
    }

    if (!loading && isAuthenticated && user?.role === 'admin') {
      loadAdminData()
    }
  }, [loading, isAuthenticated, user, router])

  const handleBlockUser = async (id: string) => {
    try {
      setBlockingId(id)
      const updated = await blockAdminUser(id)

      setUsers((prev) =>
        prev.map((item) => (item.id === id ? { ...item, ...updated } : item)),
      )

      showToast({
        type: 'success',
        title: 'Пользователь заблокирован',
        description: 'Статус пользователя успешно обновлён',
      })
    } catch (e: any) {
      const message =
        e?.response?.data?.message ||
        e?.message ||
        'Не удалось заблокировать пользователя'

      showToast({
        type: 'error',
        title: 'Ошибка блокировки пользователя',
        description: Array.isArray(message) ? message.join(', ') : message,
      })
    } finally {
      setBlockingId(null)
    }
  }

  if (loading || pageLoading) {
    return <div className="p-8">Загрузка...</div>
  }

  if (!user || user.role !== 'admin') {
    return null
  }

  return (
    <DashboardShell
      title="Admin Panel"
      description="Управление пользователями платформы"
    >
      <div className="space-y-6">
        {welcomeMessage && <PageCard>{welcomeMessage}</PageCard>}

        <div className="grid gap-4 md:grid-cols-3">
          <StatCard label="Всего пользователей" value={totalUsers} />
          <StatCard label="Заблокировано" value={blockedUsers} />
          <StatCard label="Активных" value={totalUsers - blockedUsers} />
        </div>

        {error && <ErrorState message={error} />}

        {!error && (
          <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white">
            <table className="min-w-full border-collapse">
              <thead>
                <tr className="bg-gray-50 text-left">
                  <th className="px-4 py-3 text-sm font-semibold">Имя</th>
                  <th className="px-4 py-3 text-sm font-semibold">Email</th>
                  <th className="px-4 py-3 text-sm font-semibold">Телефон</th>
                  <th className="px-4 py-3 text-sm font-semibold">Роль</th>
                  <th className="px-4 py-3 text-sm font-semibold">Статус</th>
                  <th className="px-4 py-3 text-sm font-semibold">Создан</th>
                  <th className="px-4 py-3 text-sm font-semibold">Действие</th>
                </tr>
              </thead>

              <tbody>
                {users.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-4 py-6 text-center text-gray-500">
                      Пользователей нет
                    </td>
                  </tr>
                ) : (
                  users.map((item) => (
                    <tr key={item.id} className="border-t border-gray-200">
                      <td className="px-4 py-3">{item.name}</td>
                      <td className="px-4 py-3">{item.email}</td>
                      <td className="px-4 py-3">{item.phone || '—'}</td>
                      <td className="px-4 py-3">
                        <Badge className={getRoleBadgeClass(item.role)}>
                          {getRoleLabel(item.role)}
                        </Badge>
                      </td>
                      <td className="px-4 py-3">
                        <Badge className={getStatusBadgeClass(item.status)}>
                          {getStatusLabel(item.status)}
                        </Badge>
                      </td>
                      <td className="px-4 py-3">
                        {item.createdAt
                          ? new Date(item.createdAt).toLocaleString('ru-RU')
                          : '—'}
                      </td>
                      <td className="px-4 py-3">
                        {item.status === 'blocked' ? (
                          <span className="text-sm text-gray-400">
                            Уже заблокирован
                          </span>
                        ) : (
                          <button
                            onClick={() => handleBlockUser(item.id)}
                            disabled={blockingId === item.id}
                            className="rounded-lg bg-black px-3 py-2 text-white disabled:opacity-60"
                          >
                            {blockingId === item.id ? 'Блокировка...' : 'Заблокировать'}
                          </button>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </DashboardShell>
  )
}