'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/context/auth-context'
import DashboardShell from '@/components/layout/dashboard-shell'
import EmptyState from '@/components/ui/empty-state'
import ErrorState from '@/components/ui/error-state'
import { getMyBids } from '@/lib/api/bids.api'
import { getStatusLabel } from '@/lib/ui/labels'
import type { Bid } from '@/types/bid'

export default function MyBidsPage() {
  const { user, loading, isAuthenticated } = useAuth()
  const router = useRouter()

  const [items, setItems] = useState<Bid[]>([])
  const [pageLoading, setPageLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.push('/login')
      return
    }

    if (
      !loading &&
      user &&
      user.role !== 'driver' &&
      user.role !== 'dispatcher' &&
      user.role !== 'admin'
    ) {
      router.push('/dashboard')
      return
    }

    if (!loading && isAuthenticated) {
      ;(async () => {
        try {
          const data = await getMyBids()
          setItems(data)
        } catch (e: any) {
          const message =
            e?.response?.data?.message || e?.message || 'Не удалось загрузить ставки'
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

  if (
    !user ||
    (user.role !== 'driver' && user.role !== 'dispatcher' && user.role !== 'admin')
  ) {
    return null
  }

  return (
    <DashboardShell
      title="Мои ставки"
      description="Все ставки, отправленные вами по грузам"
    >
      <div className="space-y-4">
        {error && <ErrorState message={error} />}

        {!error &&
          (items.length === 0 ? (
            <EmptyState
              title="У вас пока нет ставок"
              description="После отправки ставки она появится здесь"
            />
          ) : (
            items.map((item) => (
              <Link
                key={item.id}
                href={`/freights/${item.freightId}`}
                className="block rounded-2xl border border-gray-200 bg-white p-5 transition hover:bg-gray-50"
              >
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                  <div>
                    <h2 className="text-lg font-semibold">
                      {item.freight?.title || 'Груз'}
                    </h2>

                    <p className="mt-1 text-gray-700">
                      {item.freight?.originCity || 'Не указано'} →{' '}
                      {item.freight?.destinationCity || 'Не указано'}
                    </p>

                    <div className="mt-2 flex flex-wrap gap-2 text-sm text-gray-600">
                      <span className="rounded-full bg-gray-100 px-3 py-1">
                        Статус: {getStatusLabel(item.freight?.status)}
                      </span>
                      {item.note && (
                        <span className="rounded-full bg-gray-100 px-3 py-1">
                          Комментарий: {item.note}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="text-left lg:text-right">
                    <p className="text-xl font-bold">{item.amount} сом</p>
                    <p className="mt-1 text-sm text-gray-500">
                      {new Date(item.createdAt).toLocaleString('ru-RU')}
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