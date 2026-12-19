import { useEffect } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import PokemonForm from '../components/PokemonForm'

export default function Manage({ items, isLoading, onSave, onDelete }) {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()

  const editParam = searchParams.get('edit')
  const editingItem =
    editParam === null
      ? undefined
      : items.find((item) => item.id === Number(editParam))
  const isWaiting = editParam !== null && !editingItem && isLoading
  const isEditNotFound = editParam !== null && !editingItem && !isLoading

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [editParam])

  const handleSave = (pokemon) => {
    onSave(pokemon)
    navigate(editingItem ? `/explore/${pokemon.id}` : '/explore')
  }

  const handleCancel = () => {
    navigate(editingItem ? `/explore/${editingItem.id}` : '/explore')
  }

  return (
    <section>
      <h1 className="mb-4 text-2xl font-bold text-slate-100">Kelola Pokémon</h1>

      {isEditNotFound && (
        <div
          role="alert"
          className="mb-4 rounded-2xl border border-amber-400/30 bg-amber-500/15 p-3.5 text-sm text-amber-200 backdrop-blur-md"
        >
          Pokémon dengan ID {editParam} tidak ditemukan, jadi form di bawah
          dipakai untuk menambah Pokémon baru.{' '}
          <Link to="/manage" className="underline hover:text-amber-100">
            Hapus pilihan
          </Link>
        </div>
      )}

      {isWaiting ? (
        <p className="py-16 text-center text-slate-300">Memuat data Pokémon…</p>
      ) : (
        <PokemonForm
          key={editingItem?.id ?? 'new'}
          initialData={editingItem}
          onSave={handleSave}
          onCancel={handleCancel}
        />
      )}

      <h2 className="mt-8 mb-3 text-xl font-semibold text-slate-100">Daftar ringkas</h2>
      <div className="overflow-x-auto rounded-2xl border border-white/10 bg-pokedex-surface shadow-xl shadow-black/30 backdrop-blur-md">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-white/10 text-slate-300">
            <tr>
              <th className="p-3.5">Nama</th>
              <th className="p-3.5">Tipe</th>
              <th className="p-3.5">Status</th>
              <th className="p-3.5 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {items.map((pokemon) => (
              <tr
                key={pokemon.id}
                className="border-b border-white/5 last:border-0 hover:bg-white/5"
              >
                <td className="p-3.5 font-medium capitalize text-slate-100">{pokemon.name}</td>
                <td className="p-3.5 capitalize text-slate-300">{pokemon.types.join(', ')}</td>
                <td className="p-3.5 capitalize text-slate-300">{pokemon.status}</td>
                <td className="p-3.5">
                  <div className="flex justify-end gap-2">
                    <Link
                      to={`/manage?edit=${pokemon.id}`}
                      className="inline-flex min-h-[44px] items-center rounded-full border border-blue-400/40 bg-blue-500/10 px-3.5 text-xs font-medium text-blue-200 transition-colors duration-200 hover:bg-blue-500/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pokedex-blue"
                    >
                      Edit
                    </Link>
                    <button
                      type="button"
                      onClick={() => onDelete(pokemon.id)}
                      className="min-h-[44px] rounded-full border border-red-400/40 bg-red-500/10 px-3.5 text-xs font-medium text-red-200 transition-colors duration-200 hover:bg-red-500/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pokedex-red"
                    >
                      Hapus
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {items.length === 0 && !isLoading && (
          <p className="p-6 text-center text-slate-300">Belum ada Pokémon.</p>
        )}
      </div>
    </section>
  )
}
