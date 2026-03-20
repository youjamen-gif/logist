'use client'

import Link from 'next/link'
import { useAuth } from '@/context/auth-context'
import {
  getFreightStatusLabel,
  getRoleLabel,
  getStatusLabel,
} from '@/lib/ui/labels'

type StatItem = {
  label: string
  value: string | number
}

type WorkItem = {
  id: string
  title: string
  route: string
  status: string
  meta: string
  href: string
}

type NoticeItem = {
  id: string
  title: string
  text: string
  time: string
  unread?: boolean
  href?: string
}

function CompactStatCard({ label, value }: StatItem) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
      <div className="text-xs text-slate-500">{label}</div>
      <div className="mt-1 text-xl font-semibold leading-none text-slate-900">{value}</div>
    </div>
  )
}

function Panel({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="border-b border-slate-100 px-4 py-3">
        <h2 className="text-sm font-semibold text-slate-900">{title}</h2>
      </div>
      <div className="p-4">{children}</div>
    </section>
  )
}

function WorkRow({ item }: { item: WorkItem }) {
  return (
    <Link
      href={item.href}
      className="grid grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)_auto] items-center gap-3 rounded-xl border border-slate-200 px-3 py-3 transition hover:border-slate-300 hover:bg-slate-50"
    >
      <div className="min-w-0">
        <div className="truncate text-sm font-medium text-slate-900">{item.title}</div>
        <div className="mt-1 truncate text-xs text-slate-500">{item.route}</div>
      </div>

      <div className="min-w-0">
        <div className="truncate text-xs text-slate-600">{item.meta}</div>
      </div>

      <div className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
        {item.status}
      </div>
    </Link>
  )
}

function NoticeRow({ item }: { item: NoticeItem }) {
  const content = (
    <div
      className={[
        'rounded-xl border px-3 py-3 transition',
        item.unread
          ? 'border-slate-900 bg-slate-900 text-white'
          : 'border-slate-200 bg-white text-slate-900 hover:border-slate-300 hover:bg-slate-50',
      ].join(' ')}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="truncate text-sm font-medium">{item.title}</div>
          <div className={['mt-1 text-xs', item.unread ? 'text-slate-300' : 'text-slate-500'].join(' ')}>
            {item.text}
          </div>
        </div>
        {item.unread ? <span className="mt-1 h-2 w-2 rounded-full bg-emerald-400" /> : null}
      </div>
      <div className="mt-2 text-[11px] text-slate-400">{item.time}</div>
    </div>
  )

  return item.href ? <Link href={item.href}>{content}</Link> : content
}

