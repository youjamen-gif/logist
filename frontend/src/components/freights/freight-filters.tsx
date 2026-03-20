'use client'

export type FreightFiltersValue = {
  mode: 'freight' | 'transport'
  originCity: string
  destinationCity: string
  bodyType: string
  weight: string
  loadDate: string
  query: string
}

interface FreightFiltersProps {
  value: FreightFiltersValue
  onChange: (next: FreightFiltersValue) => void
}

export default function FreightFilters({
  value,
  onChange,
}: FreightFiltersProps) {
  const updateField = (field: keyof FreightFiltersValue, nextValue: string) => {
    onChange({
      ...value,
      [field]: nextValue,
    })
  }

  const resetFilters = () => {
    onChange({
      mode: 'freight',
      originCity: '',
      destinationCity: '',
      bodyType: '',
      weight: '',
      loadDate: '',
      query: '',
    })
  }

  return (
    <div className="rounded-2xl bg-white">
      {/* переключатель */}
      <div className="mb-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => updateField('mode', 'freight')}
          className={`rounded-xl px-4 py-2.5 text-sm font-medium transition ${
            value.mode === 'freight'
              ? 'bg-slate-900 text-white'
              : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
          }`}
        >
          Грузы
        </button>

        <button
          type="button"
          onClick={() => updateField('mode', 'transport')}
          className={`rounded-xl px-4 py-2.5 text-sm font-medium transition ${
            value.mode === 'transport'
              ? 'bg-slate-900 text-white'
              : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
          }`}
        >
          Транспорт
        </button>
      </div>

      {/* поля + сброс в одной линии */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-7">
        <input
          type="text"
          placeholder="Откуда"
          value={value.originCity}
          onChange={(e) => updateField('originCity', e.target.value)}
          className="rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-slate-900"
        />

        <input
          type="text"
          placeholder="Куда"
          value={value.destinationCity}
          onChange={(e) => updateField('destinationCity', e.target.value)}
          className="rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-slate-900"
        />

        <input
          type="date"
          value={value.loadDate}
          onChange={(e) => updateField('loadDate', e.target.value)}
          className="rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-slate-900"
        />

        <input
          type="text"
          placeholder="Вес"
          value={value.weight}
          onChange={(e) => updateField('weight', e.target.value)}
          className="rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-slate-900"
        />

        <input
          type="text"
          placeholder="Тип кузова"
          value={value.bodyType}
          onChange={(e) => updateField('bodyType', e.target.value)}
          className="rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-slate-900"
        />

        <input
          type="text"
          placeholder="Поиск"
          value={value.query}
          onChange={(e) => updateField('query', e.target.value)}
          className="rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-slate-900"
        />

        <button
          type="button"
          onClick={resetFilters}
          className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
        >
          Сброс
        </button>
      </div>
    </div>
  )
}