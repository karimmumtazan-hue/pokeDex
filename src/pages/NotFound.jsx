// NotFound.jsx
import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="mx-auto max-w-md rounded-2xl border border-white/10 bg-pokedex-surface px-6 py-16 text-center shadow-xl shadow-black/30 backdrop-blur-md">
      <h1 className="text-5xl font-bold text-pokedex-red">404</h1>
      <p className="mt-3 text-slate-300">Halaman tidak ditemukan.</p>
      <Link
        to="/"
        className="mt-6 inline-flex min-h-[44px] items-center rounded-full bg-pokedex-blue px-5 py-2 text-sm font-medium text-white transition-colors duration-200 hover:bg-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pokedex-blue"
      >
        Kembali ke Dashboard
      </Link>
    </div>
  )
}
