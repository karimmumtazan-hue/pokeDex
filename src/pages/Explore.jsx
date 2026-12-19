import { useState, useMemo } from 'react'
import PokemonCard from '../components/PokemonCard'
import PokemonCardSkeleton from '../components/PokemonCardSkeleton'
import SearchFilterBar from '../components/SearchFilterBar'
import StatusBanner from '../components/StatusBanner'
import { MAX_TEAM_SIZE } from '../utils/team'
import EmptyState from '../components/EmptyState'

const gridClass = 'grid grid-cols-1 gap-x-6 gap-y-14 pt-10 sm:grid-cols-2 lg:grid-cols-4'

export default function Explore({ items, isLoading, error, onRetry, onDelete, onToggleTeam }) {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedType, setSelectedType] = useState('all')
  const [selectedStatus, setSelectedStatus] = useState('all')

  const [teamMessage, setTeamMessage] = useState('')

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()

    return items.filter((pokemon) => {
      const matchName = pokemon.name.toLowerCase().includes(query)
      const matchType =
        selectedType === 'all' || pokemon.types.includes(selectedType)
      const matchStatus =
        selectedStatus === 'all' || pokemon.status === selectedStatus
      return matchName && matchType && matchStatus
    })
  }, [items, searchQuery, selectedType, selectedStatus])

  const handleResetFilters = () => {
    setSearchQuery('')
    setSelectedType('all')
    setSelectedStatus('all')
  }

  const handleToggleTeam = (id) => {
    const success = onToggleTeam(id)
    setTeamMessage(
      success
        ? ''
        : `Tim sudah penuh (maksimal ${MAX_TEAM_SIZE} Pokémon). Keluarkan satu anggota dulu.`,
    )
  }

  let content
  if (isLoading) {
    content = (
      <div className={gridClass}>
        {Array.from({ length: 8 }, (_, index) => (
          <PokemonCardSkeleton key={index} />
        ))}
      </div>
    )
  } else if (items.length === 0) {
    content = error ? null : <EmptyState message="Belum ada Pokémon." />
  } else if (filteredItems.length === 0) {
    content = (
      <EmptyState
        message="Belum ada Pokémon yang cocok."
        actionLabel="Reset filter"
        onAction={handleResetFilters}
      />
    )
  } else {
    content = (
      <div className={gridClass}>
        {filteredItems.map((pokemon) => (
          <PokemonCard
            key={pokemon.id}
            pokemon={pokemon}
            onDelete={onDelete}
            onToggleTeam={handleToggleTeam}
          />
        ))}
      </div>
    )
  }

  return (
    <section>
      <h1 className="mb-4 text-2xl font-bold text-slate-100">Explore</h1>

      <StatusBanner isLoading={isLoading} error={error} onRetry={onRetry} />

      {teamMessage && (
        <div
          role="alert"
          className="mb-4 rounded-2xl border border-amber-400/30 bg-amber-500/15 p-3.5 text-sm text-amber-200 backdrop-blur-md"
        >
          {teamMessage}
        </div>
      )}

      <SearchFilterBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedType={selectedType}
        onTypeChange={setSelectedType}
        selectedStatus={selectedStatus}
        onStatusChange={setSelectedStatus}
      />

      {!isLoading && (
        <p className="mb-3 text-sm text-slate-300">
          Menampilkan {filteredItems.length} dari {items.length} Pokémon
        </p>
      )}

      {content}
    </section>
  )
}