import Link from 'next/link'

export default function NotFoundPage() {
  return (
    <main className="min-h-[60vh] bg-gray-50 p-6 text-black">
      <div className="mx-auto max-w-3xl rounded-3xl border border-gray-200 bg-white p-10 text-center">
        <p className="text-sm font-medium text-gray-500">404</p>
        <h1 className="mt-2 text-4xl font-bold">Страница не найдена</h1>
        <p className="mt-4 text-gray-600">
          Возможно, ссылка устарела или страница была перемещена.
        </p>

        <div className="mt-8 flex justify-center gap-3">
          <Link
            href="/"
            className="rounded-lg bg-black px-5 py-3 text-white"
          >
            На главную
          </Link>

          <Link
            href="/freights"
            className="rounded-lg border border-gray-300 px-5 py-3"
          >
            Смотреть грузы
          </Link>
        </div>
      </div>
    </main>
  )
}