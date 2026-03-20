'use client'

import { useState } from 'react'

export default function HomePromoBanner() {
  const [open, setOpen] = useState(true)

  return (
    <div className="border-b border-slate-200 bg-gradient-to-r from-slate-900 to-slate-700 text-white">
      <div className="flex flex-col gap-4 px-4 py-4 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-300">
            Реклама
          </p>
          <h2 className="mt-1 text-lg font-semibold">
            {open ? 'Место для баннера партнёра или акции' : 'Баннер скрыт'}
          </h2>
          {open && (
            <p className="mt-1 text-sm text-slate-200">
              Здесь можно показывать рекламу перевозчиков, спецпредложения,
              страхование, запчасти или продвижение объявлений.
            </p>
          )}
        </div>

        <div className="flex shrink-0 gap-3">
          {open && (
            <button
              type="button"
              className="rounded-xl bg-white/10 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/20"
            >
              Подробнее
            </button>
          )}

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            className="rounded-xl bg-white px-4 py-2 text-sm font-medium text-slate-900 transition hover:bg-slate-100"
          >
            {open ? 'Скрыть' : 'Показать'}
          </button>
        </div>
      </div>
    </div>
  )
}