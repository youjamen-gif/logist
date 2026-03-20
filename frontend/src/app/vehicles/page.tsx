'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/context/auth-context'
import { useToast } from '@/context/toast-context'
import DashboardShell from '@/components/layout/dashboard-shell'
import EmptyState from '@/components/ui/empty-state'
import ErrorState from '@/components/ui/error-state'
import SectionTitle from '@/components/ui/section-title'
import { createVehicle, getMyVehicles } from '@/lib/api/vehicles.api'
import type { Vehicle } from '@/types/vehicle'

export default function VehiclesPage() {
  const { user, loading, isAuthenticated } = useAuth()
  const { showToast } = useToast()
  const router = useRouter()

  const [items, setItems] = useState<Vehicle[]>([])
  const [pageLoading, setPageLoading] = useState(true)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const [form, setForm] = useState({
    plateNumber: '',
    truckType: '',
    capacity: '',
  })

  const loadVehicles = async () => {
    try {
      const data = await getMyVehicles()
      setItems(data)
      setError('')
    } catch (e: any) {
      const message =
        e?.response?.data?.message || e?.message || 'Не удалось загрузить машины'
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

    if (!loading && user && user.role !== 'driver' && user.role !== 'admin') {
      router.push('/dashboard')
      return
    }

    if (!loading && isAuthenticated) {
      loadVehicles()
    }
  }, [loading, isAuthenticated, user, router])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      setSubmitting(true)

      await createVehicle({
        plateNumber: form.plateNumber.trim(),
        truckType: form.truckType.trim(),
        capacity: Number(form.capacity),
      })

      setForm({
        plateNumber: '',
        truckType: '',
        capacity: '',
      })

      await loadVehicles()

      showToast({
        type: 'success',
        title: 'Машина добавлена',
        description: 'Транспорт успешно сохранён в вашем кабинете',
      })
    } catch (e: any) {
      const message =
        e?.response?.data?.message || e?.message || 'Не удалось добавить машину'

      showToast({
        type: 'error',
        title: 'Ошибка добавления машины',
        description: Array.isArray(message) ? message.join(', ') : message,
      })
    } finally {
      setSubmitting(false)
    }
  }

  if (loading || pageLoading) {
    return <div className="p-8">Загрузка...</div>
  }

  if (!user || (user.role !== 'driver' && user.role !== 'admin')) {
    return null
  }

  return (
    <DashboardShell
      title="Мои машины"
      description="Добавляйте транспорт и управляйте своим автопарком"
    >
      <div className="space-y-6">
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-gray-200 bg-white p-6"
        >
          <SectionTitle
            title="Добавить машину"
            description="Укажите номер, тип и грузоподъёмность"
          />

          <div className="mt-5 grid gap-4 md:grid-cols-3">
            <div>
              <label className="mb-2 block text-sm font-medium">Госномер</label>
              <input
                value={form.plateNumber}
                onChange={(e) =>
                  setForm({ ...form, plateNumber: e.target.value })
                }
                className="w-full rounded-lg border border-gray-300 px-3 py-2"
                placeholder="01KG123ABC"
                required
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">Тип машины</label>
              <input
                value={form.truckType}
                onChange={(e) =>
                  setForm({ ...form, truckType: e.target.value })
                }
                className="w-full rounded-lg border border-gray-300 px-3 py-2"
                placeholder="Тент / Реф / Фура"
                required
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Грузоподъёмность
              </label>
              <input
                type="number"
                min="0"
                step="0.1"
                value={form.capacity}
                onChange={(e) =>
                  setForm({ ...form, capacity: e.target.value })
                }
                className="w-full rounded-lg border border-gray-300 px-3 py-2"
                placeholder="20"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="mt-4 rounded-lg bg-black px-5 py-3 text-white disabled:opacity-60"
          >
            {submitting ? 'Сохранение...' : 'Добавить машину'}
          </button>
        </form>

        {error && <ErrorState message={error} />}

        <div className="space-y-4">
          {items.length === 0 ? (
            <EmptyState
              title="У вас пока нет машин"
              description="Добавьте первую машину, чтобы использовать её в работе"
            />
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-gray-200 bg-white p-5"
              >
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                  <div>
                    <h2 className="text-lg font-semibold">{item.plateNumber}</h2>
                    <p className="mt-1 text-gray-700">{item.truckType}</p>
                  </div>

                  <div className="text-left lg:text-right">
                    <p className="text-xl font-bold">{item.capacity} т</p>
                    {item.createdAt && (
                      <p className="mt-1 text-sm text-gray-500">
                        {new Date(item.createdAt).toLocaleString('ru-RU')}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </DashboardShell>
  )
}