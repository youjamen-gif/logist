export default function ErrorState({
  message,
}: {
  message: string
}) {
  return (
    <div className="rounded-2xl border border-red-300 bg-red-50 p-5 text-red-700">
      {message}
    </div>
  )
}