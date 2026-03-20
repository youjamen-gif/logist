'use client'

import type { Freight } from '@/types/freight'
import FreightRow from './freight-row'

interface FreightTableProps {
  freights: Freight[]
  loading?: boolean
  error?: string
}

export default function FreightTable({
  freights,
  loading,
  error,
}: FreightTableProps) {
  if (loading) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600">
        Загрузка грузов...
      </div>
    )
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-sm text-red-700">
        {error}
      </div>
    )
  }

  if (!freights.length) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
        <h3 className="text-lg font-semibold text-slate-900">
          Грузы не найдены
        </h3>
        <p className="mt-2 text-sm text-slate-600">
          Попробуй изменить параметры фильтра.
        </p>
      </div>
    )
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
      <div className="hidden grid-cols-12 gap-4 border-b border-slate-200 bg-slate-50 px-5 py-3 text-[11px] font-semibold uppercase tracking-wide text-slate-500 lg:grid">
        <div className="col-span-3">Маршрут</div>
        <div className="col-span-3">Груз</div>
        <div className="col-span-2">Параметры</div>
        <div className="col-span-2">Дата / оплата</div>
        <div className="col-span-2 text-right">Цена</div>
      </div>

      <div>
        {freights.map((freight) => (
          <FreightRow key={freight.id} freight={freight} />
        ))}
      </div>
    </div>
  )
}