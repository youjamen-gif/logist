'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import DashboardShell from '@/components/layout/dashboard-shell'
import { useAuth } from '@/context/auth-context'
import { useToast } from '@/context/toast-context'
import { createFreight } from '@/lib/api/freights.api'

export default function PostCargoPage() {
  const { user, loading, isAuthenticated } = useAuth()
  const { showToast } = useToast()
  const router = useRouter()

  const [form, setForm] = useState({
    title: '',
    originCity: '',
    destinationCity: '',
    bodyType: '',
    weight: '',
    price: '',
    paymentType: '',
    loadDate: '',
    note: '',
  })

  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.push('/login')
      return
    }

    if (!loading && user && user.role !== 'shipper' && user.role !== 'admin') {
      router.push('/freights')
    }
  }, [loading, isAuthenticated, user, router])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      setSubmitting(true)

      const created = await createFreight({
        title: form.title.trim(),
        originCity: form.originCity.trim(),
        destinationCity: form.destinationCity.trim(),
        bodyType: form.bodyType.trim(),
        weight: Number(form.weight),
        price: form.price ? Number(form.price) : undefined,
        paymentType: form.paymentType.trim(),
        loadDate: new Date(form.loadDate).toISOString(),
        note: form.note.trim() || undefined,
      })

      showToast({
        type: 'success',
        title: 'Груз создан',
        description: 'Карточка груза успешно опубликована',
      })

      router.push(`/freights/${created.id}`)
    } catch (e: any) {
      const message =
        e?.response?.data?.message || e?.message || 'Не удалось создать груз'

      showToast({
        type: 'error',
        title: 'Ошибка создания груза',
        description: Array.isArray(message) ? message.join(', ') : message,
      })
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return <div className="p-8">Загрузка...</div>
  }

  if (!user || (user.role !== 'shipper' && user.role !== 'admin')) {
    return null
  }

  return (
    <DashboardShell
      title="Разместить груз"
      description="Создание новой заявки на перевозку"
    >
      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-gray-200 bg-white p-6"
      >
        <div className="grid gap-4 md:grid-cols-2">
          <div className="md:col-span-2">
            <label className="mb-2 block text-sm font-medium">Название</label>
            <input
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="w-full rounded-lg border border-gray-300 px-3 py-2"
              placeholder="Например: Бишкек → Ош, 20 тонн"
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Город отправки
            </label>
            <input
              value={form.originCity}
              onChange={(e) => setForm({ ...form, originCity: e.target.value })}
              className="w-full rounded-lg border border-gray-300 px-3 py-2"
              placeholder="Бишкек"
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Город назначения
            </label>
            <input
              value={form.destinationCity}
              onChange={(e) =>
                setForm({ ...form, destinationCity: e.target.value })
              }
              className="w-full rounded-lg border border-gray-300 px-3 py-2"
              placeholder="Ош"
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">Тип кузова</label>
            <input
              value={form.bodyType}
              onChange={(e) => setForm({ ...form, bodyType: e.target.value })}
              className="w-full rounded-lg border border-gray-300 px-3 py-2"
              placeholder="Тент, реф, шаланда"
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">Вес (тонн)</label>
            <input
              type="number"
              min="0"
              step="0.1"
              value={form.weight}
              onChange={(e) => setForm({ ...form, weight: e.target.value })}
              className="w-full rounded-lg border border-gray-300 px-3 py-2"
              placeholder="20"
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">Цена</label>
            <input
              type="number"
              min="0"
              step="1"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
              className="w-full rounded-lg border border-gray-300 px-3 py-2"
              placeholder="150000"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">Тип оплаты</label>
            <input
              value={form.paymentType}
              onChange={(e) =>
                setForm({ ...form, paymentType: e.target.value })
              }
              className="w-full rounded-lg border border-gray-300 px-3 py-2"
              placeholder="Нал / безнал / торг"
              required
            />
          </div>

          <div className="md:col-span-2">
            <label className="mb-2 block text-sm font-medium">
              Дата загрузки
            </label>
            <input
              type="date"
              value={form.loadDate}
              onChange={(e) => setForm({ ...form, loadDate: e.target.value })}
              className="w-full rounded-lg border border-gray-300 px-3 py-2"
              required
            />
          </div>

          <div className="md:col-span-2">
            <label className="mb-2 block text-sm font-medium">Примечание</label>
            <textarea
              value={form.note}
              onChange={(e) => setForm({ ...form, note: e.target.value })}
              className="min-h-32 w-full rounded-lg border border-gray-300 px-3 py-2"
              placeholder="Дополнительные условия"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="mt-5 rounded-lg bg-black px-5 py-3 text-white disabled:opacity-60"
        >
          {submitting ? 'Создание...' : 'Создать груз'}
        </button>
      </form>
    </DashboardShell>
  )
}