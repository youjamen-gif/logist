'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { getFreights } from '@/lib/api/freights.api'
import type { Freight } from '@/types/freight'
import FreightFilters, {
  type FreightFiltersValue,
} from '@/components/freights/freight-filters'
import FreightTable from '@/components/freights/freight-table'
import HomePromoBanner from '@/components/freights/home-promo-banner'

export default function HomePage() {
  const router = useRouter()

  const [freights, setFreights] = useState<Freight[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [totalCount, setTotalCount] = useState(0)

  const [filters, setFilters] = useState<FreightFiltersValue>({
    mode: 'freight',
    originCity: '',
    destinationCity: '',
    bodyType: '',
    weight: '',
    loadDate: '',
    query: '',
  })

  const loadFreights = async (nextFilters?: FreightFiltersValue) => {
    const active = nextFilters || filters

    if (active.mode === 'transport') {
      router.push('/vehicles')
      return
    }

    try {
      setLoading(true)
      setError('')

      const normalizedWeight = active.weight.trim()
      const weightNumber = normalizedWeight ? Number(normalizedWeight) : undefined

      const res = await getFreights({
        page: 1,
        limit: 50,
        sortByCreatedAt: 'desc',
        originCity: active.originCity || undefined,
        destinationCity: active.destinationCity || undefined,
        bodyType: active.bodyType || undefined,
        minWeight:
          weightNumber !== undefined && !Number.isNaN(weightNumber)
            ? weightNumber
            : undefined,
        maxWeight:
          weightNumber !== undefined && !Number.isNaN(weightNumber)
            ? weightNumber
            : undefined,
        loadDate: active.loadDate || undefined,
        query: active.query || undefined,
      })

      setFreights(Array.isArray(res.items) ? res.items : [])
      setTotalCount(typeof res.meta?.total === 'number' ? res.meta.total : 0)
    } catch (e: any) {
      const message =
        e?.response?.data?.message || e?.message || 'Не удалось загрузить грузы'
      setError(Array.isArray(message) ? message.join(', ') : message)
      setFreights([])
      setTotalCount(0)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    void loadFreights()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handleFiltersChange = (next: FreightFiltersValue) => {
    setFilters(next)
    void loadFreights(next)
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
          <HomePromoBanner />

          <div className="px-4 py-4 sm:px-6">
            <FreightFilters value={filters} onChange={handleFiltersChange} />
          </div>

          <div className="px-4 pb-4 sm:px-6 sm:pb-6">
            <div className="mb-4 text-sm text-slate-600">
              Найдено грузов:{' '}
              <span className="font-semibold text-slate-900">{totalCount}</span>
            </div>

            <FreightTable
              freights={freights}
              loading={loading}
              error={error}
            />
          </div>
        </div>
      </section>
    </main>
  )
}