export default function StatCard({ label, value, hint }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-pokedex-surface p-5 shadow-xl shadow-black/30 backdrop-blur-md">
      <p className="text-sm text-slate-300">{label}</p>
      <p className="mt-1 text-3xl font-bold text-pokedex-red">{value}</p>
      {hint && <p className="mt-1 text-xs text-slate-400">{hint}</p>}
    </div>
  )
}
