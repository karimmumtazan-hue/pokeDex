import { Routes, Route } from 'react-router-dom'
import useLocalStorage from './hooks/useLocalStorage'
import usePokemonFetcher from './hooks/usePokemonFetcher'
// hapus: import { sampleItems } from './data/sampleItems'
import Navbar from './components/Navbar'
import Dashboard from './pages/Dashboard'
import Explore from './pages/Explore'
import PokemonDetail from './pages/PokemonDetail'
import Manage from './pages/Manage'
import About from './pages/About'
import NotFound from './pages/NotFound'
import { MAX_TEAM_SIZE } from './utils/team'

const STORAGE_KEY = 'pokedex_manager_items_v1'

export default function App() {
  const [items, setItems] = useLocalStorage(STORAGE_KEY, [])
  const { isLoading, error, retry, reset, markSeeded } = usePokemonFetcher(setItems)

  const handleImport = (importedItems) => {
    markSeeded()
    setItems(importedItems)
  }

  const handleDelete = (id) => {
    const target = items.find((pokemon) => pokemon.id === id)
    if (!target) return false
    if (!window.confirm(`Hapus ${target.name} dari koleksi?`)) return false

    setItems((prev) => prev.filter((pokemon) => pokemon.id !== id))
    return true
  }

  const handleSave = (pokemon) => {
    setItems((prev) => {
      const exists = prev.some((item) => item.id === pokemon.id)
      return exists
        ? prev.map((item) => (item.id === pokemon.id ? pokemon : item))
        : [pokemon, ...prev]
    })
  }

  const handleToggleTeam = (id) => {
    const target = items.find((pokemon) => pokemon.id === id)
    if (!target) return false

    const teamSize = items.filter((pokemon) => pokemon.isTeamMember).length
    if (!target.isTeamMember && teamSize >= MAX_TEAM_SIZE) return false

    setItems((prev) =>
      prev.map((pokemon) =>
        pokemon.id === id
          ? { ...pokemon, isTeamMember: !pokemon.isTeamMember }
          : pokemon,
      ),
    )
    return true
  }

  return (
    <div className="pokedex-backdrop min-h-screen text-pokedex-text">
      <Navbar totalCount={items.length} />
      <main className="mx-auto max-w-6xl px-4 py-6">
        <Routes>
          <Route
            path="/"
            element={
              <Dashboard
                items={items}
                isLoading={isLoading}
                error={error}
                onRetry={retry}
                onToggleTeam={handleToggleTeam}
              />
            }
          />
          <Route
            path="/explore"
            element={
              <Explore
                items={items}
                isLoading={isLoading}
                error={error}
                onRetry={retry}
                onDelete={handleDelete}
                onToggleTeam={handleToggleTeam}
              />
            }
          />
          <Route
            path="/explore/:id"
            element={
              <PokemonDetail items={items} isLoading={isLoading} onDelete={handleDelete} />
            }
          />
          <Route
            path="/manage"
            element={
              <Manage
                items={items}
                isLoading={isLoading}
                onSave={handleSave}
                onDelete={handleDelete}
              />
            }
          />
          <Route
            path="/about"
            element={
              <About
                items={items}
                isLoading={isLoading}
                error={error}
                onRetry={retry}
                onReset={reset}
                onImport={handleImport}
              />
            }
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  )
}