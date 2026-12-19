import { useMemo } from 'react'
import StatCard from './StatCard'
import TypeChart from './TypeChart'
import { capitalize } from '../utils/format'


export default function StatsDashboard({ items }) {
  const stats = useMemo(() => {
    const total = items.length
    const caught = items.filter((item) => item.status === 'caught').length
    const averageExp =
      total === 0
        ? 0
        : Math.round(
            (items.reduce((sum, item) => sum + item.baseExperience, 0) / total) * 10,
          ) / 10

    const typeCounts = {}
    items.forEach((item) => {
      const primaryType = item.types[0]
      if (primaryType) {
        typeCounts[primaryType] = (typeCounts[primaryType] ?? 0) + 1
      }
    })

    const entries = Object.entries(typeCounts).sort(
      (a, b) => b[1] - a[1] || a[0].localeCompare(b[0]),
    )

    return {
      total,
      caught,
      averageExp,
      labels: entries.map(([type]) => capitalize(type)),
      values: entries.map(([, count]) => count),
    }
  }, [items])

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <StatCard label="Total Pokémon" value={stats.total} />
        <StatCard
          label="Status Caught"
          value={stats.caught}
          hint={`dari ${stats.total} Pokémon`}
        />
        <StatCard label="Rata-rata Base Experience" value={stats.averageExp} />
      </div>

      <div className="rounded-2xl border border-white/10 bg-pokedex-surface p-5 shadow-xl shadow-black/30 backdrop-blur-md">
        <h2 className="mb-4 text-lg font-semibold text-slate-100">Distribusi Tipe Utama</h2>
        {stats.labels.length === 0 ? (
          <p className="py-12 text-center text-slate-300">
            Belum ada data untuk ditampilkan di grafik.
          </p>
        ) : (
          <TypeChart labels={stats.labels} values={stats.values} />
        )}
      </div>
    </div>
  )
}