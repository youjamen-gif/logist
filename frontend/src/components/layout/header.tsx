'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useMemo } from 'react'
import { useAuth } from '@/context/auth-context'
import { useNotificationCount } from '@/context/notification-count-context'
import Badge from '@/components/ui/badge'
import {
  getRoleBadgeClass,
  getRoleLabel,
  getStatusBadgeClass,
  getStatusLabel,
} from '@/lib/ui/labels'

function navClass(pathname: string, href: string) {
  const active = pathname === href || pathname.startsWith(`${href}/`)

  return active
    ? 'rounded-lg bg-black px-3 py-2 text-sm text-white'
    : 'rounded-lg px-3 py-2 text-sm text-gray-700 hover:bg-gray-100'
}

export default function Header() {
  const pathname = usePathname()
  const router = useRouter()
  const { user, isAuthenticated, loading, logout } = useAuth()
  const { count } = useNotificationCount()

  const notificationBadge = useMemo(() => {
    if (count <= 0) return null

    return (
      <span className="ml-2 inline-flex min-w-5 items-center justify-center rounded-full bg-red-500 px-1.5 py-0.5 text-[11px] font-semibold text-white">
        {count > 99 ? '99+' : count}
      </span>
    )
  }, [count])

  const handleLogout = () => {
    logout()
    router.push('/login')
  }

  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-6">
            <Link href="/" className="text-xl font-bold text-black">
              Logist.kg
            </Link>

            <nav className="hidden flex-wrap items-center gap-1 md:flex">
              {isAuthenticated && (
                <Link
                  href="/dashboard"
                  className={navClass(pathname, '/dashboard')}
                >
                  Кабинет
                </Link>
              )}

              {isAuthenticated && (
                <Link
                  href="/notifications"
                  className={navClass(pathname, '/notifications')}
                >
                  <span className="inline-flex items-center">
                    Уведомления
                    {notificationBadge}
                  </span>
                </Link>
              )}

              {user &&
                (user.role === 'shipper' || user.role === 'admin') && (
                  <>
                    <Link
                      href="/post-cargo"
                      className={navClass(pathname, '/post-cargo')}
                    >
                      Разместить груз
                    </Link>
                    <Link
                      href="/my-freights"
                      className={navClass(pathname, '/my-freights')}
                    >
                      Мои грузы
                    </Link>
                  </>
                )}

              {user &&
                (user.role === 'driver' ||
                  user.role === 'dispatcher' ||
                  user.role === 'admin') && (
                  <Link
                    href="/my-bids"
                    className={navClass(pathname, '/my-bids')}
                  >
                    Мои ставки
                  </Link>
                )}

              {user &&
                (user.role === 'driver' || user.role === 'admin') && (
                  <Link
                    href="/vehicles"
                    className={navClass(pathname, '/vehicles')}
                  >
                    Машины
                  </Link>
                )}

              {user?.role === 'admin' && (
                <Link href="/admin" className={navClass(pathname, '/admin')}>
                  Admin
                </Link>
              )}
            </nav>
          </div>

          <div className="flex items-center gap-3">
            {loading ? (
              <span className="text-sm text-gray-500">Загрузка...</span>
            ) : isAuthenticated && user ? (
              <>
                <div className="hidden text-right sm:block">
                  <div className="text-sm font-medium">{user.name}</div>

                  <div className="mt-1 flex items-center justify-end gap-2">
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

                <button
                  onClick={handleLogout}
                  className="rounded-lg bg-black px-4 py-2 text-sm text-white"
                >
                  Выйти
                </button>
              </>
            ) : (
              <Link
                href="/login"
                className="rounded-lg bg-black px-4 py-2 text-sm text-white"
              >
                Вход
              </Link>
            )}
          </div>
        </div>

        <div className="border-t border-gray-100 pt-3 md:hidden">
          <div className="flex gap-2 overflow-x-auto">
            {isAuthenticated && (
              <Link href="/dashboard" className={navClass(pathname, '/dashboard')}>
                Кабинет
              </Link>
            )}

            {isAuthenticated && (
              <Link
                href="/notifications"
                className={navClass(pathname, '/notifications')}
              >
                <span className="inline-flex items-center">
                  Уведомления
                  {notificationBadge}
                </span>
              </Link>
            )}

            {user &&
              (user.role === 'shipper' || user.role === 'admin') && (
                <>
                  <Link
                    href="/post-cargo"
                    className={navClass(pathname, '/post-cargo')}
                  >
                    Груз
                  </Link>
                  <Link
                    href="/my-freights"
                    className={navClass(pathname, '/my-freights')}
                  >
                    Мои грузы
                  </Link>
                </>
              )}

            {user &&
              (user.role === 'driver' ||
                user.role === 'dispatcher' ||
                user.role === 'admin') && (
                <Link href="/my-bids" className={navClass(pathname, '/my-bids')}>
                  Ставки
                </Link>
              )}

            {user &&
              (user.role === 'driver' || user.role === 'admin') && (
                <Link href="/vehicles" className={navClass(pathname, '/vehicles')}>
                  Машины
                </Link>
              )}

            {user?.role === 'admin' && (
              <Link href="/admin" className={navClass(pathname, '/admin')}>
                Admin
              </Link>
            )}
          </div>

          {isAuthenticated && user && (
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
          )}
        </div>
      </div>
    </header>
  )
}