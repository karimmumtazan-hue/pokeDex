export default function EmptyState({ message, actionLabel, onAction }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-pokedex-surface py-16 text-center backdrop-blur-md">
      <svg
        viewBox="0 0 100 100"
        className="mx-auto h-24 w-24 opacity-40"
        aria-hidden="true"
      >
        <circle cx="50" cy="50" r="46" fill="#0F172A" stroke="#94A3B8" strokeWidth="6" />
        <path d="M4 50 A46 46 0 0 1 96 50 Z" fill="#EF4444" stroke="#94A3B8" strokeWidth="6" />
        <line x1="4" y1="50" x2="96" y2="50" stroke="#94A3B8" strokeWidth="6" />
        <circle cx="50" cy="50" r="12" fill="#0F172A" stroke="#94A3B8" strokeWidth="6" />
      </svg>
      <p className="mt-4 text-sm text-slate-300">{message}</p>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-4 inline-flex min-h-[44px] items-center rounded-full bg-pokedex-blue px-5 py-2 text-sm font-medium text-white transition-colors duration-200 hover:bg-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pokedex-blue"
        >
          {actionLabel}
        </button>
      )}
    </div>
  )
}
