import { useState, useEffect } from 'react'
import useLocalStorage from './useLocalStorage'

const LIST_URL = 'https://pokeapi.co/api/v2/pokemon?limit=20'
const SEEDED_KEY = 'pokedex_manager_seeded_v1'

function toPokemonItem(detail) {
  const readStat = (name) =>
    detail.stats.find((entry) => entry.stat.name === name)?.base_stat ?? 0

  return {
    id: detail.id,
    name: detail.name,
    types: detail.types.map((entry) => entry.type.name),
    sprite:
      detail.sprites?.other?.['official-artwork']?.front_default ??
      detail.sprites?.front_default ??
      '',
    height: detail.height,
    weight: detail.weight,
    baseExperience: detail.base_experience ?? 0,
    abilities: detail.abilities.map((entry) => entry.ability.name),
    stats: {
      hp: readStat('hp'),
      attack: readStat('attack'),
      defense: readStat('defense'),
      speed: readStat('speed'),
    },
    status: 'wishlist',
    isTeamMember: false,
    notes: '',
  }
}

export default function usePokemonFetcher(setItems) {
  const [seeded, setSeeded] = useLocalStorage(SEEDED_KEY, false)
  const [isLoading, setIsLoading] = useState(!seeded)
  const [error, setError] = useState(null)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    if (seeded) return

    const controller = new AbortController()
    const { signal } = controller

    async function load() {
      try {
        const listResponse = await fetch(LIST_URL, { signal })
        if (!listResponse.ok) {
          throw new Error(`Server menjawab status ${listResponse.status}.`)
        }
        const list = await listResponse.json()
        if (!Array.isArray(list.results)) {
          throw new Error('Format data PokéAPI tidak dikenali.')
        }

        const details = await Promise.all(
          list.results.map(async (entry) => {
            const response = await fetch(entry.url, { signal })
            if (!response.ok) {
              throw new Error(`Detail ${entry.name} gagal dimuat (status ${response.status}).`)
            }
            return response.json()
          }),
        )

        if (signal.aborted) return
        setItems(details.map(toPokemonItem))
        setSeeded(true)
      } catch (err) {
        if (err.name === 'AbortError') return
        setError(
          err instanceof TypeError
            ? 'Koneksi bermasalah. Periksa internet lalu coba lagi.'
            : err.message,
        )
      } finally {
        if (!signal.aborted) setIsLoading(false)
      }
    }

    load()

    return () => controller.abort()
  }, [seeded, attempt, setItems, setSeeded])

  const retry = () => {
    setError(null)
    setIsLoading(true)
    setAttempt((count) => count + 1)
  }

  const reset = () => {
    setSeeded(false)
    retry()
  }

  const markSeeded = () => {
    setSeeded(true)
    setError(null)
    setIsLoading(false)
  }

  return { isLoading, error, retry, reset, markSeeded }
}