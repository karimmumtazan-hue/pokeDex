import { POKEMON_TYPES } from '../utils/pokemonTypes'
import { capitalize } from '../utils/format'

const pillClass =
  'min-h-[44px] w-full rounded-full border border-white/10 bg-pokedex-surface px-4 py-2.5 text-sm text-slate-100 backdrop-blur-md transition-colors duration-200 focus:border-pokedex-blue focus:outline-none focus:ring-2 focus:ring-pokedex-blue/40'

export default function SearchFilterBar({
  searchQuery,
  onSearchChange,
  selectedType,
  onTypeChange,
  selectedStatus,
  onStatusChange,
}) {
  return (
    <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="relative flex-1 sm:max-w-sm">
        <svg
          className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-slate-400"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="8" />
          <path strokeLinecap="round" d="m21 21-4.3-4.3" />
        </svg>
        <input
          type="search"
          value={searchQuery}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Cari nama Pokémon..."
          aria-label="Cari nama Pokémon"
          className={`${pillClass} pl-10 placeholder:text-slate-400`}
        />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <select
          value={selectedType}
          onChange={(event) => onTypeChange(event.target.value)}
          aria-label="Filter tipe"
          className={`${pillClass} sm:w-44`}
        >
          <option value="all" className="bg-slate-900 text-slate-100">
            Semua tipe
          </option>
          {POKEMON_TYPES.map((type) => (
            <option key={type} value={type} className="bg-slate-900 text-slate-100">
              {capitalize(type)}
            </option>
          ))}
        </select>

        <select
          value={selectedStatus}
          onChange={(event) => onStatusChange(event.target.value)}
          aria-label="Filter status"
          className={`${pillClass} sm:w-44`}
        >
          <option value="all" className="bg-slate-900 text-slate-100">
            Semua status
          </option>
          <option value="caught" className="bg-slate-900 text-slate-100">
            Caught
          </option>
          <option value="wishlist" className="bg-slate-900 text-slate-100">
            Wishlist
          </option>
        </select>
      </div>
    </div>
  )
}
