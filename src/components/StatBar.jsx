const MAX_STAT = 255

export default function StatBar({ label, value }) {
  const width = Math.min((value / MAX_STAT) * 100, 100)

  return (
    <div>
      <div className="flex justify-between text-sm">
        <span className="font-medium text-slate-200">{label}</span>
        <span className="text-slate-300">{value}</span>
      </div>
      <div className="mt-1 h-2 rounded-full bg-white/10">
        <div
          className="h-2 rounded-full bg-pokedex-blue"
          style={{ width: `${width}%` }}
        />
      </div>
    </div>
  )
}
