import { useState } from 'react'
import { NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Dashboard' },
  { to: '/explore', label: 'Explore' },
  { to: '/manage', label: 'Kelola' },
  { to: '/about', label: 'About' },
]

const linkClass = ({ isActive }) =>
  `inline-flex min-h-[44px] items-center rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pokedex-blue ${
    isActive
      ? 'bg-pokedex-red text-white shadow-sm shadow-red-500/30'
      : 'text-slate-200 hover:bg-white/10 hover:text-white'
  }`

export default function Navbar({ totalCount }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="sticky top-0 z-20 px-4 pt-4">
      <header className="mx-auto max-w-6xl rounded-2xl border border-white/10 bg-pokedex-surface px-4 py-3 shadow-lg shadow-black/40 backdrop-blur-md">
        <nav
          aria-label="Navigasi utama"
          className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between lg:grid lg:grid-cols-[1fr_auto_1fr]"
        >
          <div className="flex items-center justify-between gap-3 lg:order-2 lg:justify-center">
            <div className="flex items-center gap-3">
              <span className="pokedex-wordmark text-xl font-bold tracking-tight whitespace-nowrap sm:text-2xl">
                PokéDex Manager
              </span>
              <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-medium text-slate-200 lg:hidden">
                {totalCount} Pokémon
              </span>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen((open) => !open)}
              aria-expanded={isOpen}
              aria-controls="main-menu"
              aria-label={isOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-white/15 bg-white/5 px-3 text-sm font-medium text-slate-100 transition-colors duration-200 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pokedex-blue md:hidden"
            >
              {isOpen ? (
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>

          <ul
            id="main-menu"
            className={`flex-col gap-1.5 md:flex md:flex-row md:items-center lg:order-1 lg:justify-self-start ${
              isOpen ? 'flex' : 'hidden'
            }`}
          >
            {links.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.to === '/'}
                  onClick={() => setIsOpen(false)}
                  className={linkClass}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="hidden lg:order-3 lg:flex lg:justify-self-end">
            <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-slate-200">
              {totalCount} Pokémon
            </span>
          </div>
        </nav>
      </header>
    </div>
  )
}
