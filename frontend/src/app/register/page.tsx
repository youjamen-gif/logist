'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/context/auth-context'
import { useToast } from '@/context/toast-context'

type RegisterRole = 'driver' | 'shipper' | 'dispatcher'

export default function RegisterPage() {
  const { register } = useAuth()
  const { showToast } = useToast()
  const router = useRouter()

  const [form, setForm] = useState({
    email: '',
    password: '',
    name: '',
    phone: '',
    role: 'driver' as RegisterRole,
  })

  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      setLoading(true)

      await register({
        email: form.email.trim().toLowerCase(),
        password: form.password,
        name: form.name.trim(),
        phone: form.phone.trim() || undefined,
        role: form.role,
      })

      showToast({
        type: 'success',
        title: 'Регистрация выполнена',
        description: 'Теперь войдите в свой аккаунт',
      })

      router.push('/login')
    } catch (e: any) {
      const message = e?.response?.data?.message || e?.message || 'Ошибка регистрации'

      showToast({
        type: 'error',
        title: 'Не удалось зарегистрироваться',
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
        <h1 className="text-2xl font-bold">Регистрация</h1>

        <div className="space-y-2">
          <label className="block text-sm font-medium">Имя</label>
          <input
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Минимум 2 символа"
            className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-black"
            required
          />
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium">Телефон</label>
          <input
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="Необязательно"
            className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-black"
          />
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium">Email</label>
          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="name@example.com"
            className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-black"
            required
          />
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium">Пароль</label>
          <input
            type="password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            placeholder="Минимум 6 символов"
            className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-black"
            required
          />
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium">Роль</label>
          <select
            value={form.role}
            onChange={(e) => setForm({ ...form, role: e.target.value as RegisterRole })}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-black"
          >
            <option value="driver">Водитель</option>
            <option value="shipper">Грузовладелец</option>
            <option value="dispatcher">Диспетчер</option>
          </select>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-black px-4 py-2 text-white disabled:opacity-60"
        >
          {loading ? 'Регистрация...' : 'Создать аккаунт'}
        </button>

        <p className="text-sm text-gray-600">
          Уже есть аккаунт? <Link href="/login" className="underline">Войти</Link>
        </p>
      </form>
    </main>
  )
}