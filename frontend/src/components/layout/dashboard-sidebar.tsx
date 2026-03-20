'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useAuth } from '@/context/auth-context'
import Badge from '@/components/ui/badge'
import {
  getRoleBadgeClass,
  getRoleLabel,
  getStatusBadgeClass,
  getStatusLabel,
} from '@/lib/ui/labels'

function itemClass(pathname: string, href: string) {
  const active = pathname === href || pathname.startsWith(`${href}/`)

  return active
    ? 'block rounded-xl bg-black px-4 py-3 text-sm font-medium text-white'
    : 'block rounded-xl px-4 py-3 text-sm text-gray-700 hover:bg-gray-100'
}

export default function DashboardSidebar() {
  const pathname = usePathname()
  const { user } = useAuth()

  if (!user) return null

  return (
    <aside className="w-full rounded-2xl border border-gray-200 bg-white p-4">
      <div className="mb-4 border-b border-gray-100 pb-4">
        <p className="text-sm text-gray-500">Пользователь</p>
        <p className="mt-1 font-semibold">{user.name}</p>

        <div className="mt-3 flex flex-wrap gap-2">
          <Badge className={getRoleBadgeClass(user.role)}>
            {getRoleLabel(user.role)}
          </Badge>

          {'status' in user && user.status && (
            <Badge className={getStatusBadgeClass(user.status)}>
              {getStatusLabel(user.status)}
            </Badge>
          )}
        </div>
      </div>

      <nav className="space-y-2">
        <Link href="/dashboard" className={itemClass(pathname, '/dashboard')}>
          Главная
        </Link>

        <Link href="/freights" className={itemClass(pathname, '/freights')}>
          Все грузы
        </Link>

        <Link
          href="/notifications"
          className={itemClass(pathname, '/notifications')}
        >
          Уведомления
        </Link>

        {(user.role === 'shipper' || user.role === 'admin') && (
          <>
            <Link
              href="/post-cargo"
              className={itemClass(pathname, '/post-cargo')}
            >
              Разместить груз
            </Link>

            <Link
              href="/my-freights"
              className={itemClass(pathname, '/my-freights')}
            >
              Мои грузы
            </Link>
          </>
        )}

        {(user.role === 'driver' ||
          user.role === 'dispatcher' ||
          user.role === 'admin') && (
          <Link href="/my-bids" className={itemClass(pathname, '/my-bids')}>
            Мои ставки
          </Link>
        )}

        {(user.role === 'driver' || user.role === 'admin') && (
          <Link href="/vehicles" className={itemClass(pathname, '/vehicles')}>
            Мои машины
          </Link>
        )}

        {user.role === 'admin' && (
          <Link href="/admin" className={itemClass(pathname, '/admin')}>
            Admin
          </Link>
        )}
      </nav>
    </aside>
  )
}