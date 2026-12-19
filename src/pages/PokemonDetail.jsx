import { Link, useNavigate, useParams } from 'react-router-dom'
import StatBar from '../components/StatBar'
import PokemonImage from '../components/PokemonImage'

const STAT_LABELS = [
  ['hp', 'HP'],
  ['attack', 'Attack'],
  ['defense', 'Defense'],
  ['speed', 'Speed'],
]

export default function PokemonDetail({ items, isLoading, onDelete }) {
  const { id } = useParams()
  const navigate = useNavigate()

  const pokemon = items.find((item) => item.id === Number(id))

  if (!pokemon) {
    if (isLoading) {
      return (
        <p className="py-16 text-center text-slate-300">Memuat data Pokémon…</p>
      )
    }

    return (
      <div className="rounded-2xl border border-white/10 bg-pokedex-surface py-16 text-center backdrop-blur-md">
        <h1 className="text-2xl font-bold text-slate-100">Pokémon tidak ditemukan</h1>
        <p className="mt-2 text-slate-300">
          Tidak ada Pokémon dengan ID {id} di koleksimu.
        </p>
        <Link
          to="/explore"
          className="mt-6 inline-flex min-h-[44px] items-center rounded-full bg-pokedex-blue px-5 py-2 text-sm font-medium text-white transition-colors duration-200 hover:bg-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pokedex-blue"
        >
          Kembali ke Explore
        </Link>
      </div>
    )
  }

  const handleDelete = () => {
    if (onDelete(pokemon.id)) {
      navigate('/explore')
    }
  }

  return (
    <section>
      <Link
        to="/explore"
        className="inline-flex min-h-[44px] items-center text-sm text-blue-300 hover:text-blue-200 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pokedex-blue"
      >
        ← Kembali ke daftar
      </Link>

      <div className="mt-3 grid gap-6 md:grid-cols-2">
        <div className="flex items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-b from-slate-800/75 to-slate-950/90 p-6 shadow-xl shadow-black/40 backdrop-blur-md">
          <PokemonImage
            key={pokemon.sprite}
            src={pokemon.sprite}
            alt={pokemon.name}
            className="h-64 w-64 drop-shadow-[0_14px_24px_rgba(0,0,0,0.65)]"
          />
        </div>

        <div className="rounded-2xl border border-white/10 bg-pokedex-surface p-6 shadow-xl shadow-black/30 backdrop-blur-md">
          <h1 className="text-3xl font-bold capitalize text-slate-100">{pokemon.name}</h1>

          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {pokemon.types.map((type) => (
              <span
                key={type}
                className="rounded-full border border-blue-400/25 bg-blue-500/15 px-2.5 py-0.5 text-xs font-medium capitalize text-blue-200"
              >
                {type}
              </span>
            ))}
          </div>

          <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
            <dt className="text-slate-400">Tinggi</dt>
            <dd className="text-slate-100">{(pokemon.height / 10).toFixed(1)} m</dd>
            <dt className="text-slate-400">Berat</dt>
            <dd className="text-slate-100">{(pokemon.weight / 10).toFixed(1)} kg</dd>
            <dt className="text-slate-400">Base Experience</dt>
            <dd className="text-slate-100">{pokemon.baseExperience}</dd>
            <dt className="text-slate-400">Abilities</dt>
            <dd className="capitalize text-slate-100">
              {pokemon.abilities.length > 0 ? pokemon.abilities.join(', ') : '-'}
            </dd>
            <dt className="text-slate-400">Status</dt>
            <dd className="capitalize text-slate-100">{pokemon.status}</dd>
            <dt className="text-slate-400">Catatan</dt>
            <dd className="text-slate-100">{pokemon.notes || '-'}</dd>
          </dl>

          <div className="mt-6 space-y-3">
            {STAT_LABELS.map(([key, label]) => (
              <StatBar key={key} label={label} value={pokemon.stats[key]} />
            ))}
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link
              to={`/manage?edit=${pokemon.id}`}
              className="inline-flex min-h-[44px] w-full items-center justify-center rounded-full bg-pokedex-blue px-5 py-2 text-sm font-medium text-white transition-colors duration-200 hover:bg-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pokedex-blue sm:w-auto"
            >
              Edit
            </Link>
            <button
              type="button"
              onClick={handleDelete}
              className="min-h-[44px] w-full rounded-full border border-red-400/40 bg-red-500/10 px-5 py-2 text-sm font-medium text-red-200 transition-colors duration-200 hover:bg-red-500/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pokedex-red sm:w-auto"
            >
              Hapus
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
