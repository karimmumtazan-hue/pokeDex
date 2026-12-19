import { POKEMON_TYPES } from './pokemonTypes.js'
import { getDefenseMultiplier } from './typeChart.js'

export const MAX_TEAM_SIZE = 6

export function getPower(pokemon) {
  const { hp, attack, defense, speed } = pokemon.stats
  return hp + attack + defense + speed
}

export function analyzeTeam(team) {
  const rows = POKEMON_TYPES.map((attackType) => {
    let weak = 0
    let resist = 0

    team.forEach((member) => {
      const multiplier = getDefenseMultiplier(attackType, member.types)
      if (multiplier > 1) weak += 1
      else if (multiplier < 1) resist += 1
    })

    return { type: attackType, weak, resist }
  })

  const byStrength = (a, b) =>
    Math.abs(b.weak - b.resist) - Math.abs(a.weak - a.resist) ||
    a.type.localeCompare(b.type)

  return {
    weaknesses: rows.filter((row) => row.weak > row.resist).sort(byStrength),
    resistances: rows.filter((row) => row.resist > row.weak).sort(byStrength),
  }
}