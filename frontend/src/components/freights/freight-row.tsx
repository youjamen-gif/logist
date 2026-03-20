'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import type { Freight } from '@/types/freight'
import FreightRowDetails from './freight-row-details'
import {
  getFreightStatusBadgeClass,
  getFreightStatusLabel,
} from '@/lib/ui/labels'

interface FreightRowProps {
  freight: Freight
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

function formatPrice(value?: number | null) {
  if (value === null || value === undefined) return 'Договорная'
  return `${new Intl.NumberFormat('ru-RU').format(value)} сом`
}

export default function FreightRow({ freight }: FreightRowProps) {
  const [expanded, setExpanded] = useState(false)

  const statusLabel = useMemo(() => {
    return getFreightStatusLabel(freight.status)
  }, [freight.status])

  const statusClass = useMemo(() => {
    return getFreightStatusBadgeClass(freight.status)
  }, [freight.status])

  return (
    <div className="border-b border-slate-200 last:border-b-0">
      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        className="block w-full text-left transition hover:bg-slate-50"
      >
        <div className="grid grid-cols-1 gap-4 px-4 py-4 lg:grid-cols-12 lg:items-center lg:px-5">
          <div className="lg:col-span-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-base font-semibold text-slate-900">
                {freight.originCity || 'Не указано'}
              </span>
              <span className="text-slate-400">→</span>
              <span className="text-base font-semibold text-slate-900">
                {freight.destinationCity || 'Не указано'}
              </span>
            </div>

            <div className="mt-2 flex flex-wrap gap-2">
              <span
                className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-medium ${statusClass}`}
              >
                {statusLabel}
              </span>

              <span className="inline-flex rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-600">
                ID: {freight.id.slice(0, 8)}
              </span>
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="font-semibold text-slate-900">
              {freight.title || 'Груз без названия'}
            </div>

            <div className="mt-1 line-clamp-2 text-sm text-slate-600">
              {freight.note || 'Комментарий отсутствует'}
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="text-sm text-slate-900">
              Вес:{' '}
              <span className="font-semibold">{freight.weight ?? '—'} т</span>
            </div>

            <div className="mt-1 text-sm text-slate-600">
              Кузов: {freight.bodyType || 'Не указан'}
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="text-sm text-slate-900">
              Погрузка:{' '}
              <span className="font-semibold">{formatDate(freight.loadDate)}</span>
            </div>

            <div className="mt-1 text-sm text-slate-600">
              Оплата: {freight.paymentType || 'Не указана'}
            </div>
          </div>

          <div className="lg:col-span-2 lg:text-right">
            <div className="text-lg font-bold text-slate-900">
              {formatPrice(freight.price)}
            </div>

            <div className="mt-2 text-xs text-slate-500">
              {expanded ? 'Свернуть' : 'Подробнее'}
            </div>
          </div>
        </div>
      </button>

      {expanded && (
        <div className="border-t border-slate-200 bg-slate-50 px-4 py-5 lg:px-5">
          <FreightRowDetails freight={freight} />

          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href={`/freights/${freight.id}`}
              className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
            >
              Открыть карточку
            </Link>

            <Link
              href={`/freights/${freight.id}`}
              className="inline-flex items-center justify-center rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-slate-800"
            >
              Откликнуться
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}