export default function StatusBanner({ isLoading, error, onRetry }) {
  if (error) {
    return (
      <div
        role="alert"
        className="mb-4 flex flex-col gap-3 rounded-2xl border border-red-400/30 bg-red-500/15 p-4 text-sm text-red-200 backdrop-blur-md sm:flex-row sm:items-center sm:justify-between"
      >
        <p>Gagal memuat data dari PokéAPI. {error}</p>
        <button
          type="button"
          onClick={onRetry}
          className="min-h-[44px] w-full rounded-full bg-pokedex-red px-5 py-2 font-medium text-white transition-colors duration-200 hover:bg-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pokedex-red sm:w-auto"
        >
          Coba Lagi
        </button>
      </div>
    )
  }

  if (isLoading) {
    return (
      <div
        role="status"
        className="mb-4 rounded-2xl border border-blue-400/30 bg-blue-500/15 p-3.5 text-sm text-blue-200 backdrop-blur-md"
      >
        Memuat 20 Pokémon dari PokéAPI…
      </div>
    )
  }

  return null
}
