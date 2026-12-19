import { Link } from 'react-router-dom'
import StatsDashboard from '../components/StatsDashboard'
import StatusBanner from '../components/StatusBanner'
import TeamSynergyCard from '../components/TeamSynergyCard'

export default function Dashboard({ items, isLoading, error, onRetry, onToggleTeam }) {
  return (
    <section>
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-bold text-slate-100">Dashboard</h1>
        <div className="flex flex-col gap-2 sm:flex-row">
          <Link
            to="/explore"
            className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-pokedex-blue px-5 py-2 text-sm font-medium text-white transition-colors duration-200 hover:bg-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pokedex-blue"
          >
            Jelajahi koleksi
          </Link>
          <Link
            to="/manage"
            className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-blue-400/40 bg-blue-500/10 px-5 py-2 text-sm font-medium text-blue-200 transition-colors duration-200 hover:bg-blue-500/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pokedex-blue"
          >
            Tambah Pokémon
          </Link>
        </div>
      </div>

      <StatusBanner isLoading={isLoading} error={error} onRetry={onRetry} />

      <StatsDashboard items={items} />
      <div className="mt-6">
        <TeamSynergyCard items={items} onToggleTeam={onToggleTeam} />
      </div>
    </section>
  )
}
