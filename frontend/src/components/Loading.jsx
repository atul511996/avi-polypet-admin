export default function Loading({ label = 'Loading...' }) {
  return (
    <div className="flex min-h-[40vh] flex-col items-center justify-center gap-3 text-slate-500">
      <span className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-orange" />
      <p className="text-sm font-medium">{label}</p>
    </div>
  )
}
