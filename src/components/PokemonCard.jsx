import { Link } from 'react-router-dom'
import PokemonImage from './PokemonImage'

export default function PokemonCard({
  pokemon,
  onDelete,
  onToggleTeam,
  isPreview = false,
}) {
  const isCaught = pokemon.status === 'caught'

  const heading = (
    <>
      <PokemonImage
        key={pokemon.sprite}
        src={pokemon.sprite}
        alt={pokemon.name}
        className="mx-auto -mt-14 h-36 w-36 drop-shadow-[0_12px_20px_rgba(0,0,0,0.65)] transition-transform duration-200 group-hover:scale-105"
      />
      <h2 className="mt-3 text-center text-lg font-semibold capitalize text-slate-200">
        {pokemon.name || 'Nama Pokémon'}
      </h2>
    </>
  )

  return (
    <article
      className={`group relative flex flex-col rounded-2xl border border-white/10 bg-gradient-to-b from-slate-800/75 to-slate-950/90 p-5 shadow-xl shadow-black/40 backdrop-blur-md transition-all duration-200 hover:-translate-y-1.5 hover:border-white/20 hover:shadow-[0_16px_40px_rgba(59,130,246,0.22)] ${
        pokemon.isTeamMember ? 'ring-2 ring-pokedex-blue/80' : ''
      }`}
    >
      {pokemon.isTeamMember && (
        <span className="absolute top-3 right-3 rounded-full bg-pokedex-blue px-2.5 py-0.5 text-xs font-medium text-white shadow-sm shadow-blue-500/40">
          Tim aktif
        </span>
      )}

      {isPreview ? (
        <div className="block">{heading}</div>
      ) : (
        <Link
          to={`/explore/${pokemon.id}`}
          className="block rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pokedex-blue"
        >
          {heading}
        </Link>
      )}

      <div className="mt-2.5 flex min-h-6 flex-wrap justify-center gap-1.5">
        {pokemon.types.map((type) => (
          <span
            key={type}
            className="rounded-full border border-blue-400/25 bg-blue-500/15 px-2.5 py-0.5 text-xs font-medium capitalize text-blue-200"
          >
            {type}
          </span>
        ))}
      </div>

      <p className="mt-2.5 text-center text-xs text-slate-300">
        Status:{' '}
        <span className={isCaught ? 'font-semibold text-emerald-300' : 'font-semibold text-amber-300'}>
          {isCaught ? 'Caught' : 'Wishlist'}
        </span>
      </p>

      {!isPreview && (
        <div className="mt-4 flex flex-col gap-2 transition-opacity duration-200 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:group-focus-within:opacity-100">
          <button
            type="button"
            onClick={() => onToggleTeam(pokemon.id)}
            aria-pressed={pokemon.isTeamMember}
            className={`min-h-[44px] w-full rounded-full border px-3 py-2 text-xs font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pokedex-blue ${
              pokemon.isTeamMember
                ? 'border-pokedex-blue bg-pokedex-blue text-white hover:bg-blue-600'
                : 'border-blue-400/40 bg-blue-500/10 text-blue-200 hover:bg-blue-500/20'
            }`}
          >
            {pokemon.isTeamMember ? 'Keluarkan dari tim' : 'Tambah ke tim'}
          </button>
          <button
            type="button"
            onClick={() => onDelete(pokemon.id)}
            className="min-h-[44px] w-full rounded-full border border-red-400/40 bg-red-500/10 px-3 py-2 text-xs font-medium text-red-200 transition-colors duration-200 hover:bg-red-500/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pokedex-red"
          >
            Hapus
          </button>
        </div>
      )}
    </article>
  )
}
