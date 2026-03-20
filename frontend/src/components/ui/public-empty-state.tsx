import Link from 'next/link'

export default function PublicEmptyState({
  title,
  description,
  actionHref,
  actionLabel,
}: {
  title: string
  description?: string
  actionHref?: string
  actionLabel?: string
}) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-8 text-center">
      <h3 className="text-xl font-semibold">{title}</h3>

      {description && (
        <p className="mt-3 text-sm text-gray-600">{description}</p>
      )}

      {actionHref && actionLabel && (
        <div className="mt-6">
          <Link
            href={actionHref}
            className="rounded-lg bg-black px-5 py-3 text-white"
          >
            {actionLabel}
          </Link>
        </div>
      )}
    </div>
  )
}