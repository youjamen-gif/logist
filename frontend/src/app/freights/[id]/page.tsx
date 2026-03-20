'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useParams, useRouter } from 'next/navigation'
import { getFreightById } from '@/lib/api/freights.api'
import { acceptBid, createBid } from '@/lib/api/bids.api'
import { useAuth } from '@/context/auth-context'
import { useToast } from '@/context/toast-context'
import { getStatusLabel } from '@/lib/ui/labels'
import type { Freight } from '@/types/freight'

export default function FreightDetailsPage() {
  const params = useParams<{ id: string }>()
  const freightId = params.id

  const { user, isAuthenticated, loading: authLoading } = useAuth()
  const { showToast } = useToast()
  const router = useRouter()

  const [freight, setFreight] = useState<Freight | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [bidAmount, setBidAmount] = useState('')
  const [bidNote, setBidNote] = useState('')
  const [bidLoading, setBidLoading] = useState(false)

  const loadFreight = async () => {
    if (!freightId) return

    try {
      setError('')
      const data = await getFreightById(freightId)
      setFreight(data)
    } catch (e: any) {
      const message =
        e?.response?.data?.message || e?.message || 'Не удалось загрузить груз'
      setError(Array.isArray(message) ? message.join(', ') : message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (!freightId) return
    void loadFreight()
  }, [freightId])

  const handleBidSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!isAuthenticated) {
      router.push('/login')
      return
    }

    if (!freightId) return

    try {
      setBidLoading(true)

      await createBid({
        freightId,
        amount: Number(bidAmount),
        note: bidNote.trim() || undefined,
      })

      setBidAmount('')
      setBidNote('')
      await loadFreight()

      showToast({
        type: 'success',
        title: 'Ставка отправлена',
        description: 'Ваше предложение успешно сохранено',
      })
    } catch (e: any) {
      const message =
        e?.response?.data?.message || e?.message || 'Не удалось отправить ставку'

      showToast({
        type: 'error',
        title: 'Ошибка отправки ставки',
        description: Array.isArray(message) ? message.join(', ') : message,
      })
    } finally {
      setBidLoading(false)
    }
  }

  const handleAcceptBid = async (bidId: string) => {
    try {
      await acceptBid(bidId)
      await loadFreight()

      showToast({
        type: 'success',
        title: 'Ставка принята',
        description: 'Груз назначен водителю',
      })
    } catch (e: any) {
      const message =
        e?.response?.data?.message || e?.message || 'Не удалось принять ставку'

      showToast({
        type: 'error',
        title: 'Ошибка',
        description: Array.isArray(message) ? message.join(', ') : message,
      })
    }
  }

  if (loading || authLoading) {
    return (
      <main className="min-h-screen bg-gray-50 p-6 text-black">Загрузка...</main>
    )
  }

  if (error) {
    return (
      <main className="min-h-screen bg-gray-50 p-6 text-black">
        <div className="mx-auto max-w-6xl rounded-2xl border border-red-300 bg-red-50 p-5 text-red-700">
          {error}
        </div>
      </main>
    )
  }

  if (!freight) {
    return (
      <main className="min-h-screen bg-gray-50 p-6 text-black">
        <div className="mx-auto max-w-6xl rounded-2xl border border-gray-200 bg-white p-5">
          Груз не найден
        </div>
      </main>
    )
  }

  const currentUserId = (user as any)?.id || (user as any)?.userId

  const canBid =
    !!user &&
    (user.role === 'driver' ||
      user.role === 'dispatcher' ||
      user.role === 'admin')

  const canAcceptBid =
    !!user &&
    (user.role === 'shipper' || user.role === 'admin') &&
    freight.status === 'open'

  const isOwner = !!currentUserId && currentUserId === freight.shipper?.id

  const isAcceptedDriver =
    !!currentUserId &&
    !!freight.acceptedBidId &&
    (freight.bids ?? []).some(
      (bid) =>
        bid.id === freight.acceptedBidId && bid.driverUserId === currentUserId,
    )

  const canSeeContacts = isOwner || isAcceptedDriver

  return (
    <main className="min-h-screen bg-gray-50 p-4 text-black md:p-6">
      <div className="mx-auto max-w-6xl">
        <Link href="/freights" className="text-sm underline">
          ← Назад к грузам
        </Link>

        <div className="mt-4 grid gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
          <section className="space-y-6">
            <div className="rounded-2xl border border-gray-200 bg-white p-6">
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="text-2xl font-bold">
                  {freight.title || 'Без названия'}
                </h1>

                <span className="rounded-full border border-gray-300 px-3 py-1 text-sm text-gray-600">
                  {getStatusLabel(freight.status)}
                </span>
              </div>

              <div className="mt-6 grid gap-4 md:grid-cols-2">
                <div className="rounded-xl border border-gray-200 p-4">
                  <p className="text-sm text-gray-500">Маршрут</p>
                  <p className="mt-1 font-medium">
                    {freight.originCity || 'Не указано'} →{' '}
                    {freight.destinationCity || 'Не указано'}
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 p-4">
                  <p className="text-sm text-gray-500">Цена</p>
                  <p className="mt-1 font-medium">
                    {freight.price != null ? `${freight.price} сом` : 'Договорная'}
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 p-4">
                  <p className="text-sm text-gray-500">Вес</p>
                  <p className="mt-1 font-medium">
                    {freight.weight != null ? `${freight.weight} т` : 'Не указан'}
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 p-4">
                  <p className="text-sm text-gray-500">Тип кузова</p>
                  <p className="mt-1 font-medium">
                    {freight.bodyType || 'Не указан'}
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 p-4">
                  <p className="text-sm text-gray-500">Тип оплаты</p>
                  <p className="mt-1 font-medium">
                    {freight.paymentType || 'Не указан'}
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 p-4">
                  <p className="text-sm text-gray-500">Дата загрузки</p>
                  <p className="mt-1 font-medium">
                    {freight.loadDate
                      ? new Date(freight.loadDate).toLocaleDateString('ru-RU')
                      : 'Не указана'}
                  </p>
                </div>
              </div>

              <div className="mt-4 rounded-xl border border-gray-200 p-4">
                <p className="text-sm text-gray-500">Примечание</p>
                <p className="mt-2 whitespace-pre-line text-gray-700">
                  {freight.note || 'Нет примечания'}
                </p>
              </div>
            </div>

            {(freight.bids ?? []).length > 0 && (
              <div className="rounded-2xl border border-gray-200 bg-white p-6">
                <h2 className="text-xl font-semibold">Ставки</h2>

                <div className="mt-4 space-y-3">
                  {(freight.bids ?? []).map((bid) => (
                    <div
                      key={bid.id}
                      className="flex items-center justify-between rounded-xl border border-gray-100 p-4"
                    >
                      <div>
                        <p className="font-semibold">{bid.amount} сом</p>
                        <p className="text-sm text-gray-500">
                          {new Date(bid.createdAt).toLocaleString('ru-RU')}
                        </p>
                      </div>

                      {canAcceptBid && (
                        <button
                          type="button"
                          onClick={() => handleAcceptBid(bid.id)}
                          className="rounded-lg bg-black px-4 py-2 text-white"
                        >
                          Принять ставку
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>

          <aside className="space-y-6">
            <div className="rounded-2xl border border-gray-200 bg-white p-6">
              <p className="text-sm text-gray-500">Стоимость</p>
              <p className="mt-2 text-3xl font-bold">
                {freight.price != null ? `${freight.price} сом` : 'Договорная'}
              </p>
            </div>

            {freight.shipper && (
              <div className="rounded-2xl border border-gray-200 bg-white p-6">
                <h2 className="text-lg font-semibold">Грузовладелец</h2>
                <p className="mt-3 font-medium">{freight.shipper.name}</p>

                {canSeeContacts ? (
                  <p className="mt-3 text-sm text-gray-700">
                    Телефон: {freight.shipper.phone || 'Не указан'}
                  </p>
                ) : !isAuthenticated ? (
                  <p className="mt-3 text-sm text-gray-600">
                    Контакты доступны только авторизованным пользователям
                  </p>
                ) : (
                  <p className="mt-3 text-sm text-gray-600">
                    Контакты откроются после принятия ставки
                  </p>
                )}

                <p className="mt-3 text-sm text-gray-600">
                  Рейтинг: {freight.shipper.rating ?? 0}
                </p>
              </div>
            )}

            {canBid && freight.status === 'open' && (
              <form
                onSubmit={handleBidSubmit}
                className="rounded-2xl border border-gray-200 bg-white p-6"
              >
                <h2 className="text-lg font-semibold">Сделать ставку</h2>

                <div className="mt-4">
                  <label className="mb-2 block text-sm font-medium">Сумма</label>
                  <input
                    type="number"
                    min="0"
                    step="1"
                    value={bidAmount}
                    onChange={(e) => setBidAmount(e.target.value)}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2"
                    placeholder="Введите сумму"
                    required
                  />
                </div>

                <div className="mt-4">
                  <label className="mb-2 block text-sm font-medium">
                    Комментарий
                  </label>
                  <textarea
                    value={bidNote}
                    onChange={(e) => setBidNote(e.target.value)}
                    className="min-h-24 w-full rounded-lg border border-gray-300 px-3 py-2"
                    placeholder="Необязательно"
                  />
                </div>

                <button
                  type="submit"
                  disabled={bidLoading}
                  className="mt-4 w-full rounded-lg bg-black px-5 py-3 text-white disabled:opacity-60"
                >
                  {bidLoading ? 'Отправка...' : 'Отправить ставку'}
                </button>
              </form>
            )}
          </aside>
        </div>
      </div>
    </main>
  )
}