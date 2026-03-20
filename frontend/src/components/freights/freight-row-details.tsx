'use client'

import type { Freight } from '@/types/freight'
import { getFreightStatusLabel } from '@/lib/ui/labels'

interface FreightRowDetailsProps {
  freight: Freight
}

function DetailItem({
  label,
  value,
}: {
  label: string
  value: string | number
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">
      <div className="text-[11px] font-medium uppercase tracking-wide text-slate-500">
        {label}
      </div>
      <div className="mt-2 text-sm font-semibold text-slate-900">{value}</div>
    </div>
  )
}

function formatDate(value?: string | null) {
  if (!value) return 'Не указана'

  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return 'Не указана'

  return new Intl.DateTimeFormat('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(date)
}

export default function FreightRowDetails({
  freight,
}: FreightRowDetailsProps) {
  return (
    <div className="space-y-5">
      <div>
        <h3 className="text-base font-semibold text-slate-900">Детали груза</h3>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          {freight.note || 'Комментарий к грузу отсутствует.'}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-4">
        <DetailItem
          label="Маршрут"
          value={`${freight.originCity || '—'} → ${freight.destinationCity || '—'}`}
        />
        <DetailItem label="Вес" value={`${freight.weight ?? '—'} т`} />
        <DetailItem
          label="Тип кузова"
          value={freight.bodyType || 'Не указан'}
        />
        <DetailItem
          label="Оплата"
          value={freight.paymentType || 'Не указана'}
        />
        <DetailItem
          label="Цена"
          value={
            freight.price != null
              ? `${new Intl.NumberFormat('ru-RU').format(freight.price)} сом`
              : 'Договорная'
          }
        />
        <DetailItem
          label="Дата погрузки"
          value={formatDate(freight.loadDate)}
        />
        <DetailItem
          label="Статус"
          value={getFreightStatusLabel(freight.status)}
        />
        <DetailItem
          label="Создан"
          value={formatDate(freight.createdAt || null)}
        />
      </div>
    </div>
  )
}