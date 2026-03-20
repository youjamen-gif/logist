'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/context/auth-context'
import DashboardShell from '@/components/layout/dashboard-shell'
import EmptyState from '@/components/ui/empty-state'
import ErrorState from '@/components/ui/error-state'
import { getMyFreights } from '@/lib/api/freights.api'
import { getStatusLabel } from '@/lib/ui/labels'
import type { Freight } from '@/types/freight'

export default function MyFreightsPage() {
  const { user, loading, isAuthenticated } = useAuth()
  const router = useRouter()

  const [items, setItems] = useState<Freight[]>([])
  const [pageLoading, setPageLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.push('/login')
      return
    }

    if (!loading && user && user.role !== 'shipper' && user.role !== 'admin') {
      router.push('/dashboard')
      return
    }

    if (!loading && isAuthenticated) {
      ;(async () => {
        try {
          const data = await getMyFreights()
          setItems(data)
        } catch (e: any) {
          const message =
            e?.response?.data?.message || e?.message || 'Не удалось загрузить мои грузы'
          setError(Array.isArray(message) ? message.join(', ') : message)
        } finally {
          setPageLoading(false)
        }
      })()
    }
  }, [loading, isAuthenticated, user, router])

  if (loading || pageLoading) {
    return <div className="p-8">Загрузка...</div>
  }

  if (!user || (user.role !== 'shipper' && user.role !== 'admin')) {
    return null
  }

  return (
    <DashboardShell
      title="Мои грузы"
      description="Список грузов, размещённых текущим пользователем"
    >
      <div className="space-y-4">
        {error && <ErrorState message={error} />}

        {!error &&
          (items.length === 0 ? (
            <EmptyState
              title="У вас пока нет грузов"
              description="После размещения груза он появится здесь"
            />
          ) : (
            items.map((item) => (
              <Link
                key={item.id}
                href={`/freights/${item.id}`}
                className="block rounded-xl border border-gray-200 bg-white p-4 hover:bg-gray-50"
              >
                <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                  <div>
                    <h2 className="font-semibold">
                      {item.title || 'Без названия'}
                    </h2>
                    <p className="text-gray-700">
                      {item.originCity || 'Не указано'} →{' '}
                      {item.destinationCity || 'Не указано'}
                    </p>
                    <p className="text-sm text-gray-500">
                      Кузов: {item.bodyType || 'Не указан'} · Вес:{' '}
                      {item.weight ?? '—'} т · Статус: {getStatusLabel(item.status)}
                    </p>
                  </div>

                  <div className="text-left md:text-right">
                    <p className="font-semibold">
                      {item.price != null ? `${item.price} сом` : 'Цена не указана'}
                    </p>
                  </div>
                </div>
              </Link>
            ))
          ))}
      </div>
    </DashboardShell>
  )
}