'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/context/auth-context'
import { useToast } from '@/context/toast-context'

export default function LoginPage() {
  const { login, isAuthenticated } = useAuth()
  const { showToast } = useToast()
  const router = useRouter()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (isAuthenticated) {
      router.push('/dashboard')
    }
  }, [isAuthenticated, router])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      setLoading(true)

      await login({
        email: email.trim().toLowerCase(),
        password,
      })

      showToast({
        type: 'success',
        title: 'Вход выполнен',
        description: 'Добро пожаловать в систему',
      })

      router.push('/dashboard')
    } catch (e: any) {
      const message = e?.response?.data?.message || e?.message || 'Ошибка входа'

      showToast({
        type: 'error',
        title: 'Не удалось войти',
        description: Array.isArray(message) ? message.join(', ') : message,
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-white text-black flex items-center justify-center p-6">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-xl border border-gray-300 bg-white p-6 shadow-sm space-y-4"
      >
        <h1 className="text-2xl font-bold">Вход</h1>

        <div className="space-y-2">
          <label className="block text-sm font-medium">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Введите email"
            className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-black"
            required
          />
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium">Пароль</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Введите пароль"
            className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-black"
            required
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-black px-4 py-2 text-white disabled:opacity-60"
        >
          {loading ? 'Вход...' : 'Войти'}
        </button>

        <p className="text-sm text-gray-600">
          Нет аккаунта?{' '}
          <Link href="/register" className="underline">
            Зарегистрироваться
          </Link>
        </p>
      </form>
    </main>
  )
}