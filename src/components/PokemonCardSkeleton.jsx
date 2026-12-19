export default function PokemonCardSkeleton() {
  return (
    <div
      className="animate-pulse rounded-2xl border border-white/10 bg-pokedex-surface p-5 shadow-xl shadow-black/30 backdrop-blur-md"
      aria-hidden="true"
    >
      <div className="mx-auto -mt-12 h-32 w-32 rounded-2xl bg-slate-800/80" />
      <div className="mx-auto mt-4 h-5 w-2/3 rounded bg-slate-800/80" />
      <div className="mx-auto mt-3 h-4 w-1/3 rounded-full bg-slate-800/80" />
      <div className="mt-4 h-11 w-full rounded-full bg-slate-800/80" />
    </div>
  )
}
