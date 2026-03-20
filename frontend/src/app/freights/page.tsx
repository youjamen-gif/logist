'use client'

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { getFreights } from '@/lib/api/freights.api'
import { getStatusLabel } from '@/lib/ui/labels'
import type { Freight } from '@/types/freight'

export default function FreightsPage() {
  const searchParams = useSearchParams()
  const q = searchParams.get('q') || ''

  const [items, setItems] = useState<Freight[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [filters, setFilters] = useState({
    originCity: '',
    destinationCity: '',
    bodyType: '',
    status: '',
  })

  const loadFreights = async (nextFilters?: {
    originCity: string
    destinationCity: string
    bodyType: string
    status: string
  }) => {
    const active = nextFilters || filters

    try {
      setLoading(true)
      setError('')

      const res = await getFreights({
        page: 1,
        limit: 50,
        originCity: active.originCity || undefined,
        destinationCity: active.destinationCity || undefined,
        bodyType: active.bodyType || undefined,
        status: active.status || undefined,
      })

      let result = res.items

      if (q.trim()) {
        const needle = q.trim().toLowerCase()

        result = result.filter((item) => {
          const haystack = [
            item.title,
            item.originCity,
            item.destinationCity,
            item.bodyType,
            item.paymentType,
            item.note,
          ]
            .filter(Boolean)
            .join(' ')
            .toLowerCase()

          return haystack.includes(needle)
        })
      }

      setItems(result)
    } catch (e: any) {
      const message =
        e?.response?.data?.message || e?.message || 'Не удалось загрузить грузы'
      setError(Array.isArray(message) ? message.join(', ') : message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadFreights()
  }, [q])

  const totalCount = useMemo(() => items.length, [items])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    await loadFreights()
  }

  const handleReset = async () => {
    const next = {
      originCity: '',
      destinationCity: '',
      bodyType: '',
      status: '',
    }

    setFilters(next)
    await loadFreights(next)
  }

  return (
    <main className="min-h-screen bg-gray-50 p-4 text-black md:p-6">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-3xl font-bold">Поиск грузов</h1>
            <p className="mt-2 text-sm text-gray-600">
              Найдено грузов: {totalCount}
              {q ? ` · По запросу: "${q}"` : ''}
            </p>
          </div>

          <Link
            href="/post-cargo"
            className="rounded-lg bg-black px-4 py-2 text-white"
          >
            Разместить груз
          </Link>
        </div>

        <div className="grid gap-6 lg:grid-cols-[320px_minmax(0,1fr)]">
          <aside className="rounded-2xl border border-gray-200 bg-white p-5">
            <h2 className="text-lg font-semibold">Фильтры</h2>

            <form onSubmit={handleSubmit} className="mt-4 space-y-4">
              <div>
                <label className="mb-2 block text-sm font-medium">
                  Город отправки
                </label>
                <input
                  value={filters.originCity}
                  onChange={(e) =>
                    setFilters({ ...filters, originCity: e.target.value })
                  }
                  className="w-full rounded-lg border border-gray-300 px-3 py-2"
                  placeholder="Бишкек"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Город назначения
                </label>
                <input
                  value={filters.destinationCity}
                  onChange={(e) =>
                    setFilters({ ...filters, destinationCity: e.target.value })
                  }
                  className="w-full rounded-lg border border-gray-300 px-3 py-2"
                  placeholder="Ош"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Тип кузова
                </label>
                <input
                  value={filters.bodyType}
                  onChange={(e) =>
                    setFilters({ ...filters, bodyType: e.target.value })
                  }
                  className="w-full rounded-lg border border-gray-300 px-3 py-2"
                  placeholder="Тент / Реф / Шаланда"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">Статус</label>
                <select
                  value={filters.status}
                  onChange={(e) =>
                    setFilters({ ...filters, status: e.target.value })
                  }
                  className="w-full rounded-lg border border-gray-300 px-3 py-2"
                >
                  <option value="">Все</option>
                  <option value="open">Открыт</option>
                  <option value="assigned">Назначен</option>
                  <option value="completed">Завершён</option>
                </select>
              </div>

              <div className="flex gap-3">
                <button
                  type="submit"
                  className="rounded-lg bg-black px-4 py-2 text-white"
                >
                  Применить
                </button>

                <button
                  type="button"
                  onClick={handleReset}
                  className="rounded-lg border border-gray-300 px-4 py-2"
                >
                  Сбросить
                </button>
              </div>
            </form>
          </aside>

          <section>
            {loading && (
              <div className="rounded-2xl border border-gray-200 bg-white p-5">
                Загрузка...
              </div>
            )}

            {!loading && error && (
              <div className="rounded-2xl border border-red-300 bg-red-50 p-5 text-red-700">
                {error}
              </div>
            )}

            {!loading && !error && (
              <div className="space-y-4">
                {items.length === 0 ? (
                  <div className="rounded-2xl border border-gray-200 bg-white p-5 text-center">
                    <h3 className="text-lg font-semibold">Грузы не найдены</h3>
                    <p className="mt-2 text-sm text-gray-600">
                      Попробуйте изменить фильтры или сбросить параметры поиска
                    </p>
                  </div>
                ) : (
                  items.map((item) => (
                    <Link
                      key={item.id}
                      href={`/freights/${item.id}`}
                      className="block rounded-2xl border border-gray-200 bg-white p-5 transition hover:bg-gray-50"
                    >
                      <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <h2 className="text-lg font-semibold">
                              {item.title || 'Без названия'}
                            </h2>

                            <span className="rounded-full border border-gray-300 px-2 py-1 text-xs text-gray-600">
                              {getStatusLabel(item.status)}
                            </span>
                          </div>

                          <p className="mt-2 text-base text-gray-800">
                            {item.originCity || 'Не указано'} →{' '}
                            {item.destinationCity || 'Не указано'}
                          </p>

                          <div className="mt-3 flex flex-wrap gap-2 text-sm text-gray-600">
                            <span className="rounded-full bg-gray-100 px-3 py-1">
                              Кузов: {item.bodyType || 'Не указан'}
                            </span>
                            <span className="rounded-full bg-gray-100 px-3 py-1">
                              Вес: {item.weight ?? '—'} т
                            </span>
                            <span className="rounded-full bg-gray-100 px-3 py-1">
                              Оплата: {item.paymentType || 'Не указана'}
                            </span>
                            <span className="rounded-full bg-gray-100 px-3 py-1">
                              Дата:{' '}
                              {item.loadDate
                                ? new Date(item.loadDate).toLocaleDateString('ru-RU')
                                : 'Не указана'}
                            </span>
                          </div>

                          {item.note && (
                            <p className="mt-3 line-clamp-2 text-sm text-gray-500">
                              {item.note}
                            </p>
                          )}
                        </div>

                        <div className="xl:min-w-[180px] xl:text-right">
                          <p className="text-2xl font-bold">
                            {item.price != null ? `${item.price} сом` : 'Договорная'}
                          </p>
                          <p className="mt-2 text-sm text-gray-500">
                            Открыть карточку
                          </p>
                        </div>
                      </div>
                    </Link>
                  ))
                )}
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  )
}