export default function DashboardPage() {
  const { user } = useAuth()

  const role = user?.role || 'shipper'
  const currentUserId = user?.id || user?.userId

  const stats =
    role === 'driver'
      ? [
          { label: 'Активные ставки', value: 4 },
          { label: 'Принятые', value: 1 },
          { label: 'Уведомления', value: 2 },
          { label: 'Рейтинг', value: user?.rating ?? 0 },
        ]
      : [
          { label: 'Активные грузы', value: 3 },
          { label: 'Новые ставки', value: 5 },
          { label: 'Сделки', value: 1 },
          { label: 'Уведомления', value: 2 },
        ]

  const workItems: WorkItem[] =
    role === 'driver'
      ? [
          {
            id: '1',
            title: 'Ставка по грузу: Бишкек → Ош',
            route: 'Бишкек → Ош',
            status: 'На рассмотрении',
            meta: 'Моя цена: 48 000 сом',
            href: '/freights/demo-1',
          },
          {
            id: '2',
            title: 'Ставка по грузу: Кант → Токмок',
            route: 'Кант → Токмок',
            status: 'Принята',
            meta: 'Контакты открыты',
            href: '/freights/demo-2',
          },
          {
            id: '3',
            title: 'Ставка по грузу: Бишкек → Кара-Балта',
            route: 'Бишкек → Кара-Балта',
            status: 'Отклонена',
            meta: 'Нужен другой заказ',
            href: '/freights/demo-3',
          },
          {
            id: '4',
            title: 'Ставка по грузу: Ош → Джалал-Абад',
            route: 'Ош → Джалал-Абад',
            status: 'На рассмотрении',
            meta: 'Моя цена: 32 000 сом',
            href: '/freights/demo-4',
          },
        ]
      : [
          {
            id: '1',
            title: 'Плитка Бишкек → Ош',
            route: 'Бишкек → Ош',
            status: getFreightStatusLabel('open'),
            meta: '3 ставки',
            href: '/freights/demo-1',
          },
          {
            id: '2',
            title: 'Металл Кант → Токмок',
            route: 'Кант → Токмок',
            status: getFreightStatusLabel('assigned'),
            meta: 'Водитель выбран',
            href: '/freights/demo-2',
          },
          {
            id: '3',
            title: 'Оборудование Бишкек → Кара-Балта',
            route: 'Бишкек → Кара-Балта',
            status: getFreightStatusLabel('completed'),
            meta: 'Сделка завершена',
            href: '/freights/demo-3',
          },
          {
            id: '4',
            title: 'Стройматериалы Ош → Бишкек',
            route: 'Ош → Бишкек',
            status: getFreightStatusLabel('open'),
            meta: '2 ставки',
            href: '/freights/demo-4',
          },
        ]

  const notices: NoticeItem[] = [
    {
      id: '1',
      title: 'Новая ставка',
      text: 'По активному грузу поступила новая ставка.',
      time: '5 минут назад',
      unread: true,
      href: '/freights/demo-1',
    },
    {
      id: '2',
      title: 'Ставка принята',
      text: 'По сделке контакты уже доступны.',
      time: '20 минут назад',
      unread: false,
      href: '/freights/demo-2',
    },
    {
      id: '3',
      title: 'Груз завершён',
      text: 'Сделка закрыта и перенесена в историю.',
      time: 'Вчера',
      unread: false,
      href: '/freights/demo-3',
    },
  ]

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="space-y-4">
        <section className="rounded-2xl border border-slate-200 bg-white px-4 py-4 shadow-sm">
          <div className="flex flex-col gap-3">
            <div className="text-xs text-slate-500">Личный кабинет</div>

            <div className="flex flex-col gap-2 lg:flex-row lg:items-center lg:justify-between">
              <h1 className="text-xl font-semibold leading-tight text-slate-900">
                {user?.name ? `Здравствуйте, ${user.name}` : 'Здравствуйте'}
              </h1>

              <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500">
                <span>Роль: {getRoleLabel(role)}</span>
                <span>Статус: {user?.status ? getStatusLabel(user.status) : '—'}</span>
                <span>ID: {currentUserId || '—'}</span>
                <span>Телефон: {user?.phone || 'Не указан'}</span>
              </div>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {stats.map((item) => (
            <CompactStatCard key={item.label} label={item.label} value={item.value} />
          ))}
        </section>

        <section className="grid gap-4 xl:grid-cols-[minmax(0,1.7fr)_minmax(300px,0.9fr)]">
          <div className="space-y-4">
            <Panel title={role === 'driver' ? 'Текущие ставки' : 'Текущие грузы'}>
              <div className="space-y-2">
                {workItems.map((item) => (
                  <WorkRow key={item.id} item={item} />
                ))}
              </div>
            </Panel>
          </div>

          <div className="space-y-4">
            <Panel title="Уведомления">
              <div className="space-y-2">
                {notices.map((item) => (
                  <NoticeRow key={item.id} item={item} />
                ))}
              </div>
            </Panel>

            <Panel title="Профиль">
              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-slate-500">Имя</span>
                  <span className="truncate font-medium text-slate-900">
                    {user?.name || 'Пользователь'}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-slate-500">Email</span>
                  <span className="truncate font-medium text-slate-900">
                    {user?.email || '—'}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-slate-500">Телефон</span>
                  <span className="truncate font-medium text-slate-900">
                    {user?.phone || 'Не указан'}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-slate-500">Рейтинг</span>
                  <span className="font-medium text-slate-900">{user?.rating ?? 0}</span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-slate-500">Отзывы</span>
                  <span className="font-medium text-slate-900">
                    {user?.reviewsCount ?? 0}
                  </span>
                </div>
              </div>
            </Panel>
          </div>
        </section>
      </div>
    </div>
  )
}