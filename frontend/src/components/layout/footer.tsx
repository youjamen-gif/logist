import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-semibold">Logist.kg</p>
          <p className="text-sm text-gray-600">
            Платформа для грузовладельцев, водителей и диспетчеров
          </p>
        </div>

        <div className="flex flex-wrap gap-4 text-sm text-gray-600">
          <a href="/">Главная</a>
          <a href="/freights">Грузы</a>
          <a href="/login">Вход</a>
          <a href="/register">Регистрация</a>
        </div>
      </div>
    </footer>
  )
}