import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { MAX_TEAM_SIZE, analyzeTeam, getPower } from '../utils/team'
import { capitalize } from '../utils/format'

export default function TeamSynergyCard({ items, onToggleTeam }) {
  const team = useMemo(() => items.filter((item) => item.isTeamMember), [items])
  const totalPower = useMemo(
    () => team.reduce((sum, member) => sum + getPower(member), 0),
    [team],
  )
  const { weaknesses, resistances } = useMemo(() => analyzeTeam(team), [team])

  return (
    <section className="rounded-2xl border border-white/10 bg-pokedex-surface p-5 shadow-xl shadow-black/30 backdrop-blur-md">
      <div className="flex items-baseline justify-between">
        <h2 className="text-lg font-semibold text-slate-100">Active Team</h2>
        <span className="text-sm text-slate-300">
          {team.length}/{MAX_TEAM_SIZE} anggota
        </span>
      </div>

      {team.length === 0 ? (
        <p className="py-8 text-center text-slate-300">
          Belum ada anggota tim.{' '}
          <Link
            to="/explore"
            className="text-blue-300 underline hover:text-blue-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pokedex-blue"
          >
            Pilih dari Explore
          </Link>
          .
        </p>
      ) : (
        <>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((member) => (
              <li
                key={member.id}
                className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-3"
              >
                {member.sprite ? (
                  <img
                    src={member.sprite}
                    alt={member.name}
                    className="h-12 w-12 object-contain"
                  />
                ) : (
                  <div className="h-12 w-12 rounded-lg border border-white/10 bg-slate-900/80" />
                )}
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium capitalize text-slate-100">{member.name}</p>
                  <p className="text-xs text-slate-300">Power {getPower(member)}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onToggleTeam(member.id)}
                  className="min-h-[44px] rounded-full border border-red-400/40 bg-red-500/10 px-3 text-xs font-medium text-red-200 transition-colors duration-200 hover:bg-red-500/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pokedex-red"
                >
                  Keluarkan
                </button>
              </li>
            ))}
          </ul>

          <p className="mt-4 text-sm text-slate-300">
            Total Team Power{' '}
            <span className="ml-1 text-3xl font-bold text-pokedex-red">{totalPower}</span>
          </p>

          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <div>
              <h3 className="mb-2 text-sm font-semibold text-slate-200">Kelemahan tim</h3>
              {weaknesses.length === 0 ? (
                <p className="text-sm text-slate-400">Tidak ada kelemahan menonjol.</p>
              ) : (
                <ul className="flex flex-wrap gap-2">
                  {weaknesses.map(({ type, weak, resist }) => (
                    <li
                      key={type}
                      className="rounded-full border border-red-400/30 bg-red-500/15 px-3 py-1 text-xs text-red-200"
                    >
                      {capitalize(type)} · lemah {weak} / tahan {resist}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div>
              <h3 className="mb-2 text-sm font-semibold text-slate-200">Ketahanan tim</h3>
              {resistances.length === 0 ? (
                <p className="text-sm text-slate-400">Tidak ada ketahanan menonjol.</p>
              ) : (
                <ul className="flex flex-wrap gap-2">
                  {resistances.map(({ type, weak, resist }) => (
                    <li
                      key={type}
                      className="rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3 py-1 text-xs text-emerald-200"
                    >
                      {capitalize(type)} · tahan {resist} / lemah {weak}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </>
      )}
    </section>
  )
}
