import DashboardSidebar from '@/components/layout/dashboard-sidebar'

export default function DashboardShell({
  title,
  description,
  children,
}: {
  title: string
  description?: string
  children: React.ReactNode
}) {
  return (
    <main className="min-h-screen bg-gray-50 p-4 text-black md:p-6">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6">
          <h1 className="text-3xl font-bold">{title}</h1>
          {description && (
            <p className="mt-2 text-sm text-gray-600">{description}</p>
          )}
        </div>

        <div className="grid gap-6 lg:grid-cols-[280px_minmax(0,1fr)]">
          <div className="lg:sticky lg:top-6 lg:self-start">
            <DashboardSidebar />
          </div>

          <section className="min-w-0">{children}</section>
        </div>
      </div>
    </main>
  )
}